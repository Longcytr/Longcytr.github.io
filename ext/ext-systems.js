/* 1in8b Expanded Edition — Mega Systems: Pacing, Living NPC Bond Graph, Dynasty 2.0, Life Projects, Proactive Migration & Biography Chronicle */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  const K_PACING = "one8b.ext.eventPacing";
  const K_BIOS = "one8b.ext.biographies.v1";

  function lsRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function lsWrite(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function extFlags(stateObj) {
    const target = stateObj || (typeof S !== "undefined" ? S : null);
    if (!target) return {};
    target.flags = target.flags || {};
    target.flags.ext = target.flags.ext || {};
    return target.flags.ext;
  }

  function curYr() {
    return typeof calYr === "function" ? calYr() : 2026;
  }

  function curCountry() {
    if (typeof C === "function") return C();
    if (typeof CBY !== "undefined" && typeof S !== "undefined" && S) return CBY[S.cur] || null;
    return null;
  }

  function countryLabel(iso) {
    try {
      if (typeof COUNTRY_T !== "undefined" && COUNTRY_T[iso]) return COUNTRY_T[iso];
      if (typeof CBY !== "undefined" && CBY[iso]) return CBY[iso].ko || iso;
    } catch (_) {}
    return iso || "";
  }

  function cityFor(iso) {
    try {
      if (typeof cityOf === "function" && typeof CBY !== "undefined" && CBY[iso]) {
        return cityOf(CBY[iso]);
      }
      if (typeof CITIES_T !== "undefined" && CITIES_T[iso]) {
        return String(CITIES_T[iso]).split(",")[0].trim();
      }
    } catch (_) {}
    return iso || "";
  }

  function baseIncome(frac) {
    try {
      if (typeof incomeAt === "function") {
        const c = curCountry();
        if (c) return Math.max(300, Math.round(incomeAt(c, frac || 0.5)));
      }
    } catch (_) {}
    return 1800;
  }

  function applyDelta(delta) {
    if (typeof eff === "function") eff(delta);
  }

  function writeLog(txt, cls, fact) {
    if (typeof log === "function") log(txt, cls || "ev", fact);
  }

  function rollChance(p) {
    return typeof chance === "function" ? chance(p) : Math.random() < p;
  }

  // === 1. EVENT PACING CONTROLLER ===
  EXT.getEventPacing = function () {
    try {
      return localStorage.getItem(K_PACING) === "dense" ? "dense" : "balanced";
    } catch (_) {
      return "balanced";
    }
  };

  EXT.setEventPacing = function (mode) {
    const clean = mode === "dense" ? "dense" : "balanced";
    try {
      localStorage.setItem(K_PACING, clean);
    } catch (_) {}
    return clean;
  };

  EXT.isDensePacing = function () {
    return EXT.getEventPacing() === "dense";
  };

  // === 2. LIVING NPC BOND GRAPH & BUTTERFLY MEMORY ===
  const FALLBACK_NAMES = {
    VNM: { M: ["Nguyễn Minh Tuấn", "Trần Quốc Bảo", "Lê Hoàng Nam", "Phạm Đức Thắng"], F: ["Nguyễn Thảo Vy", "Trần Ngọc Mai", "Lê Thu Hà", "Phạm Bảo Anh"] },
    eap: { M: ["Haruto Sato", "Min-jun Park", "Wei Chen", "Arthit Somsak"], F: ["Aoi Takahashi", "Seo-yeon Kim", "Lin Mei", "Mali Sombat"] },
    sa: { M: ["Aarav Sharma", "Tariq Rahman", "Rohan Perera"], F: ["Ananya Patel", "Nusrat Jahan", "Kavya Nair"] },
    mena: { M: ["Omar Al-Mansoor", "Youssef Haddad", "Karim Benali"], F: ["Layla Hassan", "Nour El-Din", "Salma Mansour"] },
    lac: { M: ["Mateo Silva", "Diego Morales", "Lucas Pereira"], F: ["Sofía Rojas", "Camila Souza", "Valentina Díaz"] },
    ssa: { M: ["Kwame Mensah", "Chidi Okafor", "Samuel Kamau"], F: ["Amina Osei", "Zainab Mwangi", "Nia Diallo"] },
    hi: { M: ["Lukas Weber", "Daniel Miller", "Jonas Lindholm"], F: ["Hannah Becker", "Claire Moreau", "Astrid Solberg"] },
    eca: { M: ["Ivan Petrov", "Emre Yılmaz", "Tomasz Nowak"], F: ["Elena Pavlova", "Zeynep Kaya", "Marek Kowal"] }
  };

  EXT.generateLocalNpcName = function (iso, sex) {
    const sx = sex === "F" ? "F" : "M";
    const c = (typeof CBY !== "undefined" && CBY[iso]) || curCountry();
    const cl = (c && c.nm) || (typeof LANG_OF !== "undefined" && LANG_OF[iso]) || (iso === "VNM" ? "vi" : "en");
    if (typeof makeName === "function") {
      try {
        const res = makeName(cl, sx, { y: curYr() });
        if (res && (res.full || res.g)) return res.full || res.g;
      } catch (_) {}
    }
    const pool = (iso === "VNM" && FALLBACK_NAMES.VNM) || (c && FALLBACK_NAMES[c.p]) || FALLBACK_NAMES.hi;
    const arr = pool[sx] || FALLBACK_NAMES.hi[sx];
    return arr[Math.floor(Math.random() * arr.length)];
  };

  EXT.BOND_ROLE_LABELS = {
    childhood_friend: { vi: "Bạn tri kỷ", en: "Childhood Confidant", icon: "🤝" },
    mentor: { vi: "Người thầy / Sư phụ", en: "Mentor", icon: "🧭" },
    benefactor: { vi: "Ân nhân", en: "Benefactor", icon: "🕊️" },
    protege: { vi: "Đàn em / Học trò", en: "Protégé", icon: "🌱" },
    partner_biz: { vi: "Đối tác làm ăn", en: "Business Partner", icon: "⚖️" },
    rival: { vi: "Mối bất hòa cũ", en: "Old Rival", icon: "⚡" },
    foster_child: { vi: "Con nuôi", en: "Adopted Youth", icon: "🏡" }
  };

  EXT.getActiveBonds = function (stateObj) {
    const f = extFlags(stateObj);
    return Array.isArray(f.bonds) ? f.bonds : [];
  };

  EXT.getBond = function (roleOrId, stateObj) {
    const list = EXT.getActiveBonds(stateObj);
    return list.find((b) => b.role === roleOrId || b.id === roleOrId) || null;
  };

  EXT.spawnBond = function (role, opts) {
    if (typeof S === "undefined" || !S) return null;
    const f = extFlags(S);
    f.bonds = f.bonds || [];
    const existing = f.bonds.find((b) => b.role === role && b.status !== "estranged");
    if (existing) return existing;

    const cfg = opts || {};
    const iso = cfg.iso || S.cur || "VNM";
    const sex = cfg.sex || (Math.random() < 0.5 ? "F" : "M");
    const name = cfg.name || EXT.generateLocalNpcName(iso, sex);
    const bond = {
      id: "bond_" + role + "_" + (S.age || 0),
      role,
      name,
      sex,
      iso,
      metAge: S.age || 0,
      metYr: curYr(),
      trust: cfg.trust != null ? cfg.trust : 1,
      status: cfg.status || "active",
      paidOff: false,
      history: [{
        age: S.age || 0,
        yr: curYr(),
        vi: cfg.vi || "Bắt đầu gắn bó.",
        en: cfg.en || "Crossed paths."
      }]
    };
    if (f.bonds.length >= 8) {
      f.bonds.shift();
    }
    f.bonds.push(bond);
    return bond;
  };

  EXT.adjustBond = function (roleOrId, deltaTrust, noteVi, noteEn, newStatus) {
    if (typeof S === "undefined" || !S) return null;
    const f = extFlags(S);
    f.bonds = f.bonds || [];
    const b = f.bonds.find((x) => x.role === roleOrId || x.id === roleOrId);
    if (!b) return null;
    b.trust = Math.max(-3, Math.min(5, (b.trust || 0) + (deltaTrust || 0)));
    if (newStatus) b.status = newStatus;
    if (noteVi || noteEn) {
      b.history = b.history || [];
      b.history.push({ age: S.age || 0, yr: curYr(), vi: noteVi || "", en: noteEn || "" });
    }
    return b;
  };

  EXT.addScar = function (tag, vi, en) {
    if (typeof S === "undefined" || !S || !tag) return;
    const f = extFlags(S);
    f.scars = f.scars || [];
    if (!f.scars.some((x) => x.tag === tag)) {
      f.scars.push({ tag, age: S.age || 0, yr: curYr(), vi: vi || tag, en: en || tag });
    }
  };

  EXT.hasScar = function (tag, stateObj) {
    const f = extFlags(stateObj);
    return Array.isArray(f.scars) && f.scars.some((x) => x.tag === tag);
  };

  // === 3. TRUE LIVING DYNASTY 2.0 ===
  EXT.ENTERPRISE_LABELS = {
    workshop: { vi: "Xưởng nghề gia truyền", en: "Family Craft Workshop" },
    clinic: { vi: "Phòng khám & Tủ thuốc cộng đồng", en: "Community Clinic Practice" },
    coop_land: { vi: "Mảnh đất & Nông trại quê nhà", en: "Ancestral Homestead & Farm" },
    scholar_archive: { vi: "Tủ sách & Lớp học truyền thống", en: "Family Library & Study" }
  };

  EXT.HEIRLOOM_LABELS = {
    time_capsule: { vi: "Hộp thời gian thiếc cũ", en: "Weathered Tin Time Capsule" },
    refugee_compass: { vi: "Chiếc la bàn thời vượt biên", en: "Border-Crossing Brass Compass" },
    craft_tools: { vi: "Bộ đồ nghề chạm khắc tay", en: "Hand-Worn Master Toolset" },
    medal_scroll: { vi: "Huy chương & Sổ ghi công", en: "Honor Medal & Scholar Ledger" },
    family_ledger: { vi: "Cuốn sổ tay gia phong", en: "Family Memory Ledger" }
  };

  EXT.extractLegacyPackage = function (state) {
    if (!state) return null;
    const f = (state.flags && state.flags.ext) || {};
    const arcs = f.arcs || {};
    const scars = Array.isArray(f.scars) ? f.scars : [];
    const bonds = Array.isArray(f.bonds) ? f.bonds : [];
    const job = state.job || "";

    let enterprise = f.enterpriseType || null;
    if (!enterprise) {
      if ((arcs.biz && arcs.biz.thriving) || job === "owner" || scars.some((s) => s.tag === "family_workshop")) {
        enterprise = "workshop";
      } else if (["doctor", "nurse", "ext_paramedic", "pharmacist"].includes(job)) {
        enterprise = "clinic";
      } else if ((arcs.coop && arcs.coop.stage >= 2) || job === "farmer" || (state.house || 0) > 0) {
        enterprise = "coop_land";
      } else if ((state.edu || 0) >= 3 || ["teacher", "professor", "scientist", "ext_archaeologist"].includes(job)) {
        enterprise = "scholar_archive";
      }
    }

    let heirloom = "family_ledger";
    if (f.conflict && f.conflict.path === "fled") heirloom = "refugee_compass";
    else if (f.capsule) heirloom = "time_capsule";
    else if (enterprise === "workshop") heirloom = "craft_tools";
    else if (scars.some((s) => s.tag === "olympiad" || s.tag === "talent_master")) heirloom = "medal_scroll";

    const willReady = !!f.willPrepared;
    const rawMoney = Number(state.money) || 0;
    const cashInheritance = rawMoney > 0 ? Math.round(rawMoney * (willReady ? 0.62 : 0.45)) : 0;
    const familyDebt = rawMoney < -200 ? Math.round(Math.abs(rawMoney) * 0.40) : 0;
    const homeInheritance = (state.house || 0) > 0 ? Math.round(state.house * (willReady ? 0.70 : 0.55)) : 0;

    return {
      parentName: (state.name && state.name.full) || "?",
      ancestralIso: state.born,
      residenceIso: state.cur,
      wasDiaspora: state.born !== state.cur,
      enterprise,
      heirloom,
      cashInheritance,
      homeInheritance,
      familyDebt,
      willPrepared: willReady,
      memoirText: f.memoirWritten ? (f.memoirTone || "resilience") : null,
      parentScars: scars.slice(0, 6),
      parentBondsCount: bonds.length
    };
  };

  EXT.applyDynasty2Legacy = function (childState, legacy) {
    if (!childState || !legacy) return;
    const f = extFlags(childState);
    f.dynastyHeir = Object.assign({ enterpriseSettled: false, heirloomOpened: false, pilgrimageDone: false }, legacy);
    if (legacy.cashInheritance > 0) {
      childState.money = (childState.money || 0) + legacy.cashInheritance;
    }
    if (legacy.familyDebt > 0) {
      childState.money = (childState.money || 0) - legacy.familyDebt;
    }
    if (legacy.homeInheritance > 0) {
      childState.house = (childState.house || 0) + legacy.homeInheritance;
    }
    if (legacy.enterprise && EXT.unlockBadge) {
      EXT.unlockBadge("dynasty_enterprise");
    }
  };

  // === 4. LONG-TERM LIFE PROJECTS (MAGNUM OPUS) ===
  EXT.LIFE_PROJECTS = {
    proj_first_home: {
      id: "proj_first_home",
      icon: "🏠",
      duration: 6,
      vi: "Tích góp Dựng Ngôi Nhà Đầu Tiên",
      en: "Save & Build First Family Home",
      descVi: "Dành dụm mỗi năm một phần thu nhập và tự tay lo vật liệu để có mái ấm đứng tên mình sau 6 năm.",
      descEn: "Set aside steady savings over 6 years to buy or build your own modest family home."
    },
    proj_night_scholar: {
      id: "proj_night_scholar",
      icon: "📚",
      duration: 5,
      vi: "Đèn Sách Học Đêm Đổi Tầng Lớp",
      en: "Night-School Degree & Career Leap",
      descVi: "Vừa đi làm ban ngày vừa thức đêm ôn thi 5 năm để nâng bậc học vấn, kết nối sư phụ và mở cánh cửa nghề mới.",
      descEn: "Work days and study nights for 5 years to raise your education tier and gain a lifelong mentor."
    },
    proj_family_workshop: {
      id: "proj_family_workshop",
      icon: "🛠️",
      duration: 6,
      vi: "Gây Dựng Cơ Nghiệp Gia Truyền",
      en: "Found a Lasting Family Enterprise",
      descVi: "Bồi đắp tay nghề, giữ khách quen và tích lũy máy móc trong 6 năm để truyền lại xưởng cho đời con (Gia phả 2.0).",
      descEn: "Reinvest income and craftsmanship for 6 years to leave a thriving workshop to future generations."
    },
    proj_village_scholarship: {
      id: "proj_village_scholarship",
      icon: "🌱",
      duration: 5,
      vi: "Quỹ Học Bổng & Tủ Sách Cộng Đồng",
      en: "Community Scholarship & Library Fund",
      descVi: "Gây quỹ sách vở giúp trẻ nghèo quanh vùng trong 5 năm, dìu dắt học trò tri ân và mở khóa danh hiệu Tâm huyết.",
      descEn: "Endow local books and youth stipends over 5 years, mentoring grateful young scholars."
    },
    proj_border_caravan: {
      id: "proj_border_caravan",
      icon: "🚚",
      duration: 4,
      vi: "Buôn Chuyến Đường Dài / Giao Thương",
      en: "Intercity Trade & Supply Route",
      descVi: "Chạy hàng đường dài lợi nhuận cao suốt 4 năm; cần bản lĩnh giữ mối quen trước rủi ro kiểm tra và biến động giá.",
      descEn: "Run high-margin regional trade routes for 4 years while navigating market swings."
    }
  };

  EXT.getActiveProject = function (stateObj) {
    const f = extFlags(stateObj);
    return f.project || null;
  };

  EXT.startLifeProject = function (projId) {
    if (typeof S === "undefined" || !S || S.deathAt || S.age < 19) return { ok: false, reason: "age" };
    const spec = EXT.LIFE_PROJECTS[projId];
    if (!spec) return { ok: false, reason: "unknown" };
    const f = extFlags(S);
    if (f.project && !f.project.done) return { ok: false, reason: "active" };

    f.project = {
      id: projId,
      progress: 0,
      duration: spec.duration,
      startAge: S.age,
      startYr: curYr(),
      done: false,
      midNotified: false
    };
    writeLog(
      EXT.fmt("🧭 Bắt đầu Dự án Tâm huyết ({0} năm): {1}.", "🧭 Started Long-Term Life Project ({0} yrs): {1}.", spec.duration, EXT.t(spec.vi, spec.en)),
      "big"
    );
    return { ok: true, project: f.project };
  };

  EXT.cancelLifeProject = function () {
    if (typeof S === "undefined" || !S) return false;
    const f = extFlags(S);
    if (!f.project || f.project.done) return false;
    f.project = null;
    writeLog(EXT.t("Bạn tạm khép lại dự án dài hạn để xoay xở việc cấp bách trước mắt.", "You paused your long-term project to focus on immediate needs."), "note");
    return true;
  };

  EXT.tickLifeProject = function () {
    if (typeof S === "undefined" || !S || S.deathAt || S.replay || S.isComp) return;
    const f = extFlags(S);
    const pr = f.project;
    if (!pr || pr.done) return;
    const spec = EXT.LIFE_PROJECTS[pr.id];
    if (!spec) return;

    const inc = baseIncome(0.5);
    if (pr.id === "proj_first_home") {
      applyDelta({ money: -Math.round(inc * 0.12) });
    } else if (pr.id === "proj_night_scholar") {
      applyDelta({ hl: -1, sm: 4, h: 1 });
    } else if (pr.id === "proj_family_workshop") {
      applyDelta({ money: -Math.round(inc * 0.10), sm: 2 });
    } else if (pr.id === "proj_village_scholarship") {
      applyDelta({ money: -Math.round(inc * 0.08), so: 4, h: 2 });
    } else if (pr.id === "proj_border_caravan") {
      if (rollChance(0.22)) {
        applyDelta({ money: -Math.round(inc * 0.18), h: -2 });
        writeLog(EXT.t("Chuyến hàng đường dài bị tắc biên và hư hao một phần hàng hóa.", "Your regional trade run hit a customs delay and partial spoilage."), "warn");
      } else {
        applyDelta({ money: Math.round(inc * 0.34), so: 1 });
      }
    }

    pr.progress += 1;
    if (!pr.midNotified && pr.progress >= Math.floor(pr.duration / 2) && pr.progress < pr.duration) {
      pr.midNotified = true;
      writeLog(
        EXT.fmt("⏳ Dự án «{0}» đã đi được nửa chặng đường ({1}/{2} năm).", "⏳ Project '{0}' reached the halfway mark ({1}/{2} yrs).", EXT.t(spec.vi, spec.en), pr.progress, pr.duration),
        "note"
      );
    }

    if (pr.progress >= pr.duration) {
      pr.done = true;
      if (pr.id === "proj_first_home") {
        const gain = Math.round(inc * 2.8);
        S.house = (S.house || 0) + gain;
        applyDelta({ h: 10, so: 5 });
        EXT.addScar("first_home", "Tự dựng ngôi nhà đầu tiên", "Built first family home");
        EXT.unlockBadge && EXT.unlockBadge("hearth_builder");
      } else if (pr.id === "proj_night_scholar") {
        S.edu = Math.min(4, (S.edu || 0) + 1);
        applyDelta({ sm: 10, h: 8, money: Math.round(inc * 0.45) });
        EXT.spawnBond("mentor", { trust: 3, vi: "Thầy giáo lớp học đêm đã giúp bạn đổi hướng cuộc đời.", en: "Night-school mentor who helped transform your career." });
        EXT.addScar("night_scholar", "Tốt nghiệp lớp học đêm", "Earned night-school credential");
      } else if (pr.id === "proj_family_workshop") {
        f.enterpriseType = "workshop";
        f.arcs = f.arcs || {};
        f.arcs.biz = Object.assign(f.arcs.biz || {}, { stage: 3, surviving: true, thriving: true });
        applyDelta({ money: Math.round(inc * 1.1), h: 8 });
        EXT.addScar("family_workshop", "Lập nên xưởng nghề gia truyền", "Founded a lasting family workshop");
        EXT.unlockBadge && EXT.unlockBadge("craft_founder");
      } else if (pr.id === "proj_village_scholarship") {
        applyDelta({ so: 12, h: 10 });
        EXT.spawnBond("protege", { trust: 3, vi: "Người học trò từng nhận học bổng từ quỹ của bạn.", en: "Young scholar supported by your community fund." });
        EXT.addScar("scholarship_founder", "Lập quỹ học bổng quê hương", "Founded community scholarship");
      } else if (pr.id === "proj_border_caravan") {
        applyDelta({ money: Math.round(inc * 1.65), so: 5 });
        EXT.spawnBond("partner_biz", { trust: 2, vi: "Bạn hàng tin cậy từ những chuyến đi xuyên tỉnh.", en: "Trusted trade partner from overland supply runs." });
      }
      EXT.unlockBadge && EXT.unlockBadge("magnum_opus");
      writeLog(
        EXT.fmt("🏆 Hoàn thành mỹ mãn Dự án Tâm huyết: {0}!", "🏆 Completed Long-Term Life Project: {0}!", EXT.t(spec.vi, spec.en)),
        "big"
      );
    }
  };

  // === 5. PROACTIVE OVERSEAS MIGRATION EXECUTOR ===
  EXT.executeProactiveMigration = function (targetIso, pathway) {
    if (typeof S === "undefined" || !S || S.deathAt || S.age < 18) {
      return { ok: false, migrated: false, msg: EXT.t("Chỉ nhân vật từ 18 tuổi trở lên đang sống mới nộp hồ sơ xuất ngoại được.", "Must be an active character aged 18+.") };
    }
    if (typeof CBY === "undefined" || !CBY[targetIso] || targetIso === S.cur) {
      return { ok: false, migrated: false, msg: EXT.t("Điểm đến không hợp lệ.", "Invalid destination.") };
    }
    const corridors = EXT.getMigrationCorridors ? EXT.getMigrationCorridors(pathway) : [];
    const match = corridors.find((x) => x.iso === targetIso) || {
      iso: targetIso,
      name: countryLabel(targetIso),
      costUsd: 2400,
      probPct: 55
    };
    const cost = Math.max(600, Math.round(match.costUsd || 2400));
    const prob = Math.max(0.15, Math.min(0.94, (match.probPct || 55) / 100));
    const dstName = match.name || countryLabel(targetIso);

    if (pathway !== 2 && (S.money || 0) < cost * 0.45) {
      return { ok: false, migrated: false, msg: EXT.fmt("Cần tối thiểu ${0} để trang trải chi phí hồ sơ hợp pháp.", "Need at least ${0} for legal visa and travel costs.", Math.round(cost * 0.45).toLocaleString()) };
    }

    EXT.recordOdd && EXT.recordOdd("mig_" + targetIso, EXT.fmt("Xuất ngoại sang {0}", "Migrate to {0}", dstName), prob, "apply");
    applyDelta({ money: -cost });

    if (rollChance(prob)) {
      const oldIso = S.cur;
      S.stats = S.stats || { moves: 0 };
      S.cur = targetIso;
      S.mig = targetIso;
      S.migY = S.age;
      S.migPen = pathway === 1 ? 0.08 : pathway === 2 ? 0.28 : 0.18;
      S.urban = true;
      S.city = cityFor(targetIso);
      S.stats.moves = (S.stats.moves || 0) + 1;
      if (S.job && !["student", "retired", "homemaker"].includes(S.job)) {
        S.flags = S.flags || {};
        S.flags.lastJob = S.job;
        S.job = "seeking";
      }
      const f = extFlags(S);
      f.arcs = f.arcs || {};
      f.arcs.mig = { stage: 2, from: oldIso, host: targetIso, pathway: pathway || 0, startAge: S.age, startYr: curYr() };
      EXT.addScar("migrant_worker", "Rời quê xuất ngoại tới " + dstName, "Moved abroad to " + dstName);
      EXT.spawnBond("benefactor", {
        iso: targetIso,
        trust: 2,
        vi: "Người đồng hương giúp chỗ trọ tuần đầu tiên đặt chân tới " + dstName + ".",
        en: "Fellow compatriot who helped you find housing during your first week in " + dstName + "."
      });
      EXT.recordPassportVisit && EXT.recordPassportVisit(targetIso, "lived");
      EXT.unlockBadge && EXT.unlockBadge("overseas_trail");

      const okMsg = EXT.fmt(
        "✈️ Hồ sơ thông qua! Bạn đặt chân tới {0} ({1}) để bắt đầu chặng đường mưu sinh mới.",
        "✈️ Approved! You arrived in {0} ({1}) to start a new chapter abroad.",
        dstName, S.city
      );
      writeLog(okMsg, "big");
      if (typeof render === "function") render();
      return { ok: true, migrated: true, msg: okMsg };
    }

    applyDelta({ h: -5 });
    const failMsg = EXT.fmt(
      "Hồ sơ sang {0} bị từ chối kỳ này; bạn mất khoản phí chuẩn bị và phải ở lại quê nhà.",
      "Your application to {0} was denied this round; preparation fees were lost and you remain at home.",
      dstName
    );
    writeLog(failMsg, "warn");
    if (typeof render === "function") render();
    return { ok: true, migrated: false, msg: failMsg };
  };

  // === 6. INTERACTIVE LIFE BIOGRAPHY CHRONICLE ===
  EXT.getSavedBiographies = function () {
    return lsRead(K_BIOS, []);
  };

  EXT.buildLifeBiography = function (state) {
    const st = state || (typeof S !== "undefined" ? S : null);
    if (!st) return null;
    const f = extFlags(st);
    const arcs = f.arcs || {};
    const scars = Array.isArray(f.scars) ? f.scars : [];
    const bonds = Array.isArray(f.bonds) ? f.bonds : [];
    const name = (st.name && st.name.full) || EXT.t("Nhân vật vô danh", "Unnamed Citizen");
    const bornName = countryLabel(st.born);
    const curName = countryLabel(st.cur);
    const yrEnd = curYr();
    const yrBorn = yrEnd - (st.age || 0);
    const trail = Array.from(new Set([st.born, st.mig, st.cur].filter(Boolean))).map(countryLabel).join(" → ");

    const chapters = [];
    chapters.push({
      heading: EXT.t("Khởi đầu & Tuổi thơ", "Origins & Childhood"),
      text: EXT.fmt(
        "{0} chào đời năm {1} tại {2}{3}, mang theo nền tảng sức khỏe và hoàn cảnh gia đình thuở ban sơ.",
        "{0} was born in {1} in {2}{3}, entering the world shaped by family means and local circumstance.",
        name, yrBorn, bornName, st.bornUrban ? EXT.t(" (khu vực đô thị)", " (urban district)") : EXT.t(" (vùng quê)", " (rural district)")
      )
    });

    const youthParts = [];
    if (f.conflict && f.conflict.path === "fled") {
      youthParts.push(EXT.fmt("từng phải rời bỏ {0} để vượt biên sang {1} giữa khói lửa", "fled hostilities in {0} across the border to {1}", countryLabel(f.conflict.from), countryLabel(f.conflict.host)));
    } else if (f.conflict && f.conflict.path === "stayed") {
      youthParts.push(EXT.t("kiên cường bám trụ quê nhà qua những năm xung đột thiếu thốn", "endured years of wartime scarcity at home"));
    }
    if (arcs.mig && arcs.mig.host) {
      youthParts.push(EXT.fmt("tìm đường mưu sinh viễn xứ tại {0}", "ventured abroad to work in {0}", countryLabel(arcs.mig.host)));
    }
    if (f.project && f.project.done) {
      const sp = EXT.LIFE_PROJECTS[f.project.id];
      if (sp) youthParts.push(EXT.fmt("hoàn tất dự án tâm huyết «{0}»", "completed the multi-year project '{0}'", EXT.t(sp.vi, sp.en)));
    }
    if (scars.length) {
      youthParts.push(scars.slice(0, 3).map((s) => EXT.t(s.vi, s.en)).join(", "));
    }
    chapters.push({
      heading: EXT.t("Bước ngoặt & Mưu sinh", "Turning Points & Livelihood"),
      text: youthParts.length
        ? EXT.fmt("Trên đường trưởng thành, dấu ấn đậm nét nhất là quãng thời gian {0}.", "Across adulthood, key chapters included: {0}.", youthParts.join("; "))
        : EXT.fmt("Phần lớn tuổi trẻ gắn bó cần mẫn với công việc tại {0}, chắt chiu qua từng năm tháng.", "Spent adulthood working steadily in {0}, weathering both lean and calm seasons.", curName)
    });

    const endParts = [];
    endParts.push(EXT.fmt("Khép lại hành trình ở tuổi {0} ({1}) tại {2}", "Concluded at age {0} ({1}) in {2}", st.age || 0, yrEnd, curName));
    if (st.house > 0) endParts.push(EXT.fmt("để lại mái ấm trị giá ~${0}", "leaving a family home worth ~${0}", Math.round(st.house).toLocaleString()));
    if (Array.isArray(st.kids) && st.kids.length) endParts.push(EXT.fmt("có {0} người con nối dõi", "survived by {0} children", st.kids.length));
    chapters.push({
      heading: EXT.t("Chiều tà & Di sản", "Later Years & Legacy"),
      text: endParts.join(", ") + "."
    });

    let counterfactualNote = "";
    if (EXT.getRustDemographics) {
      const d = EXT.getRustDemographics(st.cur, Math.min(85, st.age || 30), st.sex === "F" ? 1 : 0);
      if (d) {
        counterfactualNote = EXT.fmt(
          "So sánh Rust WASM: Tuổi thọ thực tế {0} tuổi (kỳ vọng theo giới {1}) · Tài sản cuối đời ${2} (trung vị P50 năm: ${3}/năm).",
          "Rust WASM Benchmark: Lived {0} yrs (sex life expectancy {1}) · Final cash ${2} (local P50 median income: ${3}/yr).",
          st.age || 0, d.sexLe, Math.round(st.money || 0).toLocaleString(), d.p50.toLocaleString()
        );
      }
    }

    const bondsSummary = bonds.map((b) => {
      const rl = EXT.BOND_ROLE_LABELS[b.role] || { vi: b.role, en: b.role, icon: "•" };
      const lastH = (b.history && b.history[b.history.length - 1]) || {};
      return `${rl.icon} ${b.name} (${EXT.t(rl.vi, rl.en)}, ${countryLabel(b.iso)}): ${EXT.t(lastH.vi || "", lastH.en || "")}`;
    });

    const title = EXT.fmt("Tiểu sử: {0} ({1}–{2})", "Biography: {0} ({1}–{2})", name, yrBorn, yrEnd);
    const plainLines = [
      title,
      EXT.fmt("Hành trình địa lý: {0}", "Geographic trail: {0}", trail),
      ...chapters.map((ch) => `\n[${ch.heading}]\n${ch.text}`),
      bondsSummary.length ? `\n[${EXT.t("Nhân duyên gắn bó", "Notable Bonds")}]\n` + bondsSummary.join("\n") : "",
      counterfactualNote ? `\n${counterfactualNote}` : ""
    ].filter(Boolean);

    return {
      id: "bio_" + Date.now().toString(36),
      name,
      title,
      yrBorn,
      yrEnd,
      age: st.age || 0,
      bornIso: st.born,
      curIso: st.cur,
      trail,
      peakIncome: Math.round((st.stats && st.stats.maxIncome) || st.income || 0),
      finalMoney: Math.round(st.money || 0),
      finalHouse: Math.round(st.house || 0),
      chapters,
      bondsSummary,
      counterfactualNote,
      plainText: plainLines.join("\n")
    };
  };

  EXT.recordBiographyOnDeath = function (deathState) {
    if (!deathState || deathState.replay || deathState.isComp) return null;
    const bio = EXT.buildLifeBiography(deathState);
    if (!bio) return null;
    const list = EXT.getSavedBiographies();
    list.unshift(bio);
    lsWrite(K_BIOS, list.slice(0, 15));
    return bio;
  };
})();
