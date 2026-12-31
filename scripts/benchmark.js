#!/usr/bin/env node
"use strict";

const { spawnSync } = require("child_process");
const path = require("path");
const { performance } = require("perf_hooks");

const ROOT = path.resolve(__dirname, "..");
const DETECTOR = path.join(ROOT, "skills", "deemons-vs-vibes", "scripts", "detect.js");
const BEFORE = path.join(ROOT, "examples", "before-slop.tsx");
const AFTER = path.join(ROOT, "examples", "after-clean.tsx");

function runDetector(targetPath) {
  const start = performance.now();
  const proc = spawnSync(process.execPath, [DETECTOR, targetPath, "--json"], {
    encoding: "utf8",
  });
  const elapsedMs = performance.now() - start;
  const parsed = JSON.parse(proc.stdout);
  const findings = Array.isArray(parsed.findings) ? parsed.findings : [];
  const counts = { critical: 0, noticeable: 0, minor: 0 };
  for (const f of findings) {
    const sev = (f.severity || "minor").toLowerCase();
    if (sev in counts) counts[sev] += 1;
    else counts.minor += 1;
  }
  // Deterministic 0-100 score: start at 100, deduct 15 per critical, 8 per noticeable, 3 per minor.
  const score = Math.max(0, 100 - counts.critical * 15 - counts.noticeable * 8 - counts.minor * 3);
  return {
    file: path.basename(targetPath),
    elapsedMs: Number(elapsedMs.toFixed(1)),
    total: findings.length,
    counts,
    score,
    rules: [...new Set(findings.map((f) => f.rule))],
  };
}

function getRuleCount() {
  const proc = spawnSync(process.execPath, [DETECTOR, "--list-rules"], { encoding: "utf8" });
  const lines = (proc.stdout || "").split(/\r?\n/).filter((l) => /^\s*[a-z0-9-]+\s+\[/.test(l));
  return lines.length || 49;
}

const ruleCount = getRuleCount();
const beforeRes = runDetector(BEFORE);
const afterRes = runDetector(AFTER);

const asJson = process.argv.includes("--json");
if (asJson) {
  console.log(JSON.stringify({ ruleCount, before: beforeRes, after: afterRes }, null, 2));
} else {
  console.log(`deemon-skills benchmark (${ruleCount} active rules)\n`);
  console.log("| Fixture | Total Findings | Critical | Noticeable | Minor | Score (/100) | Scan Time |");
  console.log("| :--- | :---: | :---: | :---: | :---: | :---: | :---: |");
  for (const r of [beforeRes, afterRes]) {
    console.log(
      `| \`${r.file}\` | ${r.total} | ${r.counts.critical} | ${r.counts.noticeable} | ${r.counts.minor} | **${r.score}** | ${r.elapsedMs} ms |`
    );
  }
  console.log("\nRules triggered on before-slop.tsx:");
  console.log(beforeRes.rules.join(", ") || "None");
  console.log("\nRules triggered on after-clean.tsx:");
  console.log(afterRes.rules.join(", ") || "None");
}
