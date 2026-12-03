/* 1in8b Expanded Edition — World Stat Modes (Normal / Shuffle 210 / Dynamic Rust WASM) */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  const K_WORLD_MODE = "one8b.ext.worldMode";
  const K_WORLD_SEED = "one8b.ext.worldSeed";
  const K_CONFLICT_ON = "one8b.ext.conflictEnabled";

  const STRIDE = 16;
  const META_STRIDE = 4;
  const MACRO_STRIDE = 4;

  const F_PPP = 0, F_LE = 1, F_GAP = 2, F_U5 = 3, F_IM = 4, F_TFR = 5;
  const F_URB = 6, F_AGR = 7, F_TER = 8, F_EYS = 9, F_NET = 10, F_GI = 11;
  const F_HOM = 12, F_POP = 13, F_B = 14, F_INSTAB = 15;

  const M_REGION = 0, M_FLAGS = 1, M_CONFLICT_YRS = 2;

  const MC_INFLATION = 0, MC_HOUSING_IDX = 1, MC_JOB_CYCLE = 2, MC_SHOCK_CODE = 3;
  const SHOCK_NONE = 0, SHOCK_BOOM = 1, SHOCK_HOUSING_FEVER = 2, SHOCK_HOUSING_BUST = 3;
  const SHOCK_INFLATION = 4, SHOCK_LAYOFF = 5, SHOCK_WINDFALL = 6;

  const FLAG_DELTA = 1 << 0;
  const FLAG_ATOLL = 1 << 1;
  const FLAG_MICRO = 1 << 2;
  const FLAG_FRAGILE = 1 << 3;

  const REGION_IDX = { hi: 0, eca: 1, eap: 2, lac: 3, mena: 4, sa: 5, ssa: 6 };
  const DELTA_SET = new Set(["VNM", "BGD", "EGY", "NLD", "MMR", "KHM", "IND", "PAK", "IDN", "NGA"]);
  const ATOLL_SET = new Set([
    "TUV", "KIR", "MHL", "MDV", "NRU", "FSM", "PLW", "FJI", "WSM", "TON",
    "VUT", "SLB", "BHS", "ATG", "SYC", "PYF", "NCL", "GUM", "BMU", "GRD",
    "DMA", "KNA", "LCA", "VCT", "BRB", "CPV", "STP", "COM", "MUS"
  ]);
  const MICRO_SET = new Set(["MCO", "AND", "LIE", "SMR", "VAT", "LUX", "SGP", "BRN", "MLT"]);
  const FRAGILE_SET = new Set([
    "MMR", "SDN", "SSD", "SOM", "COD", "CAF", "MLI", "BFA", "NER", "ETH",
    "YEM", "SYR", "LBN", "IRQ", "AFG", "PAK", "UKR", "HTI", "COL", "NGA",
    "MOZ", "CMR", "TCD", "LBY"
  ]);

  EXT.wasmStatus = { ready: false, engine: "js-fallback", lastMs: 0, bytes: 0 };
  EXT.BASE_COUNTRIES = null;
  EXT.BASE_ERA_SCALE = {};
  EXT.worldSummary = null;

  function lsGetStr(key, def) {
    try {
      const v = localStorage.getItem(key);
      return v != null && v !== "" ? v : def;
    } catch (_) {
      return def;
    }
  }

  function lsSetStr(key, val) {
    try {
      localStorage.setItem(key, String(val));
    } catch (_) {}
  }

  function clampNum(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function hashSeedPair(str) {
    const s = String(str || "WORLD-2026");
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < s.length; i++) {
      const ch = s.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ (ch + i * 17), 0x85ebca6b) >>> 0;
    }
    return [h1 >>> 0, (h2 || 1) >>> 0];
  }

  function nowMs() {
    return typeof performance !== "undefined" && typeof performance.now === "function"
      ? performance.now()
      : Date.now();
  }

  // === Preferences ===
  EXT.getWorldMode = function () {
    const m = lsGetStr(K_WORLD_MODE, "normal");
    return m === "shuffle" || m === "dynamic" ? m : "normal";
  };

  EXT.setWorldMode = function (mode) {
    const valid = mode === "shuffle" || mode === "dynamic" ? mode : "normal";
    lsSetStr(K_WORLD_MODE, valid);
    EXT.applyWorldMode(valid);
    return valid;
  };

  EXT.getWorldSeed = function () {
    let s = lsGetStr(K_WORLD_SEED, "");
    if (!s) {
      s = "WORLD-2026";
      lsSetStr(K_WORLD_SEED, s);
    }
    return s;
  };

  EXT.setWorldSeed = function (seed) {
    const clean = String(seed || "").trim() || "WORLD-2026";
    lsSetStr(K_WORLD_SEED, clean);
    if (EXT.getWorldMode() !== "normal") {
      EXT.applyWorldMode(EXT.getWorldMode(), clean);
    }
    return clean;
  };

  EXT.rerollWorldSeed = function () {
    const next = "W-" + Math.floor(100000 + Math.random() * 899999).toString(36).toUpperCase();
    return EXT.setWorldSeed(next);
  };

  EXT.isConflictEnabled = function () {
    return lsGetStr(K_CONFLICT_ON, "1") !== "0";
  };

  EXT.setConflictEnabled = function (on) {
    lsSetStr(K_CONFLICT_ON, on ? "1" : "0");
    return !!on;
  };

  // === Deterministic JS Fallback Engine (mirrors rust/world-sim invariants) ===
  function makeJsRng(lo, hi) {
    let s1 = (lo >>> 0) || 0x12345678;
    let s2 = (hi >>> 0) || 0x9abcdef0;
    let s3 = (s1 ^ 0x9e3779b9) >>> 0;
    let s4 = (s2 ^ 0x85ebca6b) >>> 0;
    const nextU32 = () => {
      const t = (s1 ^ (s1 << 11)) >>> 0;
      s1 = s2; s2 = s3; s3 = s4;
      s4 = (s4 ^ (s4 >>> 19) ^ (t ^ (t >>> 8))) >>> 0;
      return s4;
    };
    const nextF = () => nextU32() / 4294967296.0;
    const range = (a, b) => a + nextF() * (b - a);
    const norm = () => (nextF() + nextF() + nextF() + nextF() + nextF() + nextF() - 3.0) * 1.4142135623730951;
    return { nextU32, nextF, range, norm };
  }

  function baselineInstability(ppp, gi, hom, u5, flags) {
    const p = Math.max(250, ppp || 250);
    const g = clampNum(gi || 0.35, 0.18, 0.75);
    const h = clampNum(hom || 0, 0, 80);
    const u = clampNum(u5 || 5, 1, 220);
    const fBoost = (flags & FLAG_FRAGILE) ? 0.24 : 0;
    const t1 = clampNum((14000 - p) / 14000, 0, 1) * 0.26;
    const t2 = clampNum((g - 0.28) / 0.35, 0, 1) * 0.16;
    const t3 = clampNum(h / 28, 0, 1) * 0.18;
    const t4 = clampNum((u - 12) / 80, 0, 1) * 0.10;
    return clampNum(0.03 + t1 + t2 + t3 + t4 + fBoost, 0.02, 0.92);
  }

  function invNormJs(p) {
    const x = clampNum(p, 1e-6, 1 - 1e-6);
    if (typeof invNorm === "function") return invNorm(x);
    const t = Math.sqrt(-2 * Math.log(x < 0.5 ? x : 1 - x));
    const c0 = 2.515517, c1 = 0.802853, c2 = 0.010328;
    const d1 = 1.432788, d2 = 0.189269, d3 = 0.001308;
    const z = t - (c0 + c1 * t + c2 * t * t) / (1 + d1 * t + d2 * t * t + d3 * t * t * t);
    return x < 0.5 ? -z : z;
  }

  const jsState = {
    count: 0,
    base: [],
    work: [],
    meta: [],
    macroState: [],
    cdf: [],
    popCdf: [],
    rng: makeJsRng(1, 2),
    out: new Float64Array(32),
    migOut: new Float64Array(24)
  };

  function jsRebuildCdfs() {
    const n = jsState.count;
    let sumB = 0, sumP = 0;
    for (let i = 0; i < n; i++) {
      const o = i * STRIDE;
      sumB += Math.max(0, jsState.work[o + F_B]);
      sumP += Math.max(0, jsState.work[o + F_POP]);
      jsState.cdf[i] = sumB;
      jsState.popCdf[i] = sumP;
    }
    for (let i = 0; i < n; i++) {
      jsState.cdf[i] = sumB > 0 ? jsState.cdf[i] / sumB : (i + 1) / n;
      jsState.popCdf[i] = sumP > 0 ? jsState.popCdf[i] / sumP : (i + 1) / n;
    }
    if (n > 0) {
      jsState.cdf[n - 1] = 1.0;
      jsState.popCdf[n - 1] = 1.0;
    }
  }

  function jsUpdateSummary(activeConflicts) {
    const n = jsState.count;
    if (!n) return;
    let sumPpp = 0, sumPop = 0, booming = 0, bestIdx = 0, bestRatio = -1, hiIdx = 0, hiInstab = -1;
    for (let i = 0; i < n; i++) {
      const o = i * STRIDE;
      const ppp = jsState.work[o + F_PPP];
      const basePpp = Math.max(250, jsState.base[o + F_PPP]);
      const r = ppp / basePpp;
      sumPpp += ppp;
      sumPop += jsState.work[o + F_POP];
      if (r >= 1.18) booming++;
      if (r > bestRatio) { bestRatio = r; bestIdx = i; }
      if (jsState.work[o + F_INSTAB] > hiInstab) { hiInstab = jsState.work[o + F_INSTAB]; hiIdx = i; }
    }
    jsState.out[16] = sumPpp / n;
    jsState.out[17] = sumPop;
    jsState.out[18] = booming;
    jsState.out[19] = activeConflicts;
    jsState.out[20] = bestIdx;
    jsState.out[21] = bestRatio;
    jsState.out[22] = hiIdx;
    jsState.out[23] = hiInstab;
  }

  function jsUpdateMacroSummary() {
    const n = jsState.count;
    if (!n) return;
    let sumInf = 0, sumHs = 0, hBoom = 0, infCrisis = 0, layoff = 0, topIdx = 0, bestCyc = -9;
    for (let i = 0; i < n; i++) {
      const m = i * MACRO_STRIDE;
      const inf = jsState.macroState[m + MC_INFLATION] || 0.03;
      const hs = jsState.macroState[m + MC_HOUSING_IDX] || 1.0;
      const jc = jsState.macroState[m + MC_JOB_CYCLE] || 0;
      const sc = jsState.macroState[m + MC_SHOCK_CODE] || 0;
      sumInf += inf;
      sumHs += hs;
      if (sc === SHOCK_HOUSING_FEVER || hs >= 1.55) hBoom++;
      if (sc === SHOCK_INFLATION || inf >= 0.14) infCrisis++;
      if (sc === SHOCK_LAYOFF || jc <= -0.45) layoff++;
      if (jc > bestCyc) { bestCyc = jc; topIdx = i; }
    }
    jsState.out[24] = sumInf / n;
    jsState.out[25] = sumHs / n;
    jsState.out[26] = hBoom;
    jsState.out[27] = infCrisis;
    jsState.out[28] = layoff;
    jsState.out[29] = topIdx;
  }

  function jsResetMacroBaseline() {
    const n = jsState.count;
    for (let i = 0; i < n; i++) {
      const m = i * MACRO_STRIDE;
      jsState.macroState[m + MC_INFLATION] = 0.03;
      jsState.macroState[m + MC_HOUSING_IDX] = 1.0;
      jsState.macroState[m + MC_JOB_CYCLE] = 0.0;
      jsState.macroState[m + MC_SHOCK_CODE] = SHOCK_NONE;
    }
    jsUpdateMacroSummary();
  }

  function jsStepMacroInternal(calYear) {
    const n = jsState.count;
    if (!n) return 0;
    const rng = jsState.rng;
    const gCycle = Math.sin(calYear * 0.52) * 0.18 + rng.norm() * 0.08;
    const regPulse = Array.from({ length: 8 }, () => rng.norm() * 0.14);
    let shockCount = 0;

    for (let i = 0; i < n; i++) {
      const o = i * STRIDE, mo = i * META_STRIDE, m = i * MACRO_STRIDE;
      const reg = jsState.meta[mo + M_REGION] & 7;
      const cYrs = jsState.meta[mo + M_CONFLICT_YRS] || 0;
      const ppp = Math.max(300, jsState.work[o + F_PPP] || 300);
      const urb = clampNum(jsState.work[o + F_URB] || 50, 5, 100);
      const instab = clampNum(jsState.work[o + F_INSTAB] || 0.1, 0, 1);

      let inf = jsState.macroState[m + MC_INFLATION] || 0.03;
      let hs = jsState.macroState[m + MC_HOUSING_IDX] || 1.0;
      let jc = jsState.macroState[m + MC_JOB_CYCLE] || 0.0;

      const infTarget = 0.025 + instab * 0.075 + (cYrs > 0 ? 0.09 : 0);
      inf = clampNum(inf * 0.72 + infTarget * 0.28 + rng.norm() * 0.022 + (gCycle > 0.22 ? 0.01 : 0), 0.01, 0.38);
      jc = clampNum(jc * 0.62 + (gCycle + regPulse[reg]) * 0.55 - (inf - 0.04) * 0.9 - (cYrs > 0 ? 0.35 : 0) + rng.norm() * 0.16, -1.0, 1.0);
      const urbDrift = (urb / 100) * 0.016 + (ppp > 15000 && jc > 0.15 ? 0.024 : 0);
      const revert = hs > 1.75 ? -0.055 * (hs - 1.55) : (1.05 - hs) * 0.04;
      hs = clampNum(hs * (1 + urbDrift + revert + jc * 0.035 - Math.max(0, inf - 0.08) * 0.15 + rng.norm() * 0.045), 0.55, 3.20);

      let sc = SHOCK_NONE;
      if (inf >= 0.14) { sc = SHOCK_INFLATION; shockCount++; }
      else if (hs >= 1.52 && jc < -0.15) { sc = SHOCK_HOUSING_BUST; shockCount++; }
      else if ((hs >= 1.48 && jc >= 0.10) || (urb >= 65 && jc >= 0.38 && rng.nextF() < 0.35)) { sc = SHOCK_HOUSING_FEVER; shockCount++; }
      else if (jc <= -0.45) { sc = SHOCK_LAYOFF; shockCount++; }
      else if (jc >= 0.42 && inf < 0.08) { sc = SHOCK_BOOM; shockCount++; }
      else if (reg >= 3 && rng.nextF() < 0.04) { sc = SHOCK_WINDFALL; }

      jsState.macroState[m + MC_INFLATION] = inf;
      jsState.macroState[m + MC_HOUSING_IDX] = hs;
      jsState.macroState[m + MC_JOB_CYCLE] = jc;
      jsState.macroState[m + MC_SHOCK_CODE] = sc;
    }
    jsUpdateMacroSummary();
    return shockCount;
  }

  function jsRankMigration(fromIdx, skillTier, wealthUsd, pathway) {
    const n = jsState.count;
    if (n < 2) return 0;
    const src = Math.min(n - 1, Math.max(0, fromIdx | 0));
    const srcPpp = Math.max(350, jsState.work[src * STRIDE + F_PPP]);
    const srcReg = jsState.meta[src * META_STRIDE + M_REGION] & 7;
    const skillF = Math.min(4, Math.max(0, skillTier | 0)) / 4;
    const cands = [];

    for (let i = 0; i < n; i++) {
      if (i === src) continue;
      const o = i * STRIDE, mo = i * META_STRIDE, m = i * MACRO_STRIDE;
      const cYrs = jsState.meta[mo + M_CONFLICT_YRS] || 0;
      const instab = jsState.work[o + F_INSTAB] || 0;
      if (cYrs > 0 || instab >= 0.62) continue;
      const dstPpp = Math.max(350, jsState.work[o + F_PPP]);
      const dstTer = jsState.work[o + F_TER] || 25;
      const dstReg = jsState.meta[mo + M_REGION] & 7;
      const jc = jsState.macroState[m + MC_JOB_CYCLE] || 0;
      const wageGain = clampNum(dstPpp / srcPpp, 0.4, 8.5);
      const stability = clampNum(1 - instab, 0.1, 1);
      const regBonus = dstReg === srcReg ? 0.35 : 0;
      const eduMatch = 1 - Math.abs(dstTer / 100 - skillF) * 0.45;

      let costBase = 1000, baseProb = 0.5, scoreAdj = 0;
      if (pathway === 1) {
        costBase = clampNum(2800 + dstPpp * 0.19, 3200, 18000);
        baseProb = clampNum(0.34 + skillF * 0.36 + Math.min(1, wealthUsd / (costBase + 1)) * 0.18 - Math.abs(Math.min(0, jc)) * 0.08, 0.22, 0.92);
        scoreAdj = Math.max(-0.5, Math.log(wageGain)) * 1.15 + (dstTer / 100) * 0.9 + stability * 1.1 + jc * 0.35 + eduMatch * 0.5;
      } else if (pathway === 2) {
        costBase = clampNum(1200 + dstPpp * 0.095, 1100, 9500);
        baseProb = clampNum(0.26 + stability * 0.22 + (dstReg === srcReg ? 0.14 : 0) - Math.min(0.18, dstPpp / 120000), 0.18, 0.68);
        scoreAdj = Math.max(-0.3, Math.log(wageGain)) * 1.25 + regBonus * 1.3 + stability * 0.6;
      } else {
        costBase = clampNum(950 + dstPpp * 0.075, 900, 6800);
        baseProb = clampNum(0.46 + (jc + 1) * 0.15 + skillF * 0.16 + stability * 0.12, 0.28, 0.90);
        scoreAdj = Math.max(-0.4, Math.log(wageGain)) * 1.35 + stability * 0.95 + jc * 0.65 + regBonus * 0.7;
      }
      const compScore = scoreAdj * (0.65 + baseProb * 0.35);
      cands.push({ idx: i, score: compScore, cost: costBase, prob: baseProb });
    }
    cands.sort((a, b) => b.score - a.score);
    const outCount = Math.min(6, cands.length);
    jsState.migOut.fill(0);
    for (let k = 0; k < outCount; k++) {
      jsState.migOut[k * 4] = cands[k].idx;
      jsState.migOut[k * 4 + 1] = cands[k].score;
      jsState.migOut[k * 4 + 2] = cands[k].cost;
      jsState.migOut[k * 4 + 3] = cands[k].prob;
    }
    return outCount;
  }

  function jsApplyNormal() {
    const n = jsState.count;
    jsState.work = jsState.base.slice();
    for (let i = 0; i < n; i++) {
      const o = i * STRIDE, mo = i * META_STRIDE;
      jsState.meta[mo + M_CONFLICT_YRS] = 0;
      jsState.work[o + F_INSTAB] = baselineInstability(
        jsState.work[o + F_PPP], jsState.work[o + F_GI], jsState.work[o + F_HOM],
        jsState.work[o + F_U5], jsState.meta[mo + M_FLAGS]
      );
    }
    jsRebuildCdfs();
    jsUpdateSummary(0);
    jsResetMacroBaseline();
  }

  function jsApplyShuffle(lo, hi) {
    const n = jsState.count;
    if (!n) return;
    jsState.rng = makeJsRng(lo, hi);
    const rng = jsState.rng;
    const profIdx = Array.from({ length: n }, (_, i) => i);
    const popIdx = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = rng.nextU32() % (i + 1);
      [profIdx[i], profIdx[j]] = [profIdx[j], profIdx[i]];
      const k = rng.nextU32() % (i + 1);
      [popIdx[i], popIdx[k]] = [popIdx[k], popIdx[i]];
    }
    let active = 0;
    for (let i = 0; i < n; i++) {
      const pSrc = profIdx[i] * STRIDE;
      const popSrc = popIdx[i] * STRIDE;
      const dst = i * STRIDE;
      const mo = i * META_STRIDE;

      const ppp = clampNum(jsState.base[pSrc + F_PPP] * rng.range(0.84, 1.18), 450, 220000);
      const le = clampNum(jsState.base[pSrc + F_LE] + rng.range(-1.8, 1.8), 44, 90);
      const gap = clampNum(jsState.base[pSrc + F_GAP] + rng.range(-0.8, 0.8), 1.8, 12);
      const u5 = clampNum(jsState.base[pSrc + F_U5] * rng.range(0.82, 1.22), 1.4, 180);
      const im = clampNum(u5 * rng.range(0.70, 0.82), 0.8, u5 * 0.94);
      const tfr = clampNum(jsState.base[pSrc + F_TFR] * rng.range(0.85, 1.16), 0.75, 7.2);
      const urb = clampNum(jsState.base[pSrc + F_URB] + rng.range(-6, 6), 6, 100);
      const agr = clampNum(jsState.base[pSrc + F_AGR] + rng.range(-4, 4), 0, 100 - urb * 0.65);
      const ter = clampNum(jsState.base[pSrc + F_TER] + rng.range(-5, 5), 1, 98);
      const eys = clampNum(jsState.base[pSrc + F_EYS] + rng.range(-1, 1), 4.5, 21.5);
      const net = clampNum(jsState.base[pSrc + F_NET] + rng.range(-6, 6), 4, 100);
      const gi = clampNum(jsState.base[pSrc + F_GI] + rng.range(-0.04, 0.04), 0.22, 0.66);
      const hom = clampNum(jsState.base[pSrc + F_HOM] * rng.range(0.75, 1.35), 0.1, 65);
      const pop = clampNum(jsState.base[popSrc + F_POP] * rng.range(0.75, 1.35), 1, 1800000);
      const b = Math.max(8, pop * 1000 * clampNum(tfr * 0.0076, 0.005, 0.048));

      jsState.work[dst + F_PPP] = ppp;
      jsState.work[dst + F_LE] = le;
      jsState.work[dst + F_GAP] = gap;
      jsState.work[dst + F_U5] = u5;
      jsState.work[dst + F_IM] = im;
      jsState.work[dst + F_TFR] = tfr;
      jsState.work[dst + F_URB] = urb;
      jsState.work[dst + F_AGR] = agr;
      jsState.work[dst + F_TER] = ter;
      jsState.work[dst + F_EYS] = eys;
      jsState.work[dst + F_NET] = net;
      jsState.work[dst + F_GI] = gi;
      jsState.work[dst + F_HOM] = hom;
      jsState.work[dst + F_POP] = pop;
      jsState.work[dst + F_B] = b;

      const instab = clampNum(baselineInstability(ppp, gi, hom, u5, 0) + rng.range(-0.08, 0.14), 0.02, 0.92);
      jsState.work[dst + F_INSTAB] = instab;
      if (instab >= 0.58) {
        jsState.meta[mo + M_CONFLICT_YRS] = 2;
        active++;
      } else {
        jsState.meta[mo + M_CONFLICT_YRS] = 0;
      }

      const m = i * MACRO_STRIDE;
      const inf = clampNum(0.02 + instab * 0.08 + rng.range(0, 0.04), 0.01, 0.38);
      const hs = clampNum(rng.range(0.85, 1.32), 0.55, 3.20);
      const jc = clampNum(rng.range(-0.45, 0.55), -1.0, 1.0);
      const sc = inf >= 0.14 ? SHOCK_INFLATION
        : hs >= 1.28 && jc >= 0.25 ? SHOCK_HOUSING_FEVER
          : jc <= -0.38 ? SHOCK_LAYOFF
            : jc >= 0.42 ? SHOCK_BOOM
              : SHOCK_NONE;
      jsState.macroState[m + MC_INFLATION] = inf;
      jsState.macroState[m + MC_HOUSING_IDX] = hs;
      jsState.macroState[m + MC_JOB_CYCLE] = jc;
      jsState.macroState[m + MC_SHOCK_CODE] = sc;
    }
    jsRebuildCdfs();
    jsUpdateSummary(active);
    jsUpdateMacroSummary();
  }

  function jsStepDynamic(calYear, steps) {
    const n = jsState.count;
    if (!n) return 0;
    const rng = jsState.rng;
    let active = 0;
    for (let st = 0; st < Math.max(1, steps); st++) {
      const yr = calYear + st;
      const macro = Math.sin(yr * 0.42) * 0.014 + rng.norm() * 0.009;
      const regS = Array.from({ length: 8 }, () => rng.norm() * 0.015);
      active = 0;
      for (let i = 0; i < n; i++) {
        const o = i * STRIDE, mo = i * META_STRIDE;
        const reg = jsState.meta[mo + M_REGION] & 7;
        const flags = jsState.meta[mo + M_FLAGS];
        let cYrs = jsState.meta[mo + M_CONFLICT_YRS];

        let ppp = jsState.work[o + F_PPP], le = jsState.work[o + F_LE];
        let u5 = jsState.work[o + F_U5], im = jsState.work[o + F_IM];
        let tfr = jsState.work[o + F_TFR], urb = jsState.work[o + F_URB];
        let agr = jsState.work[o + F_AGR], ter = jsState.work[o + F_TER];
        let eys = jsState.work[o + F_EYS], net = jsState.work[o + F_NET];
        let gi = jsState.work[o + F_GI], hom = jsState.work[o + F_HOM];
        let pop = jsState.work[o + F_POP], instab = jsState.work[o + F_INSTAB];

        const catchup = 0.022 * (1 - Math.min(1, ppp / 75000)) + 0.008;
        const giDrag = clampNum((gi - 0.34) * 0.04, -0.004, 0.015);
        let climDrag = 0;
        if (yr >= 2025) {
          const fwd = Math.min(1.2, (yr - 2025) / 75);
          if (flags & FLAG_ATOLL) climDrag += 0.009 * fwd;
          if (flags & FLAG_DELTA) climDrag += 0.005 * fwd;
        }
        let gRate = catchup + macro + regS[reg] + rng.norm() * 0.018 - giDrag - instab * 0.028 - climDrag;

        if (cYrs > 0) {
          cYrs--;
          gRate -= rng.range(0.035, 0.095);
          le = clampNum(le - rng.range(0.18, 0.65), 38, 92);
          u5 = clampNum(u5 * rng.range(1.01, 1.06), 1, 220);
          hom = clampNum(hom * 1.04 + 0.25, 0.1, 70);
          instab = clampNum(instab * 0.92 + 0.06, 0.55, 0.96);
          if (cYrs === 0) instab = clampNum(instab - 0.18, 0.15, 0.72);
          else active++;
        } else {
          const targ = baselineInstability(ppp, gi, hom, u5, flags & FLAG_FRAGILE);
          instab = clampNum(instab * 0.85 + targ * 0.15 + rng.norm() * 0.028 - Math.max(0, gRate) * 0.45 + climDrag * 1.4, 0.02, 0.95);
          const haz = instab >= 0.48 ? clampNum((instab - 0.45) * 0.14, 0, 0.075) : 0.0015;
          if (rng.nextF() < haz) {
            cYrs = 2 + (rng.nextU32() % 4);
            instab = clampNum(Math.max(0.68, instab) + 0.08, 0.68, 0.95);
            gRate -= 0.045;
            active++;
          }
        }

        ppp = clampNum(ppp * (1 + clampNum(gRate, -0.18, 0.14)), 350, 240000);
        if (cYrs === 0) {
          const lg = 0.08 + 0.14 * clampNum(gRate * 4, -0.3, 0.6) * (1 - clampNum((le - 60) / 32, 0, 0.92));
          le = clampNum(le + lg, 38, 93);
          const hi = 1 - clampNum(Math.max(0, gRate) * 0.35 + 0.008, 0, 0.04);
          u5 = clampNum(u5 * hi, 1.1, 220);
          im = clampNum(u5 * 0.74, 0.8, u5 * 0.92);
          hom = clampNum(hom * (1 - Math.max(0, gRate) * 0.12), 0.1, 68);
        }
        const dev = clampNum((ppp - 2000) / 45000, 0, 1);
        tfr = clampNum(tfr * 0.96 + (1.35 + (1 - dev) * 2.1) * 0.04 + rng.norm() * 0.012, 0.7, 7.2);
        urb = clampNum(urb + (92 - urb) * 0.008 + rng.range(-0.2, 0.25), 5, 100);
        agr = clampNum(agr * 0.992 - Math.max(0, gRate) * 2.5, 0, 100 - urb * 0.6);
        ter = clampNum(ter + (90 - ter) * 0.01 * (0.4 + dev), 1, 99);
        eys = clampNum(eys + (19 - eys) * 0.012 * (0.4 + dev), 4, 21.5);
        net = clampNum(net + (99 - net) * 0.035, 2, 100);
        gi = clampNum(gi + rng.norm() * 0.003, 0.21, 0.68);
        const natG = clampNum((tfr - 2.05) * 0.0065 + (le - 65) * 0.00025, -0.016, 0.032);
        const migB = cYrs > 0 ? -0.008 : ppp > 30000 ? 0.0025 : 0;
        pop = clampNum(pop * (1 + natG + migB), 1, 2000000);
        const b = Math.max(8, pop * 1000 * clampNum(tfr * 0.0076, 0.004, 0.05));

        jsState.work[o + F_PPP] = ppp; jsState.work[o + F_LE] = le;
        jsState.work[o + F_U5] = u5; jsState.work[o + F_IM] = im;
        jsState.work[o + F_TFR] = tfr; jsState.work[o + F_URB] = urb;
        jsState.work[o + F_AGR] = agr; jsState.work[o + F_TER] = ter;
        jsState.work[o + F_EYS] = eys; jsState.work[o + F_NET] = net;
        jsState.work[o + F_GI] = gi; jsState.work[o + F_HOM] = hom;
        jsState.work[o + F_POP] = pop; jsState.work[o + F_B] = b;
        jsState.work[o + F_INSTAB] = instab;
        jsState.meta[mo + M_CONFLICT_YRS] = cYrs;
      }
      jsStepMacroInternal(yr);
    }
    jsRebuildCdfs();
    jsUpdateSummary(active);
    return active;
  }

  function jsPickCountry(u, byPop) {
    const arr = byPop ? jsState.popCdf : jsState.cdf;
    const x = clampNum(u, 0, 0.999999999);
    let lo = 0, hi = jsState.count - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  function jsDemographicsAndOdds(idx, age, isFemale) {
    const o = idx * STRIDE, mo = idx * META_STRIDE;
    const leTot = clampNum(jsState.work[o + F_LE], 38, 93);
    const gap = clampNum(jsState.work[o + F_GAP], 1.5, 13);
    const u5 = clampNum(jsState.work[o + F_U5], 1, 220);
    const ppp = Math.max(300, jsState.work[o + F_PPP]);
    const gi = clampNum(jsState.work[o + F_GI], 0.2, 0.7);
    const instab = clampNum(jsState.work[o + F_INSTAB], 0, 1);
    const cYrs = jsState.meta[mo + M_CONFLICT_YRS];

    const sexLe = isFemale ? leTot + gap * 0.49 : Math.max(35, leTot - gap * 0.51);
    const qU5 = clampNum((u5 / 1000) / 5, 0.0002, 0.06);
    const gompA = 0.00018 * Math.exp(-(sexLe - 75) * 0.065);
    const makeham = clampNum(0.00045 + Math.max(0, 80 - sexLe) * 0.00009, 0.00025, 0.006);

    const surv = new Float64Array(106);
    surv[0] = 1;
    for (let a = 0; a < 105; a++) {
      const q = a < 5
        ? clampNum(qU5 * (a === 0 ? 1.8 : 0.8), 0.00015, 0.14)
        : clampNum(1 - Math.exp(-(makeham + gompA * Math.exp(0.088 * a))), 0.00015, 0.85);
      surv[a + 1] = surv[a] * (1 - q);
    }
    const ca = Math.min(104, Math.max(0, age | 0));
    const sCur = Math.max(1e-9, surv[ca]);
    let rem = 0;
    for (let a = ca; a < 105; a++) rem += surv[a + 1] / sCur;

    const sigma = clampNum(1.41421356 * invNormJs((1 + gi) * 0.5), 0.35, 1.65);
    const mu = Math.log(ppp * 0.68) - 0.5 * sigma * sigma;

    jsState.out[0] = sexLe;
    jsState.out[1] = clampNum(surv[Math.min(105, ca + 10)] / sCur, 0, 1);
    jsState.out[2] = ca >= 80 ? 1 : clampNum(surv[80] / sCur, 0, 1);
    jsState.out[3] = ca + rem;
    jsState.out[4] = Math.exp(mu + sigma * invNormJs(0.10));
    jsState.out[5] = Math.exp(mu);
    jsState.out[6] = Math.exp(mu + sigma * invNormJs(0.90));
    jsState.out[7] = cYrs > 0 ? 0.85 : instab >= 0.48 ? clampNum((instab - 0.45) * 0.14, 0, 0.075) : 0.0015;
    jsState.out[8] = instab;
    jsState.out[9] = (cYrs > 0 || instab >= 0.65) ? 1 : 0;
  }

  // === WASM Bridge ===
  let wasmEx = null;

  function wireWasmInstance(instance, byteLen) {
    if (!instance || !instance.exports || !instance.exports.memory) return false;
    wasmEx = instance.exports;
    EXT.wasmStatus = {
      ready: true,
      engine: "rust-wasm",
      lastMs: EXT.wasmStatus.lastMs || 0,
      bytes: byteLen || 0
    };
    uploadBaseToWasm();
    // Immediately re-apply current mode on Rust WASM if already initialized
    if (EXT.BASE_COUNTRIES && EXT.getWorldMode() !== "normal") {
      EXT.applyWorldMode(EXT.getWorldMode());
    } else if (EXT.BASE_COUNTRIES) {
      wasmEx.ws_apply_normal();
      syncWorkFromActiveEngine();
    }
    return true;
  }

  EXT.loadWasmFromBytes = function (bytes) {
    if (typeof WebAssembly === "undefined" || !bytes) return false;
    try {
      const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
      const mod = new WebAssembly.Module(u8);
      const inst = new WebAssembly.Instance(mod, {});
      return wireWasmInstance(inst, u8.byteLength);
    } catch (e) {
      console.warn("[1in8b-ext] sync wasm load failed:", e);
      return false;
    }
  };

  function uploadBaseToWasm() {
    if (!wasmEx || !EXT.BASE_COUNTRIES || !EXT.BASE_COUNTRIES.length) return;
    const list = EXT.BASE_COUNTRIES;
    const n = Math.min(256, list.length);
    const buf = wasmEx.memory.buffer;
    const basePtr = wasmEx.ws_base_ptr();
    const metaPtr = wasmEx.ws_meta_ptr();
    const baseF64 = new Float64Array(buf, basePtr, n * STRIDE);
    const metaU32 = new Uint32Array(buf, metaPtr, n * META_STRIDE);

    for (let i = 0; i < n; i++) {
      const c = list[i];
      const o = i * STRIDE;
      baseF64[o + F_PPP] = Number(c.ppp) || 5000;
      baseF64[o + F_LE] = Number(c.le) || 70;
      baseF64[o + F_GAP] = Number(c.gap) || 4;
      baseF64[o + F_U5] = Number(c.u5) || 15;
      baseF64[o + F_IM] = Number(c.im) || 11;
      baseF64[o + F_TFR] = Number(c.tfr) || 2.1;
      baseF64[o + F_URB] = Number(c.urb) || 55;
      baseF64[o + F_AGR] = Number(c.agr) || 20;
      baseF64[o + F_TER] = Number(c.ter) || 35;
      baseF64[o + F_EYS] = Number(c.eys) || 13;
      baseF64[o + F_NET] = Number(c.net) || 60;
      baseF64[o + F_GI] = Number(c.gi) || 0.35;
      baseF64[o + F_HOM] = Number(c.hom) || 3;
      baseF64[o + F_POP] = Number(c.pop) || 100;
      baseF64[o + F_B] = Number(c.b) || 1000;
      baseF64[o + F_INSTAB] = 0;

      const mo = i * META_STRIDE;
      metaU32[mo + M_REGION] = REGION_IDX[c.p] != null ? REGION_IDX[c.p] : 0;
      let flags = 0;
      if (DELTA_SET.has(c.id)) flags |= FLAG_DELTA;
      if (ATOLL_SET.has(c.id)) flags |= FLAG_ATOLL;
      if (MICRO_SET.has(c.id)) flags |= FLAG_MICRO;
      if (FRAGILE_SET.has(c.id) || (c.war && c.war > 0)) flags |= FLAG_FRAGILE;
      metaU32[mo + M_FLAGS] = flags;
      metaU32[mo + M_CONFLICT_YRS] = 0;
      metaU32[mo + 3] = 0;
    }
    const [lo, hi] = hashSeedPair(EXT.getWorldSeed());
    wasmEx.ws_init(n, lo, hi);
  }

  function clearEraCache(targetYr) {
    try {
      if (typeof ERA_CC === "object" && ERA_CC) {
        if (targetYr == null) {
          for (const k of Object.keys(ERA_CC)) delete ERA_CC[k];
        } else {
          const suffix = String(targetYr);
          for (const k of Object.keys(ERA_CC)) {
            if (k.endsWith(suffix)) delete ERA_CC[k];
          }
        }
      }
    } catch (_) {}
  }

  EXT.captureEraBaseScale = function () {
    if (typeof ERA === "undefined" || !ERA || !ERA.C || !EXT.BASE_COUNTRIES) return;
    for (const baseC of EXT.BASE_COUNTRIES) {
      const ec = ERA.C[baseC.id];
      if (ec && !EXT.BASE_ERA_SCALE[baseC.id]) {
        EXT.BASE_ERA_SCALE[baseC.id] = {
          origB: Math.max(1, baseC.b || 1),
          origPop: Math.max(1, baseC.pop || 1),
          bArr: Array.isArray(ec.b) ? ec.b.slice() : null,
          pArr: Array.isArray(ec.p) ? ec.p.slice() : null
        };
      }
    }
  };

  EXT.syncEraWorldScale = function () {
    EXT.captureEraBaseScale();
    if (typeof ERA === "undefined" || !ERA || !ERA.C || typeof COUNTRIES === "undefined") return;
    for (const c of COUNTRIES) {
      const ec = ERA.C[c.id];
      const bs = EXT.BASE_ERA_SCALE[c.id];
      if (!ec || !bs) continue;
      const bRatio = Math.max(0.05, (c.b || bs.origB) / bs.origB);
      const pRatio = Math.max(0.05, (c.pop || bs.origPop) / bs.origPop);
      if (bs.bArr && Array.isArray(ec.b)) {
        for (let k = 0; k < bs.bArr.length; k++) {
          ec.b[k] = Math.max(0.01, Math.round(bs.bArr[k] * bRatio * 1000) / 1000);
        }
      }
      if (bs.pArr && Array.isArray(ec.p)) {
        for (let k = 0; k < bs.pArr.length; k++) {
          ec.p[k] = Math.max(1, Math.round(bs.pArr[k] * pRatio));
        }
      }
    }
    clearEraCache();
  };

  function getActiveViews() {
    if (wasmEx && EXT.wasmStatus.ready) {
      const n = EXT.BASE_COUNTRIES.length;
      const buf = wasmEx.memory.buffer;
      return {
        isWasm: true,
        n,
        work: new Float64Array(buf, wasmEx.ws_work_ptr(), n * STRIDE),
        meta: new Uint32Array(buf, wasmEx.ws_meta_ptr(), n * META_STRIDE),
        macro: typeof wasmEx.ws_macro_ptr === "function" ? new Float64Array(buf, wasmEx.ws_macro_ptr(), n * MACRO_STRIDE) : jsState.macroState,
        mig: typeof wasmEx.ws_mig_ptr === "function" ? new Float64Array(buf, wasmEx.ws_mig_ptr(), 24) : jsState.migOut,
        out: new Float64Array(buf, wasmEx.ws_out_ptr(), 32)
      };
    }
    return {
      isWasm: false,
      n: jsState.count,
      work: jsState.work,
      meta: jsState.meta,
      macro: jsState.macroState,
      mig: jsState.migOut,
      out: jsState.out
    };
  }

  function syncMacroFromActiveViews() {
    if (typeof COUNTRIES === "undefined" || !EXT.BASE_COUNTRIES) return;
    const { n, macro, out } = getActiveViews();
    const round2 = (v) => Math.round(v * 100) / 100;
    const round3 = (v) => Math.round(v * 1000) / 1000;

    for (let i = 0; i < n && i < COUNTRIES.length; i++) {
      const c = COUNTRIES[i];
      const m = i * MACRO_STRIDE;
      c._extInflation = round3(macro[m + MC_INFLATION] != null ? macro[m + MC_INFLATION] : 0.03);
      c._extHousingIdx = round2(macro[m + MC_HOUSING_IDX] != null ? macro[m + MC_HOUSING_IDX] : 1.0);
      c._extJobCycle = round2(macro[m + MC_JOB_CYCLE] != null ? macro[m + MC_JOB_CYCLE] : 0.0);
      c._extShockCode = Math.round(macro[m + MC_SHOCK_CODE] || 0);
      if (typeof CBY !== "undefined" && CBY[c.id]) {
        CBY[c.id] = c;
      }
    }

    const boomIdx = Math.max(0, Math.min(COUNTRIES.length - 1, Math.round(out[29] || 0)));
    if (EXT.worldSummary) {
      EXT.worldSummary.avgInflationPct = Math.round((out[24] || 0.03) * 1000) / 10;
      EXT.worldSummary.avgHousingIdx = round2(out[25] || 1.0);
      EXT.worldSummary.housingBoomCount = Math.round(out[26] || 0);
      EXT.worldSummary.inflationCrisisCount = Math.round(out[27] || 0);
      EXT.worldSummary.layoffWaveCount = Math.round(out[28] || 0);
      EXT.worldSummary.topMacroBoomIso = (COUNTRIES[boomIdx] && COUNTRIES[boomIdx].id) || "";
    }
  }

  function syncWorkFromActiveEngine() {
    if (typeof COUNTRIES === "undefined" || !EXT.BASE_COUNTRIES) return;
    const { n, work, meta, out } = getActiveViews();
    const round1 = (v) => Math.round(v * 10) / 10;
    const round2 = (v) => Math.round(v * 100) / 100;

    for (let i = 0; i < n && i < COUNTRIES.length; i++) {
      const c = COUNTRIES[i];
      const baseC = EXT.BASE_COUNTRIES[i];
      const o = i * STRIDE;
      const mo = i * META_STRIDE;

      c.ppp = Math.round(work[o + F_PPP]);
      c.le = round1(work[o + F_LE]);
      c.gap = round1(work[o + F_GAP]);
      c.u5 = round1(work[o + F_U5]);
      c.im = round1(work[o + F_IM]);
      c.tfr = round2(work[o + F_TFR]);
      c.urb = Math.round(work[o + F_URB]);
      c.agr = Math.round(work[o + F_AGR]);
      c.ter = Math.round(work[o + F_TER]);
      c.eys = round1(work[o + F_EYS]);
      c.net = Math.round(work[o + F_NET]);
      c.gi = round2(work[o + F_GI]);
      c.hom = round1(work[o + F_HOM]);
      c.pop = Math.round(work[o + F_POP]);
      c.b = Math.round(work[o + F_B]);

      const instab = round2(work[o + F_INSTAB]);
      const cYrs = meta[mo + M_CONFLICT_YRS] || 0;
      c._extInstability = instab;
      c._extConflictActive = cYrs > 0 || instab >= 0.65;
      c._extDeltaPppPct = Math.round(((c.ppp - Math.max(1, baseC.ppp)) / Math.max(1, baseC.ppp)) * 100);
      if (typeof CBY !== "undefined" && CBY[c.id]) {
        CBY[c.id] = c;
      }
    }

    const bestIdx = Math.max(0, Math.min(COUNTRIES.length - 1, Math.round(out[20] || 0)));
    const hiIdx = Math.max(0, Math.min(COUNTRIES.length - 1, Math.round(out[22] || 0)));
    EXT.worldSummary = {
      avgPpp: Math.round(out[16] || 0),
      worldPopM: Math.round((out[17] || 0) / 1000),
      boomingCount: Math.round(out[18] || 0),
      conflictCount: Math.round(out[19] || 0),
      topGrowthIso: (COUNTRIES[bestIdx] && COUNTRIES[bestIdx].id) || "",
      topGrowthPct: Math.round(((out[21] || 1) - 1) * 100),
      hotspotIso: (COUNTRIES[hiIdx] && COUNTRIES[hiIdx].id) || "",
      hotspotInstab: Math.round((out[23] || 0) * 100)
    };

    syncMacroFromActiveViews();
    EXT.syncEraWorldScale();
    clearEraCache();
  }

  function applyMacroPlayerEffects(yr) {
    if (typeof S === "undefined" || !S || S.deathAt || S.replay || S.isComp || S.age < 18) return;
    const c = typeof CBY !== "undefined" ? CBY[S.cur] : null;
    if (!c) return;
    const sc = c._extShockCode || 0;
    const inf = c._extInflation || 0.03;
    const cooldownOk = !S._extMacroLogYr || yr - S._extMacroLogYr >= 5;

    if (sc === SHOCK_HOUSING_FEVER && S.house > 0) {
      const bump = Math.round(S.house * 0.085);
      S.house += bump;
      if (cooldownOk && typeof log === "function") {
        S._extMacroLogYr = yr;
        log(EXT.t("Cơn sốt bất động sản đẩy giá trị ngôi nhà của bạn tăng thêm đáng kể trên thị trường.", "A local housing boom lifted the estimated value of your home."), "ev");
      }
    } else if (sc === SHOCK_HOUSING_BUST && S.house > 1000) {
      const drop = Math.round(S.house * 0.075);
      S.house = Math.max(500, S.house - drop);
      if (cooldownOk && typeof log === "function") {
        S._extMacroLogYr = yr;
        log(EXT.t("Thị trường địa ốc hạ nhiệt mạnh làm giá trị tài sản nhà đất sụt giảm trên sổ sách.", "A property market correction trimmed your home's paper value."), "warn");
      }
    } else if ((sc === SHOCK_INFLATION || inf >= 0.14) && S.money > 2500) {
      const erode = Math.min(Math.round(S.money * 0.055), Math.round(S.money * 0.08));
      if (erode > 0 && typeof eff === "function") {
        eff({ money: -erode });
        if (cooldownOk && typeof log === "function") {
          S._extMacroLogYr = yr;
          log(EXT.fmt("Lạm phát cao (~{0}%/năm) làm sức mua khoản tiền mặt dự phòng bị hao hụt rõ rệt.", "High inflation (~{0}%/yr) visibly eroded the purchasing power of idle cash savings.", Math.round(inf * 100)), "warn");
        }
      }
    }
  }

  EXT.applyWorldMode = function (mode, customSeed) {
    if (!EXT.BASE_COUNTRIES) EXT.initWorldEngine();
    const m = mode || EXT.getWorldMode();
    const seed = customSeed || EXT.getWorldSeed();
    const [lo, hi] = hashSeedPair(seed);
    const t0 = nowMs();

    if (m === "normal") {
      if (wasmEx && EXT.wasmStatus.ready) wasmEx.ws_apply_normal();
      jsApplyNormal();
    } else if (m === "shuffle") {
      if (wasmEx && EXT.wasmStatus.ready) wasmEx.ws_apply_shuffle(lo, hi);
      jsApplyShuffle(lo, hi);
    } else if (m === "dynamic") {
      if (wasmEx && EXT.wasmStatus.ready) {
        wasmEx.ws_init(EXT.BASE_COUNTRIES.length, lo, hi);
        wasmEx.ws_step_dynamic(2026, 1);
      }
      jsState.rng = makeJsRng(lo, hi);
      jsApplyNormal();
      jsStepDynamic(2026, 1);
    }

    EXT.wasmStatus.lastMs = Math.max(0.01, Math.round((nowMs() - t0) * 100) / 100);
    syncWorkFromActiveEngine();
    return EXT.worldSummary;
  };

  EXT.stepMacroEconomy = function (calYr) {
    if (!EXT.BASE_COUNTRIES) return null;
    const yr = typeof calYr === "number" ? calYr : 2026;
    const t0 = nowMs();
    if (wasmEx && EXT.wasmStatus.ready && typeof wasmEx.ws_step_macro_only === "function") {
      wasmEx.ws_step_macro_only(yr);
    } else {
      jsStepMacroInternal(yr);
    }
    EXT.wasmStatus.lastMs = Math.max(0.01, Math.round((nowMs() - t0) * 100) / 100);
    syncMacroFromActiveViews();
    applyMacroPlayerEffects(yr);
    return EXT.worldSummary;
  };

  EXT.stepDynamicWorld = function (calYr) {
    if (!EXT.BASE_COUNTRIES || EXT.getWorldMode() !== "dynamic") return null;
    const yr = typeof calYr === "number" ? calYr : 2026;
    const t0 = nowMs();
    if (wasmEx && EXT.wasmStatus.ready) {
      wasmEx.ws_step_dynamic(yr, 1);
    } else {
      jsStepDynamic(yr, 1);
    }
    EXT.wasmStatus.lastMs = Math.max(0.01, Math.round((nowMs() - t0) * 100) / 100);
    syncWorkFromActiveEngine();
    applyMacroPlayerEffects(yr);
    clearEraCache(yr);
    return EXT.worldSummary;
  };

  EXT.getMigrationCorridors = function (pathway) {
    if (typeof COUNTRIES === "undefined" || !COUNTRIES.length) return [];
    const curIso = (typeof S !== "undefined" && S && S.cur) || "VNM";
    let srcIdx = COUNTRIES.findIndex((c) => c.id === curIso);
    if (srcIdx < 0) srcIdx = 0;
    const skillTier = typeof S !== "undefined" && S ? Math.min(4, Math.max(0, S.edu || 0)) : 1;
    const wealth = typeof S !== "undefined" && S ? Math.max(0, Number(S.money) || 0) : 2000;
    const pw = pathway === 1 || pathway === 2 ? pathway : 0;

    let count = 0;
    if (wasmEx && EXT.wasmStatus.ready && typeof wasmEx.ws_rank_migration === "function") {
      count = wasmEx.ws_rank_migration(srcIdx, skillTier, wealth, pw);
    } else {
      count = jsRankMigration(srcIdx, skillTier, wealth, pw);
    }
    const { mig } = getActiveViews();
    const srcPpp = Math.max(300, (COUNTRIES[srcIdx] && COUNTRIES[srcIdx].ppp) || 5000);
    const results = [];
    for (let k = 0; k < Math.min(6, count); k++) {
      const b = k * 4;
      const idx = Math.max(0, Math.min(COUNTRIES.length - 1, Math.round(mig[b] || 0)));
      const c = COUNTRIES[idx];
      if (!c) continue;
      const nm = (typeof COUNTRY_T !== "undefined" && COUNTRY_T[c.id]) || c.ko || c.id;
      results.push({
        iso: c.id,
        name: nm,
        ppp: Math.round(c.ppp),
        wageRatio: Math.round((c.ppp / srcPpp) * 10) / 10,
        score: Math.round((mig[b + 1] || 0) * 100) / 100,
        costUsd: Math.round(mig[b + 2] || 1500),
        probPct: Math.round((mig[b + 3] || 0.5) * 100),
        shockCode: c._extShockCode || 0,
        jobCycle: c._extJobCycle || 0
      });
    }
    return results;
  };

  EXT.getWorldChronicle = function (yr) {
    const s = EXT.worldSummary || {};
    const getName = (iso) => (typeof COUNTRY_T !== "undefined" && COUNTRY_T[iso]) || iso;
    const boomIso = s.topMacroBoomIso || s.topGrowthIso || "VNM";
    const hotIso = s.hotspotIso || "SSD";
    return EXT.fmt(
      "Bản tin Thế giới {0}: Lạm phát bình quân toàn cầu ở mức {1}% · {2} quốc gia đang sốt nhà đất · Thị trường việc làm sôi động nhất: {3} · Điểm nóng bất ổn cần lưu ý: {4}.",
      "World Bulletin {0}: Global inflation averages {1}% · {2} housing markets overheating · Tightest hiring boom: {3} · Fragility hotspot: {4}.",
      yr || (typeof calYr === "function" ? calYr() : 2026),
      s.avgInflationPct != null ? s.avgInflationPct : 3.2,
      s.housingBoomCount || 0,
      getName(boomIso),
      getName(hotIso)
    );
  };

  EXT.pickCountryByMode = function (u, byPop) {
    if (typeof COUNTRIES === "undefined" || !COUNTRIES.length) return null;
    const roll = typeof u === "number" ? u : Math.random();
    const popFlag = byPop ? 1 : 0;
    let idx = 0;
    if (wasmEx && EXT.wasmStatus.ready) {
      idx = wasmEx.ws_pick_country(roll, popFlag);
    } else {
      idx = jsPickCountry(roll, popFlag);
    }
    const c = COUNTRIES[Math.max(0, Math.min(COUNTRIES.length - 1, idx | 0))];
    return (c && typeof CBY !== "undefined" && CBY[c.id]) || c;
  };

  EXT.getRustDemographics = function (iso, age, isFemale) {
    if (typeof COUNTRIES === "undefined" || !COUNTRIES.length) return null;
    const idx = COUNTRIES.findIndex((c) => c.id === iso);
    if (idx < 0) return null;
    const t0 = nowMs();
    if (wasmEx && EXT.wasmStatus.ready) {
      wasmEx.ws_demographics_and_odds(idx, age | 0, isFemale ? 1 : 0);
    } else {
      jsDemographicsAndOdds(idx, age | 0, isFemale ? 1 : 0);
    }
    EXT.wasmStatus.lastMs = Math.max(0.01, Math.round((nowMs() - t0) * 100) / 100);
    const { out } = getActiveViews();
    return {
      engine: EXT.wasmStatus.engine,
      lastMs: EXT.wasmStatus.lastMs,
      sexLe: Math.round(out[0] * 10) / 10,
      surv10Yr: Math.round(out[1] * 1000) / 10,
      survTo80: Math.round(out[2] * 1000) / 10,
      expectedDeathAge: Math.round(out[3] * 10) / 10,
      p10: Math.round(out[4]),
      p50: Math.round(out[5]),
      p90: Math.round(out[6]),
      conflictProbPct: Math.round(out[7] * 1000) / 10,
      instabilityPct: Math.round(out[8] * 100),
      conflictActive: out[9] >= 0.5
    };
  };

  EXT.initWorldEngine = function () {
    if (typeof COUNTRIES === "undefined" || !COUNTRIES.length) return false;
    if (!EXT.BASE_COUNTRIES) {
      EXT.BASE_COUNTRIES = COUNTRIES.map((c) => Object.assign({}, c));
      // Seed JS engine arrays from baseline
      const n = EXT.BASE_COUNTRIES.length;
      jsState.count = n;
      jsState.base = new Array(n * STRIDE).fill(0);
      jsState.work = new Array(n * STRIDE).fill(0);
      jsState.meta = new Array(n * META_STRIDE).fill(0);
      jsState.macroState = new Array(n * MACRO_STRIDE).fill(0);
      jsState.cdf = new Array(n).fill(0);
      jsState.popCdf = new Array(n).fill(0);
      for (let i = 0; i < n; i++) {
        const c = EXT.BASE_COUNTRIES[i];
        const o = i * STRIDE;
        jsState.base[o + F_PPP] = Number(c.ppp) || 5000;
        jsState.base[o + F_LE] = Number(c.le) || 70;
        jsState.base[o + F_GAP] = Number(c.gap) || 4;
        jsState.base[o + F_U5] = Number(c.u5) || 15;
        jsState.base[o + F_IM] = Number(c.im) || 11;
        jsState.base[o + F_TFR] = Number(c.tfr) || 2.1;
        jsState.base[o + F_URB] = Number(c.urb) || 55;
        jsState.base[o + F_AGR] = Number(c.agr) || 20;
        jsState.base[o + F_TER] = Number(c.ter) || 35;
        jsState.base[o + F_EYS] = Number(c.eys) || 13;
        jsState.base[o + F_NET] = Number(c.net) || 60;
        jsState.base[o + F_GI] = Number(c.gi) || 0.35;
        jsState.base[o + F_HOM] = Number(c.hom) || 3;
        jsState.base[o + F_POP] = Number(c.pop) || 100;
        jsState.base[o + F_B] = Number(c.b) || 1000;

        const mo = i * META_STRIDE;
        jsState.meta[mo + M_REGION] = REGION_IDX[c.p] != null ? REGION_IDX[c.p] : 0;
        let flags = 0;
        if (DELTA_SET.has(c.id)) flags |= FLAG_DELTA;
        if (ATOLL_SET.has(c.id)) flags |= FLAG_ATOLL;
        if (MICRO_SET.has(c.id)) flags |= FLAG_MICRO;
        if (FRAGILE_SET.has(c.id) || (c.war && c.war > 0)) flags |= FLAG_FRAGILE;
        jsState.meta[mo + M_FLAGS] = flags;
      }
      jsApplyNormal();
    }

    EXT.captureEraBaseScale();

    // Hook chooseCountry when world mode is non-normal
    if (typeof chooseCountry === "function" && !chooseCountry._extWrapped) {
      const origChooseCountry = chooseCountry;
      chooseCountry = function (n, t) {
        if (EXT.isEnabled() && EXT.getWorldMode() !== "normal" && t == null) {
          const picked = EXT.pickCountryByMode(
            typeof rnd === "function" ? rnd() : Math.random(),
            n === "pop"
          );
          if (picked) return picked;
        }
        return origChooseCountry.apply(this, arguments);
      };
      chooseCountry._extWrapped = true;
    }

    // Hook newLife to synchronize world mode cleanly (skipping background compSim runs)
    if (typeof newLife === "function" && !newLife._extWrapped) {
      const origNewLife = newLife;
      newLife = function (n, t, i, a) {
        const inComp = typeof HOOK !== "undefined" && EXT._wrappedYearHook && HOOK.year !== EXT._wrappedYearHook;
        if (EXT.isEnabled() && !inComp) {
          const wm = EXT.getWorldMode();
          if (wm === "shuffle") {
            EXT.applyWorldMode("shuffle", EXT.currentSeed || EXT.getWorldSeed());
          } else if (wm === "dynamic") {
            const by = (a && a.by) || 2026;
            const dynSeed = (EXT.currentSeed || EXT.getWorldSeed()) + ":" + by;
            const [lo, hi] = hashSeedPair(dynSeed);
            if (wasmEx && EXT.wasmStatus.ready) {
              wasmEx.ws_init(EXT.BASE_COUNTRIES.length, lo, hi);
              wasmEx.ws_step_dynamic(by, 1);
            } else {
              jsState.rng = makeJsRng(lo, hi);
              jsApplyNormal();
              jsStepDynamic(by, 1);
            }
            syncWorkFromActiveEngine();
          } else {
            EXT.applyWorldMode("normal");
          }
        }
        return origNewLife.apply(this, arguments);
      };
      newLife._extWrapped = true;
    }

    // Asynchronously load compiled Rust WASM if available in browser
    if (!wasmEx && typeof fetch === "function" && typeof WebAssembly !== "undefined") {
      fetch("/ext/world_sim.wasm")
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (!buf) return;
          return WebAssembly.instantiate(buf, {}).then(({ instance }) => {
            wireWasmInstance(instance, buf.byteLength);
            if (EXT.refreshStartBar) EXT.refreshStartBar();
          });
        })
        .catch(() => {});
    }

    return true;
  };
})();
