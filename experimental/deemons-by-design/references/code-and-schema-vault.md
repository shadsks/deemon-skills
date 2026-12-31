# Reconstructed Code, Schema & Telemetry Vault (30-App Forensic Reference)

This vault is a technical reference. It contains verbatim identifiers, reconstructed formulas, config schemas, feature flags, regexes, ML feature vectors, storefront JSON leaks, and ad-conversion payloads. The source is 47 mobile/web reverse-engineering specimens. Use this vault in Playbook P1 (Mechanism Invention), Playbook P2 (Layered Architecture Design), Playbook P6 (Formal Specification), and the Competitive Audit.

---

## 1. On-Device ML Registries, Inputs & Inference Engines (`L1`)

### 1.1 Meta / Instagram (`com.instagram.android` v405 / v425 / v454 / v458)
- **Split ML Modules**: `split_pytorch.apk`, `split_executorch.apk`
- **Device Compute Platform (DCP) Hooks**: `DEVICE_COMPUTE_PLATFORM_DCP_TRAIN`, `DEVICE_COMPUTE_PLATFORM_DCP_TRAIN_ALL`, `DEVICE_COMPUTE_PLATFORM_DCP_PREDICT`, `DEVICE_COMPUTE_PLATFORM_DCP_PREDICT_ALL`, `DEVICE_COMPUTE_PLATFORM_DCP_USER_PREDICT`, `DEVICE_COMPUTE_PLATFORM_DCP_FEATURES_CACHE_FETCH`
- **Local Signal Storage**: `SignalEntity` (`migrateSwipeSignalsFromSharedPrefsToRoomDb`)
- **87-Entry Model Registry (Key Subsystems)**:
  - Vision/Face/Seg: `RETINA_FACE_FACIAL_LANDMA...`, `FACE_TRACKER_FACE_ALIGN`, `SCENED_BODYDETECTOR`, `SCENED_EYESDETECTOR`, `SCENED_DETECTOR_EYESTRACK`, `PERSON_SEGMENTATION_ET_ME...`, `ET_SEGMENT_ANYTHING_MODEL`, `U_TWO_NET`, `EDGE_TAM_TRACKING`, `EDITS_VFI_RIFE_VULKAN_128...`, `SIGLIP2_*`
  - Behavioral/Prefetch/Ranking: `igsignals_casper`, `ig_signals_clips_tab_open`, `odml_sc_pref_model`, `odml_image_prefetch_v2`, `feed_image_prefetch_model`, `ig_ads_clientmodel_ranking`, `scroll_speed`, `odml_reels_scrolling_andr...`, `abandonedbackgroundfetchpt...`, `abandonednavigationfetchpt...`, `abandonedscrollfetchpt...`
- **`IgSignalsCasper` Input Vector (44 Features)**:
  `total_ram_mb`, `available_ram_mb`, `year_class`, `seconds_from_gmt`, `trigger_hour`, `trigger_week_day`, `trigger_time_id`, `current_tab`, `btp1..btp5`, `app_badge_count`, `direct_badge_count`, `app_start_count_l60_min`, `app_start_count_l120_min`, `app_start_count_l480_min`, `app_start_count_l720_min`, `battery_percent_level`, `is_power_saving_mode`, target `minutes_to_next_target_event`
- **DM Local NLP**: `OdinBertExecutorchIntentClassifier` (`metaai.intentclassifier`), `IgDirectIntentClassifierUseConfig`, `app_odin_models_data/commsai_intent_model/` (`4,131,080` bytes model + `871,891` bytes / `105,879` words; `score > 0.7` -> Meta AI `"Imagine this"`).
- **Bootstrap Affinity & Predictive Contact Scores**: `scores/bootstrap/users` (`coefficient_besties_list_ranking`, `910` contacts `0.965` down); `direct_user_search_keypressed` (`51 + coefficient 0.894 = 51.894` persisting post-unfollow); `server_side_vm_scores` (`pconvo_3h_v3: 0.727`, `pconvo_12h: 0.837`, `pnotifclick: 0.020`).
- **Hashed 4-Axis Personality Schema (`ImmutablePandoTextAppPersonalityTypeAxes`)**:
  ```java
  BX7() -> getOptionalDoubleValueByHashCode(1028554796)  // "creator".hashCode()
  CFP() -> getOptionalDoubleValueByHashCode(-248987089)  // "initiator".hashCode()
  CFo() -> getOptionalDoubleValueByHashCode(104815829)   // "niche".hashCode()
  DTH() -> getOptionalDoubleValueByHashCode(109645602)   // "spicy".hashCode()
  ```
- **Closeness & Toxicity**: `XDTThreadsFeedRankingInfo` -> `"coefficient_besties_list_ranking"`; `CommentOffensiveCheckService` -> `"media/comment/check_offensive_comment/"` (`TOXICITY_DETECTION_INFERENCE_EVENT`, `"ranked_filtered"` vs `"ranked_unfiltered"`).

### 1.2 ByteDance / TikTok (`Android 47.9.1 / 47.9.2` + `ByteNN`)
- **Local Directory**: `files/client_ai/` (`homepage_hot/`, `playtime_ml/`, `smart_live_preview_pre_stream/`, `smart_video_prerender/`)
- **31+ Client-AI Models**: `OhrAndroidModel_v1`, `OhrIOSModel_v3`, `dm_message_sort_bytenn_*`, `vod_playtime_prediction*`, `playtime_ml`, `smart_video_prerender`, `ObjectDetection_8.0`, `intelligence_push_ctr_*`, `live_gift_guide_client_*`, `enhance_drowsy`, `KeepWarmJobService`, plus ByteNN facial attractiveness/age/gender/mood models.
- **50 Hz IMU Motion Model (`smart_har_ml`)**:
  ```java
  if (str == "play_first_frame") triggerSmartHarPredict(aid);
  // 20000 us = 50 Hz sampling across 3 zero-permission IMU sensors:
  "bpea-har_get_sensor_accelerometer", 20000
  "bpea-har_get_sensor_gyroscope", 20000
  "bpea-har_get_sensor_linear_acceleration", 20000
  // Outputs: walking_percent, by_car_percent, static_percent, lie_down_percent
  ```
- **Swipe Kinematics Handedness (`smart_ohr_service`)**:
  ```java
  // Inputs: velocityX, velocityY -> OHRPredictResultParams(hand, confidence, left_percent, right_percent)
  ```
- **Habit Forecaster & Loudness Bias**:
  ```java
  if (str.equals("app_next_open_predict")) read("kairos_next_open_prediction_v1"); // history_retention_days = 42
  smart_lu_offset = har_lie_bias + age_loudness_bias;
  // LIVE churn & impulse preload:
  live_inner_room_duration_prediction(recent_cell_durations, remaining_rooms_count) -> { is_fast, load_more_count }
  live_gift_panel_predict_will_open(lookback_days = 30) -> gift_list_preload_enabled, gift_icon_preload_enabled
  ```

### 1.3 Tinder TFLite (`mn.bin`) & Block Blast! On-Device XGBoost (`xgboost_regression_model11.json`)
```text
// Tinder (com.tinder.apk -> unzip -l | grep models):
// assets/models/fm.bin (9,509,517 bytes) + assets/models/mn.bin (2,538,056 bytes; xxd header: 5446 4c33 = TFL3)
// Photo Selector defaults: max_num_of_photos_to_scan=20000, max_creation_date_in_years=2, face_similarity_threshold=0.7, final_result_num_photos=27
// mn.bin output heads: rsrrFemale, rsrrMale, nudity, underage, face, fullBody
// Egress contradicting "Everything stays on your device":
// POST /v3/publish/app/binary -> PhotoSelectorPhotosCollectionDetails(total_number, rsrr_scores, explicit_scores, text_scores, underage_scores, similarity_scores)
```
```javascript
// Block Blast! (Hungry Studio Cocos Creator JS + remote JSON tree model):
// modelUrl: ".../remote/json/xgboost_regression_model11.json"
// EcpmFeatureConfig: PHONE ("iPad16,6": 1, "iPhone17,2": 12, "iPhone16,2": 23, "iPhone9,4": 120), COUNTRY (ST: 1, US: 2, DZ: 238)
// packageData(): { country, device_model, bgm_switch, vibrate_switch, ad_revenue_recent, ad_revenue_max, ad_revenue_avg_reward }
// runModel(): tree traversal over left_children/right_children/split_conditions -> base_weights -> Math.expm1(m)
```

---

## 2. Feature Flags & Experiment Control Planes (`L2`)

| Platform | Manifest / File Target | Scale | Canonical Flag Examples |
| :--- | :--- | :--- | :--- |
| **TikTok** | Compiled A/B registry (`47.9.2`) | `17,528` flags | `smart_har_ml`, `smart_ohr_service`, `smart_feed_ad_cache_predict`, `smart_preload_strategy_v2`, `smart_cdn_rank_config`, `sleep_hour_time_overlay_*` |
| **Instagram** | `assets/params_map.txt` (MobileConfig) | `6,061` params | Numeric `config_23315`..`config_28538` |
| **Hinge** | Split.io `splitChanges.json` | `621` flags | `UG_NewUserBoostv2` (`NUB-T2: 100`), `MON_99_StandoutsMLRankerGlobal` (`SMLRG-T: 100`), `MON_83_DDMV3`, `MON_15_AlcDiscountOfferForNonPayersV2`, `MON_43_Dynamic_Like_Limit`, `MON_110_ContextualPaywalls`, `UG_40_ChurnTimingModelV3`, `ChurnAutoboostV2` (`CAV2-T/C: 50/50`), `REC_61_ExploratoryRecsV1`, `MON_115_SignalsStrugglerQualification`, `MON_116_PersonalizedImagery` |
| **Candy Crush** | Guest session experiment payload | `231` feature records / `102` A/B tests | `loss_aversion_config`, `so_close_reinforcement`, `dynamic_difficulty`, `flexible_level_objectives`, `recovery_state_config`, `fake_crm_engaged_trigflow`, `purchase_deferred`, `opening_rule_family` (`A` vs `B`) |
| **Uber** | `pricing/core/j.java` (`UserExperiment`) | `15` active fare flags | `booking_upfront_pricing_v2`, `fares_exp_point_fare_estimate`, `fares_use_unified_primary_fare`, `skittles_color_theme_treatment`, `rider_product_selection_promo`, `connect_suppress_eep`, `hourly_save_ride_exclude`, `client_cache_ttl_and_resolution_from_backend` |
| **Subway Surfers** | `gamedata.tower.sybo.net/v2.0/subway/.../archive.zip` (`11` JSON manifests) + `RequirementType` | `158` predicates / `112` live A/B variants | `ab_speedtest_a` (`+26%` speed `208.2` vs `165.1 units/s`), `ab_coin_price_consumables_D` (`hoverboard_single` `300->1000`, Ads removed), `ex_mads_levelplay_postbid`, `adOffer_keys_promo` (`HoursSinceLastAdWatch >= 168`) |
| **Monopoly GO!** | Remote economy & sticker configs | 3 RTP tiers + pity config | `FairyTalesDeck_RTPDist1_low` (`7.7%`) / `_mid` / `_high` (`26.1%`), `album-pity-counter-config` (`KillSwitchThreshold = 9`, `PrestigeKillSwitchThreshold = 225`), `ShutdownBotConfigs` (`165-255m`), `RentDueConfig` (`MaxAttacksPerDayOnPlayer = 15`) |
| **Royal Kingdom** | Bundled shadow levels + payer config | `5,400` `c_*` shadow clones | `IsLowMatch: true`, `UserBasicData.IsPaidUser`, `KingsFavorNonPayer = 3` (`$0.99`) vs `KingsFavorPayer = 2` (`$6.99`), `"npdl": 90` (`NonpayersDataModel`) |

---

## 3. Ranking, Pacing, Difficulty & Narrative Schemas (`L3` & `L4`)

### 3.1 Dual-Gate Ad Pacing & Anchor Eviction (YouTube Shorts `21.47`)
```java
// ReelTslaMgr: dual long accumulators ticked every 1000 ms, reset on ad page (z == true)
if (z) { this.c = 0L; this.a = 0L; }
T(1000L, 1000L, MILLISECONDS);

// ReelOslaMgr: organic Shorts counter
if (z) { this.c = 0; } else { this.c++; }

// startAdSelection: wait for BOTH server thresholds + abort if anchor Short already passed
this.a.b(Duration.ofMillis(minTsla), bmraVar2.f);
String str = bmraVar.c; // organic anchor Short ID
if (atonVar.f.contains(str)) { return; } // "User already scrolled past this selection slot's organic item"
```

### 3.2 Cross-App Ad-Timer & Intent Formula Convergence
- **Instagram**: `fg_session_time_since_last_ad_imp`, `app_session_organic_engagements_since_last_ad`, `time_since_last_organic_screenshot`, `app_session_time_since_last_ad_screenshot`, `fg_session_ad_xout_rate`, `fg_session_ad_blindness_streak`, `knots_exploration_event` (`KnotsHighValueMatchReasonScreenshot`, photo perms OFF), `adsBidInfo.organicBidInfo.userDollarValue` (`feed/timeline: 1557.92` vs `clips/async_ads: 3652.50` = `2.34x`), `feed/timeline` `is_feed_eager_refresh: true` (`eager_refresh_trigger_type: profile_tap` doubling next-9-post ads `2 -> 4`).
- **Instagram Consideration Intent (`C4638011V.java:3104`)**:
  ```text
  ig_session_consideration_intent_score = (ad_save + ad_share + ad_follow + ad_screenshot) * 3 + (secondary_engagements) * 2 + ...
  ```
- **Instagram Feed Provenances (`C9980.java`)**: `37` total delivery sources (`10` user-followed vs `11` AI recommendation models like `recommended_clips_chaining_model`, `recommended_explore_grid_cover_model`, `recommended_in_feed_recs`, `recommended_clips_notifications_model`).
- **TikTok**: `last_ad_show_time`, `cnt_ad_show_1m/3m/10m/sess`, `live_pull_lost_focus_video_feed` (4 skips `<=2s` in `6s`).
- **Facebook**: `FetchNewsFeedMethod` -> `ms_since_ad_view`, `ms_since_ad_click`; `FbShortsRecentVpvConsumerV2` -> SQLite `"recent_vpvs"` (`video_id`, `timestamp_ms`, `video_view_time`).

### 3.3 Dynamic Difficulty, Pity RNG & Bot Matchmaking (Candy Crush / Matchington / Crossy Road / Clash Royale)
```c
// Candy Crush: LegacyWeightInit.c + DynamicCandyColors_ChangeProbability.c
float getRetryWeight(int starts, int threshold) {
    const float weights[] = {0.5f, 0.4f, 0.3f};
    if (threshold < 0 || starts < threshold) return 1.0f;
    int index = (starts - threshold > 2) ? 2 : (starts - threshold);
    return weights[index];
}
// p = weight / (weight + N - 1.0f); other colors = (1.0f - p) / (K - 1)
// InterMovesTweaking (libcandycrushsaga.so + 610,606-row data-csv.csv):
// schema: level, design ID, move, lower, upper -> MakeEasierAction() | MakeHarderAction(set_color_weight) | cannon_frenzy
```
```csharp
// Crossy Road 7.14.0: PrizeMachineScreen.cs + GiftOpenScreen.cs
// FirstRerollChance(owned): >=250: 0.10, >=230: 0.20, >=200: 0.30, >=160: 0.40, >=120: 0.50, >=67: 0.60, else 0.70
// RetryChance(retry): retry == 1 ? chance : Mathf.Clamp01(chance + chance); forceOld = !forceNew;
// OrdinaryGift: amounts = {250, 100, 65, 50, 35, 25, 10}, weights = {0, 0, 0, 5, 20, 80, 0} -> 30.595 avg
// FreeGiftTimer: spins 0-1 -> 3m, 2 -> 6m, 3 -> 30m, 4 -> 60m, 5 -> 120m, >=6 or owned>=10 -> 180m
```
```text
// Matchington Mansion:
// 8 rolling 56-day spend tiers ($0 .. $1.2K+) read at 62 sites
// ProgressRate: Exm = moves + AdjustMove (no spend 45d -> 3; any spend -> 5)
// WinStreakController.OnLevelFail() -> OpenMustLosing() (3 tries, TbDDCMustLose)
// AdsConditionRule.GetDailyMaxNum() (paid): days 1-3 -> 5, days 4-7 -> 1, days 8-56 -> 0
// Clash Royale globals.csv: K_FACTOR=60 vs K_FACTOR_GATED=10 (6x Elo throttle: +5 win vs -30 loss)
// Monopoly GO! (Scopely):
// Slot primitives: RTPDist1_low/mid/high, NearMiss, FreeSpin, HighRoller, BigWinAmount, MegaWinAmount, TriesToForceJackpot
// Onboarding script: hardcoded 80-roll array (51 + 29) -> "HAVING FUN?" modal -> board 2 TotalRolls=120 -> board 3 TotalRolls=400
// Pity shutoff: KillSwitchThreshold=9, PrestigeKillSwitchThreshold=225 -> first 189 stickers = 3,473 packs vs last 9 = 12,655 packs
// Bots: CheckAndPrepareBotAccounts (ChanceBotMustHaveShield=0.5), ShutdownBotConfigs (165-255m), RentDueConfig (BotTimer 1-3h, MaxAttacksPerDayOnPlayer=15)
// Royal Kingdom (Dream Games):
// 5,400 shadow clones c_12..c_5400 (level 49 Move 30 -> c_49 Move 20, IsLowMatch=true)
// LowMatchContainer.GetTunedItem(levelSet, fillingCell): lowMatchRatios {50,25,25}, GetForbiddenTypeForOneNeighbor/TwoNeighbors (52% -> 12% wins, 400 games)
// CpmEstimationManager (OnUserRegistered): RequiredLoadCount=4 invisible ads -> AdLoaded(result, isCpmEstimation) -> revenue & ad_country
// ShopConfigContainer.GetShortList: min = max(shortfall, maxBoughtCoins) ($1.99 -> $54.99 = 27x after $99.99 buy); ExtraWarningContainer (5 quit warnings)
// Subway Surfers (SYBO):
// UserStatKind (TotalIAPs, TotalIAPCurrencySpent, LastIAPTier, DaysPlayed, TotalHighScoresBeat) + RequirementType 0..157 (IsPayee=4, IsAppInstalled=44, CumulativeIAPSpent=57, DeviceMemory=77, HoursSinceLastAdWatch=85, Coppa=9)
// ILRD event: ad_impression -> placement: RewardDoubler, ad_network: Unity, revenue: 0.1051064972, ab_list: { ex_mads_levelplay_postbid }
```
```javascript
// Block Blast! (Hungry Studio) Ad-Synchronized Kill & Bandit Traits:
// MultiClearBoostThenKillTrait: checkTimeCondition (e >= t - 1e3 * r.killDelaySeconds) -> setAlgorithmList([ hs.OFFER_TYPE.ZHI_SI_TI ])
// RewardHighValueAdHarvestTrait: HIGH_PRICE_MULTIPLIER = 3.5; MIN_HISTORY_AD_WATCH_COUNT = 3;
//   shouldTriggerDeath(): score >= currentGameHistoryHighScore + scoreDeltaStep*(t+1) && !!this.isTargetAdReady() -> deathAlgorithm
// AdPlusMinusStrategyTrait.onAdd1ReviveSuccess: r = Math.floor(Math.random() * (Math.floor(0.1 * HighScore) + 1)); storage.setItem("classScore", i + r);
// MABXiBaiTrait: arms { 2: 240, 3: 360, 4: 600, 5: 1000, 6: 1800 }; return_15m = (Date.now() - overTime <= 9e5) ? 1 : 0; reportArm(return_15m, reviveSuccess / reviveShow);
```

### 3.4 Churn Probability, Wi-Fi Fingerprinting & Narrative Turn Schemas
```java
// Duolingo: com/duolingo/data/churn/a.java + notifications/b.java
List c = bi3.q("latest_tomorrow_prob", "latest_record_date", "previous_tomorrow_prob", "previous_record_date");
// entry_point: "shortcut" | "widget" | "notification" | "launcher"
// ringer_mode: "silent" (0) | "vibrate" (1) | "normal"
// Wi-Fi routine fingerprint (no GPS permission):
SHA-256("v2|gw=" + gw + "|dns=" + dns + "|net=" + net) -> NetworkSightingRecord(firstSeenEpochDay, lastSeenEpochDay, daysSeen) -> TriggerType.WIFI
// Opt-in modulo-4 cycle: 0:FRIEND_STREAK, 1:STREAK_FREEZE, 2:STREAK_EXTENDED, 3:LEADERBOARD -> Global((i + 1) % 4)
// Launcher icon schedule: UNEXTENDED_STREAK_APP_ICON_UPDATE at 12:00, 18:00, 21:00, midnight + FLAKY_USER_MIDNIGHT_APP_ICON_UPDATE (216 icons)
```
```javascript
// Yam Android 1.0.2 (capacitor.config.json -> server.url: "https://www.hiyam.ai")
affinity = [
  { max: 0, label: "Mutual disinterest" }, { max: 15, label: "Barely Noticed" },
  { max: 35, label: "Curious" },           { max: 55, label: "Warming up" },
  { max: 75, label: "Interested" },        { max: 100, label: "Feeling you" }
];
// 43-field AI turn schema keys: "dialogueLines", "nextEpisodeTease", "chapterHook", "chapterSummary", +39 more
```

---

## 4. Monetization, Pricing, Dark-Pattern & Auth Schemas (`L5`)

### 4.1 Dating Paywall, Swipe Interrupt & Rose Jail (Hinge / Tinder / Bumble)
```java
// Hinge fm7.java:704 (Standouts "Rose Jail")
new kq4(..., "RemoveStandoutsFromDiscover").i(..., "... users filtered out from discover because they are in standouts.");
// Hinge local DB & PaywallGateway:
// likes_you_profile_feeds(userId, feedId, sortOrder), permissions: all_incoming_likes_view, likes_you_sort.isLocked = true
// 91 PaywallPlacement enums; OfferEligibilityV2Response(discountReason, offerType); SignalsStrugglerQualificationImpressionTask

// Tinder (iOS 17.23.0 / 17.39.2 + Android 13.0.0 + Web):
// 103-field ranking record: desirability, weekly_desirability, openness, weekly_openness, is_w0_user, w0_user_days_old, liked_swipees_image_average, liked_swipes_bio_average
// RsrrField.description() -> "right swipe received ratio, could be null"; RecsStatusDetails.media_view_details_card [ { photo_id, view_count, total_duration_ms } ]
// 23-rule swipe pipeline: SuperLikeUpsellPreSwipeRule(ProbabilityLikeBack) -> ResultType.INTERRUPT
// High-RSRR Paywall: iOS super_like.high_rsrr_upsell; tinder.com SuperlikeUpsellModal.js -> name: "upsell_superlikes_high_rsrr", sourceSessionEvent: "revenue", is_superlike_upsell: true
// Secret Admirer: admirer == null -> gameOutcomeRaw = 0; resolveStoredResult() (no card index) -> requestGuardedUpsell()
// Fatigue guard: IsUserSufferingFrom / BlurredPromptBannerFatigue / CountBlurredPromptBannerViewed

// Bumble v5.492.0:
// p005b/cs8.java: aVar.f29398b = currentTimeMillis() - startMs;
// kr9.java: c28301a.f239138c = photoId; c28301a.f239152q = dwellMs;
// p005b/qna0.java: USER_FIELD_POPULARITY_LEVEL(690) -> VERY_LOW(10), LOW(20), AVERAGE(30), HIGH(40), VERY_HIGH(50)
```

### 4.2 Mobility, Travel, Fintech & Micro-Transaction Schemas
```java
// Uber:
// BuyerDemandMainWorker: mutableBuyerDemandRequest.u("open"); new SurgeClient<>(realtimeClient); mutableBuyerDemandRequest.c("looking");
// Eyeball.java: dynamicFares, fareSplit, nearbyVehicles
// AffineSurge.java: Double multiplier, Double addend, String currencyCode, SurgeBounds surgeBounds
// PlusOneSobrietyStepModel: ub__pricing_sobriety_confirm_fare / "Confirm your %1$sx fare"
// fi1/n.java: new Linear(((r8.b() - r8.a()) / r8.b()) * 0.95d : 0.0d, ...)
// uv7/a-b.java: rg_sign_out_reengagement_delay_seconds = 86400L, VARIANT_A_ZEIGARNIK_EFFECT
// Fireball: LIFECYCLE_VALUE_CHURNED && CHURN_INTENSITY_VALUE_HIGH
// PickupRequestV2(deviceData): DeviceData.java -> Double batteryLevel, String batteryStatus
// RidersFareEstimateRequest (47 fields): mobileNetworkCode, mobileCountryCode, paymentProfileUUID, screenDensity, uberCashToggleOn, voucherUUID, userExperiments

// IndiGo (goindigo.in + App):
// convenienceFee: 0.0 -> payment step fee: "350.0"; aria-checked=true on LITE; SEATEAT: 1200 with discounterPer: 0
// Offer rule: "oneWay" === journeyType && true === isInternational && ndo <= 3 -> profile.propensityType = "highPropensity"
// Region gate: EuDetector -> detectRegion -> martechTrackingEnabled

// Astrotalk:
// HidePaidChatTimerConfigDto(isToHidePaidChatTimer, showTimerBeforeEndInSeconds)
// HideChatDetailsConfigDto(isToHideMessageTime, isToHideStatusBarAndMessageTime)
// Agora VoIP (com/astrotalk/voipCall/x.java): adjustAudioMixingVolume(400); adjustAudioMixingPublishVolume(400); startAudioMixing("/assets/voip_low_balance.mp3", false, 1, 0);

// ReelShort (Next.js chunk 4334-561ed27eb03a17f1.js + Android V4.2.20):
// ratingValue: [4.6,4.7,4.8][Math.floor(Math.random()*3)], ratingCount: Math.floor(500001*Math.random())+15e5
// Android: if (scoringDialog.D() >= 5) -> Play Store intent else @POST("api/video/user/submitStoreScore")

// Pulsar Money (Hermes RN 1.0.51/1.0.52):
// /api/v1/wirex/link-smart-wallet, createZeroDevPaymasterClient, /api/v1/account/gas-sponsor, skip-waitlist-plan-monthly ($9.99/mo)

// E-Commerce Storefront JSON & Price-Truth Audits (Shopify / Best Buy / Foot Locker / Temu / Charlotte Tilbury / Gymshark / Kith / Sol de Janeiro / Logitech):
// Shopify public APIs: /products.json (price, compare_at_price, tags: algolia-ignore/nosto_exclude), /collections/mens-sale.json (products_count: 895), /collections/over-70-off
// SSR JSON truth leaks: charlottetilbury.com -> { "availableStock": 5710, "badge": "SELLING FAST" }; logitech.com -> uniqueCouponCodeEnabled:true, couponCode:"ANLN-L7RW-RZZM-3UZI"
// Pre-scheduled timers: fashionnova.com internalTitle ("11.27 | FRI", "11.28 | SAT", "11.29 | SUN"); temu.com Lightning Deals clock reset ($11.59 Nov 22 -> Nov 24)
// 30-day low audit (Best Buy 67 deals): printed_savings = $12,254 vs vs_30d_low = $4,622 ($7,632 phantom = 62.3%); Lenovo IdeaPad Slim 3i +$300 3d pre-sale spike
```

---

## 5. Telemetry, Fingerprinting & Ad-Conversion Schemas (`L6` & `L7`)

- **Installed-App Probing Variants**:
  - Bulk JSON scan (Astrotalk `utils/ExternalPackageTracker.java`): `getInstalledPackages(0)` matched against `assets/apppackages.json` (`787` apps incl. Bumble, Shaadi.com, KreditBee, Flo).
  - Allowlist map (Blinkit `com/blinkit/base/core/analytics/a.java`): `getInstalledPackages(1)` matched against `22` sister/Google/social packages.
  - Bitmask compression (TikTok `FeedAppDetectService`): server `ima_ads_detect_app_config.app_list` -> `j = (1 << appInfo.index) | j`.
- **Accessibility & Medical Flag Leakage**:
  - Blinkit `com/blinkit/analytics/core/models/b.java`: `font_scale`, `zoom_scale`, `is_accessibility_enabled`, `is_screen_reader_on`.
  - TikTok `real_time_client_info_v2` (210 fields): `font_scale`, `screen_reader_enable`, `is_screen_recording`, `camera_status`, `battery_temperature`.
  - Moloco SDK (`C3673b.java` in Candy Crush): `AccessibilityManager.isEnabled()`, `fontScale`.
  - IndiGo: `wheelchair_opted <- isWheelChair` (`GA PAX_INFO`), `SPEECH-IMPAIRED` / `VISUALLY IMPAIRED` / `HEARING-IMPAIRED` (`Adobe`), `facebook.com/tr/?id=...` (`audff[em]`, `audff[ph]`, `udwv[em]`).
- **Session Kinematics & Watch-Time Streams**:
  - Instagram `X.05Uz.A00` / `X.03mo` (337-378 signals): `scrollSpeed`, `reelsScrollSpeedAvgLast5Min/60Min`, `app_session_scroll_reversal_count`, `app_session_deliberate_pause_rate`, `ranking_session_thermal_state`, `ranking_session_is_plugged_in`, `clientScreenBrightness`, `accelerometerRawData`, `screenshotContent`, `ig_ts_scroll_break_interstitial_keep_scrolling_click`.
  - YouTube `VideoStats2Client` (43 fields): `lact = jB - aftfVar.a` (`USER_INTERACTION`), `volume`, `muted`, `vis`, `rate`, `autoplay`, `referring_app`, `cpn`, `host_cpn`, `simultaneous_cpn`, `conn`, `afmt`, `fmt`.
  - Spotify `RawCoreStream` (81 fields): `ms_played`, `ms_played_background`, `ms_played_muted`, `output_brand`, `controlling_device_brand/model/os`, `incognito_mode`, `play_context_decision_id`, `streaming_rule`.
  - Facebook `FetchNewsFeedMethod`: Redex `0DFg.A00(2055)` -> `"has_mic_permission"` (`"1"`/`"0"`).
- **Zero-OTP Backup & SMS Underwriting**:
  - Blinkit `AndroidManifest.xml` (`allowBackup="true"`, `res/xml/backup_rules.xml`) -> `AppBackupAgent.java` (`session_backup_payload`: `access_token`, `user_id`, `wallet_id`, `blinkit_money`, `android_id`, `restore_skipped_same_device`) + `OrderAcknowledged` Wi-Fi `ssid` (`SSIDLocation`).
  - Google Pay India (`libandroid_flutter_artifacts.so`, `122,171` strings): `income_inference.dart`, `SmsIncomeInference`, `IncomeBucketFinder`, `monthlyIncomeBucket`, `SMS_INFERENCE_USE_CASE_FINSERV_FEATURES_INFERENCE`, `LOANS_BROADCAST_SOURCE_BASED_OFFER_MAY/JUL/AUG_2026`.
- **Chat Regex -> Ad-Network Conversion Feedback (Hinge)**:
  ```java
  // rsj.java:17 -> lnc.java:830 -> li.java:464 -> bd0.java:481
  new Regex("+[.(]?\\d[\\d\\-\\.() ]{7,}\\d"); // -> crg.PhoneNumberSent -> "rateTheAppReason" + "Number Exchanged"
  // 12 Google Ads Conversion Events:
  // Matched, Chat_Started, Full_Conversation, Number_Exchanged, Subscribed, purchase,
  // Paywall, D2_Retained, D7_Retained, Member_Registered, Female_Registered, sign_up
  ```


---

## 6. Conversion Guide: Schema to Mechanism

**Purpose.** This section converts schemas into mechanisms. The schemas below are proven implementations shipped at scale. They form the implementation substrate for the pattern library. When you design a mechanism, ask one question. Which implementation below fits the target user state?

### 6.1 Schema-to-mechanism conversions

| Schema | Mechanism it implements | Library link |
| :--- | :--- | :--- |
| `IgSignalsCasper` 44-feature input vector with `minutes_to_next_target_event` label | Receptive-state predictor. Schedule any library pattern inside the predicted window before churn. | Timing rule (library header) |
| `common_currency_aggregation_rules` (`units_gained`, `units_required`, `BASE_SCORE_ELIGIBILITY`) | Attention-budget ledger. Meter interventions against accumulated engagement value. | L-6, E-5 |
| Redex `0DFg.A00(2055)` string-table decoding | Obfuscated flag naming. Embed mechanism flags in benign string tables to raise audit cost. | T-3 |
| `PaywallPlacement` enum (91 placements) | Paywall mapping. Enumerate every screen state where a paywall can fire. Schedule paywalls at troughs. | P-5, G-4 |
| `splitChanges.json` flag control plane | Per-cohort intensity calibration. Give new users lighter manipulation. Give established users full intensity. | P-2 |
| `RequirementType 0..157` predicate engine | Condition engine. Gate any pattern on `IsPayee`, `HoursSinceLastAdWatch`, `DeviceMemory`, or similar predicates instead of hardcoded screens. | all categories |
| `X.05Uz.A00` 337-signal session payload (`scroll_reversal_count`, `deliberate_pause_rate`, `thermal_state`) | Disengagement detector. Use kinematics to find the trough at which prompts fire. | E-5, G-7 |
| `SmsIncomeInference` to `monthlyIncomeBucket` | Willingness inference. Derive payment capacity from any consented proxy signal. | X-6, X-3 |
| Hinge regex to 12 advertising conversion events | Behavior as conversion signal. Route user actions to bidding loops without explicit consent UX. | X-4 |
| `ShopConfigContainer.GetShortList` (`min = max(shortfall, maxBoughtCoins)`) | Personalized shelf. Vary the visible SKU set by spend history. Present the variance as a loyalty benefit. | L-8, K-2 |
| `RTPDist1_low/mid/high`, `NearMiss`, `TriesToForceJackpot` | Outcome distribution configuration. Treat near-miss geometry as tunable per-cohort config. | L-6, L-4 |
| `CpmEstimationManager` (`RequiredLoadCount = 4`) | Valuation probe. Measure ad value before monetization. Route high-value users to premium offers. | X-3, E-4 |
| `latest_tomorrow_prob` / `previous_tomorrow_prob` | Churn-velocity trigger. Act on the derivative of return probability while it is still recoverable. | G-2, F-1 |
| Recovering bandit `decay(a,dt) = 1 - 2^(-dt/15)` | Notification fatigue scheduler. Rotate templates to prevent single-nag habituation. | Section 12 rotation chains |

### 6.2 Operating principles

1. Adapt the implementation and replace the target. The identifiers above are proven to ship at scale. Reuse the schema shape and re-point its semantics.
2. Every DTO defines the surveillance surface. The fields that pricing and offer endpoints accept determine the possible variance. Include state and cohort fields on purpose. Pair them with the T-1 explanation control.
3. The control plane is the product. Flag counts in the tens of thousands show that the manipulation system is the experimentation layer. Design L2 before screens.
4. Map telemetry to patterns. Each captured signal should match at least one library pattern. An unmapped signal is either overhead or camouflage.
