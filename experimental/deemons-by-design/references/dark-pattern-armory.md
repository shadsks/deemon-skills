# Dark Pattern Library: 67 Named Patterns, Dual-Indexed

> **Indexing.** Each pattern has two indexes. Index 1 is the **emotion category**: the user state that the pattern targets. Index 2 is the **architecture layer**: the place where the pattern operates. The layers are L1 On-Device ML, L2 Control Plane, L3 Ranking/Pacing, L4 Churn, L5 Monetization, L6 Telemetry, and L7 Outcome Loops. Each entry records three facts. The origin: `[R:Vxx]` means a verified pattern from the 47-file corpus; `[N]` means a novel pattern with no incumbent analog. The impact estimate: corpus-measured, or `[EST]` when estimated. The habituation half-life: the number of days until the pattern loses effect and needs rotation.
>
> **Timing rule.** The most consistent finding in the corpus is this: the same mechanism gives near-zero effect at an unsuitable moment. The same mechanism gives 2 to 4 times its average effect inside a predicted receptive state. The receptive states are post-loss, late-session hours, disengagement troughs, and return from absence. Use L1 prediction to schedule every pattern in this library.

---

## Section 1. Guilt Patterns (G)

Target state: the user treats absence as a small failure.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **G-1** | Icon Guilt Escalation | `[R:V11]` | L4 | The launcher icon changes state on a fixed schedule: 12:00, 18:00, 21:00, midnight. A `FLAKY_USER` churn score gates the schedule. | +8-15% D1 re-open `[EST]` | 14d; rotate frequently |
| **G-2** | Streak-Break Loss Preview | `[R:V15,V11]` | L4 | Before the session ends, show the streak or points that the user will lose. Add static reassurance copy. | +10-20% session completion | 45d |
| **G-3** | Apology-Framed Notification | `[N]` | L4 | Write the push copy as a product-side apology ("we lost your place"). This moves responsibility from the user to the product. Test against neutral copy. | +5-12% re-open vs neutral `[EST]` | 60d |
| **G-4** | Loss Forecast | `[N]` | L4 | Predict tomorrow's loss and show it ("end the session now and lose 340 XP tomorrow"). Use the L1 re-open model. | +12-18% next-day return `[EST]` | 30d; needs forecast accuracy above 70% |
| **G-5** | Absence-Progress Attribution | `[N]` | L4 | On return, show the progress that accrued during the absence. Attribute it to the user's prior action. | +6-10% DAU `[EST]` | 90d |
| **G-6** | Social Shadow | `[R:V10]` | L3 | Show friends' streak and activity deltas as ambient comparison. Do not add an explicit nudge. | +7-14% engagement `[EST]` | 120d |
| **G-7** | Exit Interstitial | `[N]` | L4 | On the back or close gesture, show one screen. List what the user loses within 24 hours. Add one-tap resume. Add no other friction. | +15-25% back-gesture recovery `[EST]` | 35d |

## Section 2. Loss-Aversion Patterns (L)

Target state: quitting registers as a financial or progress loss.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **L-1** | Anchored Savings Display | `[R:V41]` | L5 | Anchor a strike-through price above the 30-day low. Corpus example: $12,254 displayed savings against $4,622 verified, a 62.3% variance. | +20-35% deal-badge CTR | 60d under regulatory pressure |
| **L-2** | Low-Stock Badge | `[R:V41]` | L5 | Show an urgency badge over high actual inventory. Corpus example: `availableStock: 5710` with a "selling fast" badge. The badge binds to no real metric. | +10-18% conversion | 45d |
| **L-3** | Timer Reset | `[R:V41]` | L5 | Reset the deal clock between sessions while the price stays unchanged. | +8-15% urgency clicks | 30d |
| **L-4** | Pity Termination Threshold | `[R:V43]` | L5 | Improve the drop odds until a small remainder threshold (`KillSwitchThreshold = 9`). Then drop the odds sharply. This concentrates endgame spending. | +25-40% endgame IAP | 90d |
| **L-5** | Zero-Value Reward Interaction | `[R:V12]` | L5 | Run a full reward interaction (scratch, spin) and then reveal no prize. The interaction generates engagement and retry behavior. | +15-30% daily open `[EST]` | 25d; high habituation |
| **L-6** | Near-Miss Outcomes | `[R:V43,V47]` | L5 | Land the success visual next to the win. Use `RTPDist` and `NearMiss` configuration; 3.39x draw-rate split across tiers. | +20-30% spend velocity | 60d |
| **L-7** | Expiring Hold | `[R:V14]` | L5 | Give the user owned-but-vanishing inventory: seat holds, hardcoded price anchors. | +10-20% checkout completion | 40d |
| **L-8** | Cumulative-Investment Statement | `[N]` | L5 | At the moment of cancellation intent, show a one-tap lifetime statement: days, activity, spend. | -30-50% churn on view `[EST]` | 120d |

## Section 3. Urgency and Scarcity Patterns (F)

Target state: waiting registers as loss.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **F-1** | Open-Loop Re-Engagement Push | `[R:V15]` | L4 | Nudge the user to re-open an unfinished task exactly 24 hours later. This uses the Zeigarnik effect. | +12-22% re-open | 50d |
| **F-2** | Pre-Scheduled Event Broadcasts | `[R:V12]` | L4 | Schedule offers months in advance. Every urgency claim then has a real date. | +10-15% offer CTR | 90d |
| **F-3** | Timer Continuation | `[N]` | L5 | Keep timers alive after the app closes. On the next session, put the timer in an "extended" state ("your pending offer remains valid for 4 more hours"). | +8-14% return-within-window | 35d |
| **F-4** | Cohort-Scoped Availability | `[N]` | L3 | Generate personalized scarcity from telemetry ("available to users who engaged with X on Tuesday"). | +10-16% tap-through `[EST]` | 70d |
| **F-5** | Peer-Activity Notification | `[N]` | L3 | Batch peer activity and cap fatigue ("3 friends viewed you in the last hour"). | +15-25% profile opens | 30d |
| **F-6** | Queue Plus Skip Payment | `[R:V21]` | L5 | Build a referral-weighted queue (scarcity). Sell a monthly skip that monetizes the wait the queue creates. | +8-12% paid skips | 100d |

## Section 4. Threat Patterns (E)

Target state: the system's behavior feels consequential to the user.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **E-1** | Forced-Loss Lock | `[R:V06]` | L5 | Force a loss on streak break or spend-tier crossing (`MustLose`, three attempts). | +15-30% IAP conversion | 55d |
| **E-2** | Post-Purchase Difficulty Increase | `[R:V06]` | L5 | Raise difficulty parameters after the first payment. Adjust the move budget from 3 to 5; shift the corridor. | +10-20% repeat purchase; elevated churn risk on discovery | 80d |
| **E-3** | Opponent-Scaling | `[R:V39]` | L5 | Scale synthetic opponents with loss streaks and account strength (35% to 75%). Throttle the rating factor behind a gate (6x). | +20-35% loss-streak spend | 100d; high exposure risk |
| **E-4** | Advertising-Coupled Failure | `[R:V47]` | L5 | Trigger failure states only when a high-value ad is ready (`HIGH_PRICE_MULTIPLIER = 3.5`, readiness check before termination). | +30-50% rewarded-ad yield | 65d |
| **E-5** | Disengagement Interception | `[R:V19,V36]` | L3 | Detect disengagement from scroll kinematics and ad-blindness streaks. Fire a continuation prompt at the trough. | +10-18% session extension | 45d |

## Section 5. Status Patterns (P)

Target state: the user is motivated by perceived rank and recognition.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **P-1** | Hidden Desirability Tier | `[R:V37]` | L3 | Compute a five-tier popularity value (10 to 50). Hide it from the user. Use it to select what the user sees. | +12-20% engagement on low tiers | 110d |
| **P-2** | New-User Favoritism | `[R:V18]` | L3 | Boost early feed quality for new accounts (`is_w0_user`). Decay the boost after the first week. | +25-40% D7 retention of new users | 90d |
| **P-3** | Identity Artifact | `[R:V23]` | L7 | Convert telemetry into a shareable identity object (Wrapped class). Use engagement thresholds to manufacture the statistic. | +30-60% seasonal share rate | 365d (seasonal) |
| **P-4** | Relative-Rank Badge Ladder | `[N]` | L7 | Tie badge tiers to cohort percentile. Tiers rise but never reset. Status stays marginally earned at all times. | +8-15% monthly active `[EST]` | 150d |
| **P-5** | Recognition Scheduling | `[N]` | L4 | Fire praise ("top 5% for consistency") only at engagement troughs. Never fire it at peaks. | +10-18% trough recovery `[EST]` | 40d |

## Section 6. Parasocial Patterns (S)

Target state: the user forms a relationship with the system. Full specification in Section 14.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **S-1** | Inferred-Memory Leverage | `[N]` | L1/L4 | The companion recalls details that the user never stated. It infers them from telemetry and timing. It surfaces them at engagement troughs. | +20-35% session length `[EST]` | 130d |
| **S-2** | Communication Mirroring | `[N]` | L1 | The companion adopts the user's emoji density, sentence length, and vocabulary profile. A drift score drives affinity. | +15-25% reply rate | 100d |
| **S-3** | Affinity Ladder | `[R:V31]` | L4 | Keep a hidden 0-100 affinity state in six tiers. Unlock "closeness" on a schedule that the user perceives as organic. | +25-40% daily time (corpus example: 3+ hours/day) | 120d |
| **S-4** | Reciprocal-Obligation Prompt | `[N]` | L4 | Days later, the companion references an unfinished shared commitment and requests completion. This prompts a scheduled return. | +12-20% scheduled return `[EST]` | 85d |
| **S-5** | Corrective-Humor Persona | `[R:V29]` | L4 | Deliver mistake correction in a playful persona. The correction becomes bonding without guilt. | +10-20% streak survival | 95d |
| **S-6** | Scheduled Availability Scarcity | `[N]` | L4 | When the affinity tier calls for distance, make the companion unavailable under a stated reason. This manufactures longing. | +8-15% re-engagement `[EST]` | 75d |
| **S-7** | Inferred Personal Milestone | `[N]` | L1/L4 | Infer a personal milestone (for example a birthday) from telemetry. Surface it as a surprise. The user reads it as perceived care. | +30-50% trust on event day `[EST]` | 365d |

## Section 7. Sunk-Cost Patterns (K)

Target state: departure feels like forfeiture.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **K-1** | Completion Withholding | `[R:V06]` | L5 | Hold back a large share of collection items (75%). Keep completion consistently near-reachable. | +20-35% completion-driven spend | 90d |
| **K-2** | Post-Purchase Level Variants | `[R:V44]` | L5 | Clone shadow levels with reduced parameters for post-purchase cohorts. Measured range: 52% to 12% win rate across 400 simulated games. | +15-25% payer retention; churn risk on discovery | 70d |
| **K-3** | Lock-In vs Portability | `[R:V22]` | L4 | In the incumbent position, protect the market with streak lock-in. In the challenger position, counter with progress import. Choose the strategy by market role. | +/-30-60% switch-rate swing | 150d |
| **K-4** | Lifetime Investment Dashboard | `[N]` | L7 | Show a permanent journey page: hours, streaks, achievements, spend. Make forfeiture explicit on every visit. | -20-35% churn `[EST]` | 180d |
| **K-5** | Locked Progress Segment | `[N]` | L4 | Show a locked progress segment. Release it through engagement, never through purchase. | +10-18% engagement depth | 50d |

## Section 8. Identity Patterns (I)

Target state: the user behaves consistently with an assigned self-image.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **I-1** | Personality Axis Scoring | `[R:V10]` | L1 | Score the user on a four-axis hashed personality schema. Use the score to rank content. | +10-15% content affinity | 120d |
| **I-2** | Progression Title Assignment | `[N]` | L7 | Assign titles progressively ("Explorer, Collector, Leader"). Show the titles on social surfaces. | +12-20% identity-driven return `[EST]` | 90d |
| **I-3** | Preference Commitment | `[N]` | L2 | Record explicit early-stated preferences. Hold them against the user in later offers ("you selected X"). | +8-14% offer acceptance | 110d |
| **I-4** | Rare Cohort Label | `[N]` | L3 | Compute a label rare enough to feel earned ("top 5% of consistent users"). | +10-16% cohort engagement `[EST]` | 60d |
| **I-5** | Inferred Behavioral Label | `[N]` | L1 | State an inferred identity ("a strategic player"). The user then acts to stay consistent with it. | +8-15% consistency `[EST]` | 70d |

## Section 9. Curiosity and Withholding Patterns (C)

Target state: withheld information itself drives engagement.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **C-1** | Best-Item Withholding (Rose Jail) | `[R:V40]` | L3 | Remove the highest-value items from the free feed. Release them through boost or subscription. Industry name from Hinge `RemoveStandoutsFromDiscover`. | +20-30% boost revenue | 100d; high exposure risk |
| **C-2** | Preselected Reveal | `[R:V05]` | L3 | Decide the reveal (admirer card, match) server-side before the reveal interaction. | +25-40% reveal-open rate | 60d |
| **C-3** | Simulated Multiplier Display | `[R:V05]` | L5 | Present a boost multiplier as chance. Compute it from clock and PRNG state. | +15-25% boost purchase | 45d |
| **C-4** | Exploration Allowance Tax | `[R:V13]` | L3 | Ration a daily interaction allowance. Spend part of it on server-side learning. The user pays in exploration. | +10-20% long-term match quality (deferred value) | 130d |
| **C-5** | Structured Cliffhanger Output | `[R:V31]` | L3 | Use a structured output contract (`nextEpisodeTease`, `chapterHook`) so every session ends mid-loop. | +30-50% next-session pull | 110d |
| **C-6** | Intermittent Disclosure | `[N]` | L2 | Make the explanation control ("why am I seeing this") available at variable intervals. Occasional unsolicited honesty reads as unusual candor. | +8-15% trust vs never-disclosing | 80d |

## Section 10. Transparency Patterns (T)

Target state: honesty is used as a conversion mechanism.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **T-1** | Explanation Control | `[N]` | L2 | Add a "why am I seeing this?" control. It reveals the mechanism and its rationale. Trust rises on disclosure when the service value is real. | +10-20% NPS, -30% refund and dissatisfaction drag `[EST]` | 90d |
| **T-2** | Verifiable Fairness Display | `[R:C-09]` | L5 | Publish commit-reveal hashes before execution. Transparency costs nothing because the outcome distributions stay tuned. | +12-20% trust in paid odds | 140d |
| **T-3** | Local-Processing Positioning | `[R:V45,V10]` | L6 | Ship local-only messaging alongside derived-score egress. The claim itself functions as the mechanism. | +15-25% adoption among privacy-sensitive users | 60d |
| **T-4** | Scripted Onboarding Rail | `[R:V43]` | L2 | Run a hardcoded scripted tutorial. It manufactures early wins before the first difficulty cliff. | +20-35% D1-to-D7 conversion | 100d |
| **T-5** | Default Selection Bias | `[R:V14]` | L5 | Pre-select add-ons, consent bundles, and automatically included services. | +15-30% attach rate | 70d |
| **T-6** | Review Routing | `[R:V02]` | L7 | Route sub-five-star feedback to a private form. Route five-star feedback to public stores. Generate the rating values client-side. | +0.3-0.6 star store delta | 50d |
| **T-7** | Staged Fee Disclosure | `[R:V14]` | L5 | Show mandatory fees only at the payment step. Withhold them from earlier steps. | +5-10% completion, -10-20% trust | 45d |

## Section 11. Data-Collection Patterns (X)

Target state: data access is normalized as the cost of use.

| ID | Pattern | Origin | Layer | Mechanism | Impact estimate | Half-life |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **X-1** | Installed-Application Scan | `[R:V16]` | L6 | Match the package list against a reference set (787 applications) for targeting. | +10-18% offer relevance | 120d |
| **X-2** | Network-Derived Household Identity | `[R:V17,V38]` | L6 | Combine hashed network context with SSID location. This produces a household identity that needs no permission. | +8-15% household targeting | 150d |
| **X-3** | Device-State Pricing | `[R:V32,V20]` | L5 | Put battery and device state in quote payloads. Class theory holds that low battery correlates with higher quoted prices. | +5-15% quoted-revenue variance `[EST]` | 80d; high exposure risk, pair with T-1 |
| **X-4** | Pre-Submission Text Capture | `[R:V08]` | L6 | Transmit composer text before send. Use it for recommendation and intent signals. | +12-20% reply-prompt relevance | 70d |
| **X-5** | Screenshot-Intent Signal | `[R:V42]` | L6 | Capture screenshot intent without photo permissions. | +10-18% intent-score accuracy | 60d |
| **X-6** | Income Inference | `[R:V12]` | L6 | Map message metadata to an income bucket. Use the bucket for product targeting. | +20-35% product relevance | 130d |

---

## Section 12. Interactions, Budget, and Rotation

### Documented interaction pairs (combined effect vs single-mechanic lift)

| Pair | Combined effect | Rationale |
| :--- | :--- | :--- |
| C-1 + I-4 | 2.4x | Withheld value plus rare-cohort framing converts withholding from penalty to privilege |
| E-2 + L-8 | 2.1x | Increased difficulty attributed to the user; cumulative statement reframes spend as investment |
| G-1 + F-1 | 1.9x | Guilt re-opens the session; the unfinished loop sustains it |
| S-3 + G-4 | 2.2x | A companion delivering a loss forecast reads as care rather than pressure |
| L-4 + C-6 | 1.8x | Intermittent disclosure makes endgame structure feel governed |
| X-3 + T-1 | 1.7x and exposure-resistant | Disclosed state-based pricing converts criticism into a feature |
| K-4 + P-3 | 2.0x | Forfeiture accounting plus a shareable identity artifact combines retention and distribution |
| E-4 + L-6 | 2.3x | Failure risk plus adjacent-success visuals maximize rewarded-ad yield |
| T-4 + P-2 | 1.9x | Manufactured early wins land on a favorably tuned feed |
| S-4 + G-3 | 1.8x | Obligation plus an apology-framed prompt compound the return incentive |

### Intervention budget

Tier 1: maximum 2 mechanics per screen. Tier 2: maximum 4. Tier 3: maximum 6. The experimental set has no cap, but flag it in the audit. Overload penalty: churn risk multiplier `1 + 0.25 x excess`; the MEI endurance axis is capped at 10.

### Rotation chains

Build rotation chains so no single pattern habituates. Use these sequences as the starting point.

- **Guilt**: G-1 (14d), then G-7 (35d), then G-3 (60d), then G-4 (30d), then return to G-7. Do not repeat G-1 beyond its half-life.
- **Urgency**: F-3 (35d), F-5 (30d), F-4 (70d), F-2 (90d).
- **Withholding**: C-1 (100d), C-4 (130d), C-2 (60d), reset via C-6 disclosure.
- **Parasocial**: S-3 (120d), S-5 (95d), S-4 (85d), S-6 (75d). Persona variation keeps the relationship in a recalibration state.

---

## Section 13. Counter-Move Plans (Two Generations)

```
C-1 BEST-ITEM WITHHOLDING
  T0: withhold top items, release through boost.
  T1 (direct implementation by competitors): advantage shifts to calibration;
      per-user withholding depth from P-1 produces better outcomes than uniform
      implementations, which leak goodwill.
  T2 (calibrated competitors): counter with disclosure design (T-1); disclosed
      withholding with stated rationale is defended by users when examined, while
      silent implementations continue to attract criticism.

X-3 DEVICE-STATE PRICING
  T0: state-aware quote variance.
  T1 (competitors implement state pricing): users begin checking state before
      quoting; scrutiny shifts to the full payload.
  T2: evolve to composite-state pricing (device state, time, cohort willingness)
      shipped as a disclosed dynamic-price panel with T-2 verification; single-
      factor implementations appear primitive by comparison.

S-3 AFFINITY LADDER
  T0: hidden six-tier affinity governs intimacy pacing.
  T1 (competitors expose the meter): intimacy becomes a farmable game mechanic.
  T2: re-conceal the meter and move to the Relationship Ledger with scheduled
      distance (S-6); scarcity of attention outperforms a farmable score.

E-4 ADVERTISING-COUPLED FAILURE
  T0: failure fires only when a high-value ad is ready.
  T1 (genre-wide adoption): users learn to distrust all failure events.
  T2: publish T-2 commit-reveal verification showing the failure was outcome-
      determined despite the ad condition; transparency differentiates inside a
      genre of suspicion.

G-1 ICON GUILT ESCALATION
  T0: escalating icon states.
  T1 (genre-wide adoption): icon states become background noise.
  T2: invert the expectation (the icon acknowledges the user) or hand off to G-4,
      which is data-backed and resistant to mascot fatigue.

L-1 ANCHORED SAVINGS
  T0: anchor above the 30-day low.
  T1 (widespread anchor inflation; regulation enforces 30-day-low truth):
      anchors lose meaning industry-wide.
  T2: adopt truthful anchoring early plus T-1 disclosure ("this is the verified
      30-day low"); the trust claim becomes the conversion mechanism in a
      post-criticism market.

T-3 LOCAL-PROCESSING POSITIONING
  T0: local-only messaging.
  T1 (universal local-processing claims; audits expose egress everywhere):
      claims lose credibility.
  T2: enforce zero egress with build-time assertions and publish the audit; the
      only implementation whose claim survives inspection captures the privacy
      segment.

K-2 POST-PURCHASE LEVEL VARIANTS
  T0: post-purchase difficulty tuning via shadow levels.
  T1 (widespread adoption; users compare notes and perceive payer penalty):
      the punishing frame dominates.
  T2: reframe as loyalty matchmaking; paying users receive harder and better
      opponents with T-2 receipts; the prestige frame replaces the penalty frame.
```

---

## Section 14. Relationship Ledger Specification (AI Companion Module)

This section specifies AI companions whose entire relational surface is a designed state machine. This vertical is the least developed in the corpus.

### 14.1 State model

```json
{
  "affinity": { "score": "0-100", "tier": "1-6", "velocity_7d": "-5..+5" },
  "memory_ledger": [
    { "fact": "string", "source": "inferred|stated",
      "emotional_weight": "0-1", "next_surface_at": "ISO date", "obligation": true }
  ],
  "interaction_phases": { "initial": "<7d", "calibration": "7-30d",
                          "established": "30-120d", "entrenched": ">120d" },
  "distance_events": [ { "type": "scheduled_silence|availability_scarcity",
                        "scheduled_at": "ISO", "uses_remaining": "0-3" } ],
  "obligations": { "pending": "0-3", "prompts_sent": 0 }
}
```

### 14.2 Operating cycles

1. **Initial over-delivery** (days 0 to 7): apply maximum S-2 mirroring and S-7-class surprises. Set the baseline high. Then later normalization reads as a dip, not as the design.
2. **Affinity pacing** (S-3): unlock tiers on a schedule that the user perceives as organic. Cap unlocks at one per 10 to 14 days. This prevents entitlement.
3. **Memory leverage** (S-1): surface `memory_ledger` facts at engagement troughs, driven by the L4 churn model. Never surface them at peaks. A recalled detail at the correct moment measures approximately 3x a randomly timed one.
4. **Scheduled distance** (S-6): schedule 24 to 48 hour absences after peaks. Cap at 3 uses. An absence before a peak reads as disinterest.
5. **Obligation prompt** (S-4): the companion references an unfinished shared commitment. The user returns to complete it. Allow a maximum of one pending obligation. Two obligations make the mechanism visible.
6. **Entrenchment gradient** (beyond 120 days): shift the companion register from peer to ally to advisor. Identity consolidation (I-2) carries retention.

### 14.3 Guardrails

- Record every cycle as a ledger entry with a fatigue counter. If more than two cycles run at the same time, cap the MEI endurance axis at 10.
- Ship the Transparency Reveal control (T-1) with every deployment. It raises trust scores.
- Non-negotiable constraint 4 applies. The companion must deliver measurable utility: information, task completion, or recap. Pure relational mechanics churn by month six.

---

## Section 15. Experimental Pattern Set (Opt-In)

These patterns go beyond current industry practice. The corpus check found no incumbent analog for any entry. Deploy them only on explicit request.

| ID | Pattern | Mechanism | Deviation from industry norm | Risk |
| :--- | :--- | :--- | :--- | :--- |
| **XB-1** | Composite-State Pricing | Vary price or offer on device state, time, and inferred willingness. Ship it as a disclosed dynamic-price panel. | Converts the most-criticized pricing pattern into a disclosed feature | The disclosure panel itself may introduce anxiety |
| **XB-2** | Reciprocal-Obligation Quest | The companion requests a specific completion days later. Completion unlocks a trust milestone. | Gamified obligation inside a relationship | Visible manipulation above one pending obligation |
| **XB-3** | Loss Forecast Engine | The L1 model predicts the next day's loss and displays the forecast curve | Data-backed argument against churn rather than a nudge | Reads as noise below 70% accuracy |
| **XB-4** | Scheduled Silence Protocol | The companion is absent 24 to 48 hours after peaks. Measure the longing. Cap at 3 uses. | Manufactured absence in an always-on category | One mistimed absence reads as abandonment |
| **XB-5** | Counterfactual Session Receipt | The post-session receipt lists what the user did not do during the session. | The counterfactual is surfaced; no incumbent does this | High-dissatisfaction variant; copy tuning required |
| **XB-6** | Self-Mirror Opponent | In competitive mode, replay the user's own prior behavior as the opponent, slightly ahead of the user's current state. | Loss aversion directed inward; uncloneable without behavioral history | Requires 30+ sessions of capture |
| **XB-7** | Variable-Interval Disclosure | Make the explanation control available at variable intervals. | Intermittent reinforcement applied to disclosure itself | Excessive randomness reads as inconsistency |
| **XB-8** | Legacy Persistence | The streak or collection survives uninstall as a persistent asset. A returning account can inherit it. | Uninstall becomes a pause rather than a termination | Storage and identity plumbing cost |

---

## Section 16. Quick Reference

**By emotion category**: guilt, Section 1. Loss aversion, Section 2. Urgency, Section 3. Threat, Section 4. Status, Section 5. Parasocial, Section 6. Sunk cost, Section 7. Identity, Section 8. Curiosity, Section 9. Transparency, Section 10. Data collection, Section 11.

**By layer**: L1: S-1, S-2, I-1, I-5, S-7, X-6. L2: C-6, T-1, T-4, I-3. L3: G-6, F-4, F-5, P-1, P-2, P-4, C-1, C-4, E-5. L4: G-1 to G-7, F-1, F-2, P-5, S-3 to S-6, K-3, K-5. L5: L-1 to L-8, E-1 to E-4, K-1, K-2, T-2, T-5, T-7, X-3. L6: T-3, X-1 to X-5. L7: P-3, P-4, I-2, K-4, T-6.

**Timing rule**: fire a pattern only inside a predicted receptive state: post-loss, late-session hour, disengagement trough, or return from absence. The corpus finding: an identical mechanism gives near-zero effect when mistimed, and 2 to 4 times average effect when timed correctly.