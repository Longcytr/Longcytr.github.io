/* 1in8b Expanded Edition — Core Runtime Engine (Dual-Mode, 210 Countries, Dynasty, Passport, Seed/What-If, Offline Pulse, Audio, Backup) */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  const K_ENABLED = "one8b.ext.enabled";
  const K_PASSPORT = "one8b.ext.passport.v1";
  const K_DYNASTY = "one8b.ext.dynasty.v1";
  const K_WHATIF = "one8b.ext.whatif.v1";
  const K_SEEN_VER = "one8b.ext.lastSeenVersion";

  EXT.VERSION = "0.10.97-ext4";
  EXT.VERSION_CODE = 1101;

  EXT.CHANGELOG = [
    {
      version: "0.10.97-ext4",
      code: 1101,
      date: "2026-12-03",
      title: { vi: "Siêu Cập Nhật: Nhân Duyên, Gia Phả 2.0, Kinh Tế Rust & 152+ Sự Kiện Liên Kết", en: "Mega Update: Living Bonds, Dynasty 2.0, Macro Rust & 152+ Interconnected Events" },
      items: [
        { vi: "Mạng lưới Nhân Duyên & Hiệu ứng Cánh Bướm: sinh NPC bản địa đồng hành xuyên thập kỷ (tri kỷ, sư phụ, ân nhân, học trò, con nuôi, đối thủ) và quay lại cứu nguy ở bước ngoặt cuộc đời.", en: "Living NPC Bond Graph & Butterfly Memory: culturally localized companions follow you across decades and return during critical turning points." },
        { vi: "Gia Phả Sống 2.0 & Trang Tiểu Sử Cuộc Đời: thừa kế cơ nghiệp thật (Xưởng nghề, Phòng khám, Đất nông trại, Thư viện), mở kỷ vật ông bà, hành hương tìm về quê gốc F2, lập Di chúc và đọc Tiểu sử tổng kết hành trình.", en: "Living Dynasty 2.0 & Life Biography Chronicle: inherit real family enterprises, open ancestral heirlooms, trace diaspora roots, draft wills, and read full life biographies." },
        { vi: "Động cơ Kinh tế Vĩ mô & Hành lang Di cư 210×210 bằng Rust WASM: mô phỏng chu kỳ lạm phát, sốt/vỡ bong bóng nhà đất, việc làm và chủ động lập kế hoạch xuất ngoại.", en: "Rust WASM Macro-Economy & 210×210 Migration Planner: live inflation, housing boom/bust cycles, labor waves, and active overseas corridor ranking." },
        { vi: "Dự án Tâm huyết Dài hạn (5 công trình 4–6 năm), 100 sự kiện đời sống 1945–2100 hòa trộn trực tiếp vào game gốc, 52 thẻ quyết định mới (11 chuỗi cốt truyện liên kết, 26 huy hiệu), tùy chỉnh Nhịp độ Sự kiện (Chuẩn / Dày đặc), tự nhận diện Tiếng Việt và Chữ ký APK Cố định.", en: "Long-Term Life Projects, 100 native feed events, 52 new interrelated DEC cards (26 badges total), Event Pacing toggle, auto Vietnamese locale, and persistent APK signing keystore." }
      ]
    },
    {
      version: "0.10.97-ext3",
      code: 1100,
      date: "2026-12-02",
      title: { vi: "Động cơ Thế giới Rust WASM & Chuỗi Sự kiện Sâu", en: "Rust WASM World Engine & Deep Multi-Year Arcs" },
      items: [
        { vi: "Tích hợp crate Rust world-sim biên dịch sang WebAssembly (world_sim.wasm) cho phép chọn 3 chế độ chỉ số 210 quốc gia ngay từ màn hình Bắt đầu: Bình thường, Xáo trộn Ngẫu nhiên, và Thế giới Biến động từng năm.", en: "Added Rust-compiled WebAssembly engine (world_sim.wasm) powering 3 selectable World Stat Modes right on the start screen: Normal, Shuffle 210, and year-by-year Dynamic World." },
        { vi: "Chuỗi 'Chiến sự quy mô nhỏ' theo Phương án 1 (có ở cả 3 chế độ + công tắc Bật/Tắt): lựa chọn Vượt biên sang nước láng giềng an toàn hay Ở lại bám trụ, kèm hậu chiến tái thiết hoặc hồi hương.", en: "Added Localized Conflict multi-year arc across all 3 modes (+ toggle): choose between risky border crossing to safety or enduring hardship at home, leading to resettlement, return, or rebuilding." },
        { vi: "Bổ sung 6 chuỗi sự kiện nhiều năm có nhân quả thực tế (Khởi nghiệp xưởng nhỏ, Kiều hối xa quê, Chăm sóc cha mẹ già, Bệnh mạn tính, Tự động hóa, Hợp tác xã khí hậu) và 24+ sự kiện đặc thù thích ứng theo chỉ số.", en: "Added 6 multi-year causal story arcs (Small Workshop, Labor Remittances, Sandwich Eldercare, Chronic Health, Automation Retraining, Climate Co-op) and 24+ context/stat-adaptive events." },
        { vi: "Mở rộng Lăng kính Xác suất với Gompertz-Makeham & thu nhập P10/P50/P90 từ Rust WASM, thêm 3 huy hiệu mới (18 tổng) và sửa toàn bộ đường cong ERA cho 33 nước mới.", en: "Upgraded Odds Inspector with Rust WASM Gompertz survival & P10/P50/P90 income metrics, added 3 new badges (18 total), and calibrated full ERA trajectories for all 33 new nations." }
      ]
    },
    {
      version: "0.10.97-ext2",
      code: 1099,
      date: "2026-12-02",
      title: { vi: "Nhật ký Cập nhật trong App", en: "In-App Update Log" },
      items: [
        { vi: "Thêm tab 📋 Nhật ký hiển thị đầy đủ lịch sử thay đổi qua từng phiên bản.", en: "Added 📋 Updates tab displaying full version-by-version changelog." },
        { vi: "Tự động báo dấu chấm mới và thông báo 'Có gì mới' đúng 1 lần mỗi khi cài bản cập nhật mới.", en: "Automatically shows an unread badge and one-time 'What's New' notice after each update." }
      ]
    },
    {
      version: "0.10.97-ext1",
      code: 1098,
      date: "2026-12-02",
      title: { vi: "Bản Mở rộng Song song · 210 Quốc gia", en: "Dual-Mode Expanded Edition · 210 Nations" },
      items: [
        { vi: "Công tắc chuyển đổi giữa Bản Mở rộng (210 nước) và Bản Gốc 1in8b.life (177 nước).", en: "1-tap toggle between Expanded Mode (210 nations) and pure Vanilla 1in8b.life (177 nations)." },
        { vi: "Bổ sung đủ 26 nước LHQ còn thiếu + Vatican + 6 lãnh thổ đặc thù (210 tổng) kèm đường cong ERA 1930–2100.", en: "Added all 26 missing UN Member States + Vatican + 6 special territories (210 total) with 1930–2100 ERA curves." },
        { vi: "Phủ 100% văn hóa 210/210 quốc gia (67 món ăn, 153 lễ hội, 147 nước thiếu sự kiện hằng ngày).", en: "100% cultural parity across all 210 countries (67 dishes, 153 festivals, 147 missing daily-life countries)." },
        { vi: "Thêm Hộ chiếu 210 nước (15 huy hiệu), Gia phả Đa thế hệ, Seed & What-If, Nhịp sống 8 Tỷ ngoại tuyến, Lăng kính Xác suất, Âm thanh WebAudio và Sao lưu JSON.", en: "Added 210-Nation Atlas (15 badges), Dynasty Mode, Seed & What-If, Offline World Pulse, Odds Inspector, WebAudio Ambience, and JSON Backup." },
        { vi: "Thêm 5 nghề chuyên sâu, 12 thẻ quyết định mới và 9 biến cố Kỷ nguyên Tương lai 2027–2100.", en: "Added 5 specialized careers, 12 interactive decision cards, and 9 Future Era events (2027–2100)." }
      ]
    },
    {
      version: "0.10.97",
      code: 1097,
      date: "2026-11-28",
      title: { vi: "Bản Offline đầy đủ 21 Ngôn ngữ Gốc", en: "Full 21-Language Offline Archive" },
      items: [
        { vi: "Đóng gói nguyên bản 7.263 tệp web cho đủ 21 ngôn ngữ từ 1in8b.life chạy offline qua 127.0.0.1.", en: "Bundled all 7,263 unmodified web assets across all 21 official 1in8b.life languages via local 127.0.0.1 server." },
        { vi: "Tự nhớ ngôn ngữ đang dùng, hỗ trợ lưu/chia sẻ ảnh và kiểm chứng chữ ký APK v2.", en: "Persistent language memory, image save/share support, and verified APK v2 signing." }
      ]
    }
  ];

  EXT.hasUnreadUpdate = function () {
    try {
      return localStorage.getItem(K_SEEN_VER) !== EXT.VERSION;
    } catch (_) {
      return false;
    }
  };

  EXT.markUpdateSeen = function () {
    try {
      localStorage.setItem(K_SEEN_VER, EXT.VERSION);
    } catch (_) {}
  };

  EXT.isEnabled = function () {
    try {
      return localStorage.getItem(K_ENABLED) !== "0";
    } catch (_) {
      return true;
    }
  };

  EXT.setEnabled = function (on) {
    try {
      localStorage.setItem(K_ENABLED, on ? "1" : "0");
    } catch (_) {}
    if (typeof location !== "undefined" && location.reload) {
      location.reload();
    }
  };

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

  // === PASSPORT & BADGES ===
  EXT.BADGES = {
    new_frontier: { icon: "🏝️", vi: "Tiên phong 33 vùng đất mới", en: "Frontier Explorer (33 New Nations)" },
    five_nations: { icon: "🌍", vi: "Công dân 5 Quốc gia", en: "Citizen of 5 Nations" },
    twenty_nations: { icon: "🗺️", vi: "Hộ chiếu 20 Quốc gia", en: "20-Nation Atlas" },
    dynasty_gen2: { icon: "🌳", vi: "Tiếp nối Gia phả Đời thứ 2", en: "2nd Generation Dynasty" },
    dynasty_gen5: { icon: "👑", vi: "Dòng tộc 5 Thế hệ", en: "5-Generation Bloodline" },
    time_keeper: { icon: "⏳", vi: "Người giữ Hộp Thời gian", en: "Time Capsule Keeper" },
    penpal_bridge: { icon: "✉️", vi: "Nhịp cầu Xuyên biên giới", en: "Cross-Border Pen-Pal" },
    solidarity: { icon: "✊", vi: "Tiếng nói Công đoàn", en: "Union Solidarity" },
    clean_grid: { icon: "☀️", vi: "Lưới điện Xanh Cộng đồng", en: "Solar Microgrid Pioneer" },
    olympian_mind: { icon: "🏅", vi: "Huy chương Olympic Học thuật", en: "Olympiad Medalist" },
    exchange_alumni: { icon: "✈️", vi: "Cựu học sinh Trao đổi", en: "Exchange Alumni" },
    remote_pioneer: { icon: "💻", vi: "Freelancer Xuyên biên giới", en: "Cross-Border Freelancer" },
    climate_adapter: { icon: "🌊", vi: "Thích nghi Khí hậu", en: "Climate Adapter" },
    specialist: { icon: "🔬", vi: "Chuyên gia Ngành Mới", en: "New Vocation Specialist" },
    future_witness: { icon: "🚀", vi: "Nhân chứng Kỷ nguyên 2027–2100", en: "2027–2100 Future Witness" }
  };

  if (EXT.EXTRA_BADGES) {
    Object.assign(EXT.BADGES, EXT.EXTRA_BADGES);
  }
  if (EXT.MEGA_BADGES) {
    Object.assign(EXT.BADGES, EXT.MEGA_BADGES);
  }

  EXT.getPassport = function () {
    return lsRead(K_PASSPORT, { countries: {}, badges: [], dishes: [], fests: [] });
  };

  EXT.unlockBadge = function (id) {
    if (!EXT.BADGES[id]) return;
    const p = EXT.getPassport();
    if (!p.badges.includes(id)) {
      p.badges.push(id);
      lsWrite(K_PASSPORT, p);
      if (EXT.showToast) {
        const b = EXT.BADGES[id];
        EXT.showToast(b.icon + " " + EXT.t("Mở khóa huy hiệu: " + b.vi, "Badge unlocked: " + b.en));
      }
    }
  };

  const NEW_SET = new Set((EXT.NEW_COUNTRIES || []).map((x) => x.c.id));

  EXT.recordPassportVisit = function (iso, kind) {
    if (!iso) return;
    const p = EXT.getPassport();
    const cur = p.countries[iso] || { born: 0, lived: 0, visited: 0, penpal: 0, lastYr: 0 };
    if (kind === "born" && !cur._bornThisLife) {
      cur.born = (cur.born || 0) + 1;
    } else if (kind === "visited") {
      cur.visited = (cur.visited || 0) + 1;
    } else if (kind === "penpal") {
      cur.penpal = (cur.penpal || 0) + 1;
    } else {
      cur.lived = Math.max(cur.lived || 0, 1);
    }
    cur.lastYr = typeof calYr === "function" ? calYr() : 2026;
    p.countries[iso] = cur;

    if (typeof DISH !== "undefined" && DISH[iso] && !p.dishes.includes(iso)) {
      p.dishes.push(iso);
    }
    if (typeof FEST_C !== "undefined" && FEST_C[iso] && !p.fests.includes(iso)) {
      p.fests.push(iso);
    }
    lsWrite(K_PASSPORT, p);

    if (NEW_SET.has(iso)) EXT.unlockBadge("new_frontier");
    const count = Object.keys(p.countries).length;
    if (count >= 5) EXT.unlockBadge("five_nations");
    if (count >= 20) EXT.unlockBadge("twenty_nations");
  };

  // === DYNASTY / BLOODLINE MODE ===
  EXT.getDynasty = function () {
    return lsRead(K_DYNASTY, { activeId: null, trees: [] });
  };

  EXT.recordGeneration = function (deathState) {
    if (!deathState || deathState.replay || deathState.isComp) return;
    const d = EXT.getDynasty();
    const meta = (deathState.flags && deathState.flags.ext && deathState.flags.ext.dynastyMeta) || null;
    const legacy = EXT.extractLegacyPackage ? EXT.extractLegacyPackage(deathState) : null;
    const entry = {
      name: (deathState.name && deathState.name.full) || "?",
      born: deathState.born,
      diedIn: deathState.cur,
      age: deathState.age,
      job: deathState.job || "",
      money: Math.round(deathState.money || 0),
      house: Math.round(deathState.house || 0),
      kids: Array.isArray(deathState.kids) ? deathState.kids.length : 0,
      yr: typeof calYr === "function" ? calYr() : 2026,
      cause: (deathState.deathAt && deathState.deathAt.label) || "",
      legacy
    };
    if (meta && meta.treeId) {
      const tree = d.trees.find((t) => t.id === meta.treeId);
      if (tree) {
        tree.gens.push(entry);
        d.activeId = tree.id;
        lsWrite(K_DYNASTY, d);
        if (tree.gens.length >= 2) EXT.unlockBadge("dynasty_gen2");
        if (tree.gens.length >= 5) EXT.unlockBadge("dynasty_gen5");
        return;
      }
    }
    const newId = "dyn_" + Date.now().toString(36);
    d.trees.unshift({ id: newId, surname: entry.name.split(" ").slice(-1)[0] || entry.name, gens: [entry] });
    d.trees = d.trees.slice(0, 20);
    d.activeId = newId;
    lsWrite(K_DYNASTY, d);
  };

  EXT.startHeirLife = function () {
    if (typeof S === "undefined" || !S || !S.deathAt || typeof newLife !== "function") return false;
    const d = EXT.getDynasty();
    const tree = d.trees.find((t) => t.id === d.activeId) || d.trees[0];
    if (!tree) return false;

    const lastGen = tree.gens[tree.gens.length - 1] || {};
    const parentCur = S.cur || lastGen.diedIn || S.born;
    const parentBorn = S.born || lastGen.born || parentCur;
    const parentMoney = Math.max(0, Math.round(S.money || 0));
    const parentName = (S.name && S.name.full) || lastGen.name || "";
    const genNum = tree.gens.length + 1;
    const heirYr = Math.min(2095, Math.max(1930, (typeof calYr === "function" ? calYr() : 2026) - Math.min(28, Math.max(0, Math.round(S.age * 0.35)))));
    const legacy = (EXT.extractLegacyPackage && S.name ? EXT.extractLegacyPackage(S) : null) || lastGen.legacy || {
      parentName,
      ancestralIso: parentBorn,
      residenceIso: parentCur,
      wasDiaspora: parentBorn !== parentCur,
      enterprise: null,
      heirloom: "family_ledger",
      cashInheritance: Math.round(parentMoney * 0.45),
      homeInheritance: Math.round(Math.max(0, S.house || 0) * 0.55),
      familyDebt: 0
    };
    const inheritance = legacy.cashInheritance || 0;

    // Start new life in parent's residence country
    const eraMode = heirYr < 2025 ? "past" : heirYr > 2026 ? "future" : "now";
    if (typeof setRng === "function") setRng(Math.random);
    const boot = () => {
      S = newLife("birth", 60, parentCur, { era: eraMode, by: heirYr });
      S.flags = S.flags || {};
      S.flags.ext = S.flags.ext || {};
      S.flags.ext.dynastyMeta = { treeId: tree.id, gen: genNum, parentName, parentBorn, inheritance };
      if (EXT.applyDynasty2Legacy) {
        EXT.applyDynasty2Legacy(S, legacy);
      } else if (inheritance > 0) {
        S.money = (S.money || 0) + inheritance;
      }
      if (typeof log === "function") {
        const entSpec = legacy.enterprise && EXT.ENTERPRISE_LABELS && EXT.ENTERPRISE_LABELS[legacy.enterprise];
        const hrlSpec = legacy.heirloom && EXT.HEIRLOOM_LABELS && EXT.HEIRLOOM_LABELS[legacy.heirloom];
        const extras = [];
        if (inheritance > 0 || (legacy.homeInheritance || 0) > 0) extras.push(EXT.t("tài sản & mái nhà", "assets & family equity"));
        if (entSpec) extras.push(EXT.t(entSpec.vi, entSpec.en));
        if (hrlSpec) extras.push(EXT.t(hrlSpec.vi, hrlSpec.en));
        if (legacy.wasDiaspora) extras.push(EXT.fmt("dòng máu viễn xứ từ {0}", "diaspora roots from {0}", (typeof COUNTRY_T !== "undefined" && COUNTRY_T[parentBorn]) || parentBorn));
        log(
          EXT.fmt(
            "🌳 Gia phả Đời thứ {0}: Bạn sinh ra là hậu duệ của {1} tại {2}{3}.",
            "🌳 Dynasty Gen {0}: Born as the heir of {1} in {2}{3}.",
            genNum,
            parentName,
            (typeof COUNTRY_T !== "undefined" && COUNTRY_T[parentCur]) || parentCur,
            extras.length ? " (" + EXT.t("kế thừa ", "inheriting ") + extras.join(", ") + ")" : ""
          ),
          "big"
        );
      }
      if (typeof UI !== "undefined") {
        UI.view = "life";
        if (typeof render === "function") render();
      }
    };

    if (eraMode !== "now" && typeof eraLoad === "function") {
      eraLoad().then(boot, boot);
    } else {
      boot();
    }
    return true;
  };

  // === DETERMINISTIC SEED & WHAT-IF BRANCHING ===
  EXT.currentSeed = null;
  EXT.snapshots = [];

  EXT.dailySeedCode = function () {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return "1IN8B-" + y + m + d;
  };

  EXT.startSeededLife = function (seedStr, forcedIso, eraOpt) {
    if (typeof newLife !== "function") return false;
    const cleanSeed = String(seedStr || EXT.dailySeedCode()).trim();
    EXT.currentSeed = cleanSeed;
    EXT.snapshots = [];
    if (typeof setRng === "function" && typeof seedRng === "function") {
      setRng(seedRng(cleanSeed));
    }
    const iso = forcedIso && typeof CBY !== "undefined" && CBY[forcedIso] ? forcedIso : undefined;
    const opts = eraOpt || {};
    const run = () => {
      S = newLife("birth", 60, iso, opts);
      S.flags = S.flags || {};
      S.flags.ext = S.flags.ext || {};
      S.flags.ext.seed = cleanSeed;
      if (typeof log === "function") {
        log(
          EXT.fmt("🔀 Khởi đầu với mã Seed: {0}", "🔀 Started with Seed: {0}", cleanSeed),
          "note"
        );
      }
      if (typeof UI !== "undefined") {
        UI.view = "life";
        if (typeof render === "function") render();
      }
    };
    if (opts.era && opts.era !== "now" && typeof eraLoad === "function") {
      eraLoad().then(run, run);
    } else {
      run();
    }
    return true;
  };

  EXT.REGIONAL_PACKS = {
    pacific: {
      vi: "Đảo quốc Thái Bình Dương (12 vùng)",
      en: "Pacific Islands Pack (12 nations)",
      list: ["TUV", "KIR", "MHL", "PLW", "NRU", "FSM", "WSM", "TON", "VUT", "FJI", "PYF", "NCL"]
    },
    micro_eu: {
      vi: "Tiểu quốc & Bắc Âu (8 vùng)",
      en: "European Microstates & Arctic (8 nations)",
      list: ["ISL", "MCO", "AND", "LIE", "SMR", "VAT", "GRL", "FRO"]
    },
    caribbean: {
      vi: "Quần đảo Caribe & Đại Tây Dương (10 vùng)",
      en: "Caribbean & Atlantic Pack (10 nations)",
      list: ["BHS", "BRB", "BLZ", "ATG", "DMA", "GRD", "KNA", "LCA", "VCT", "BMU"]
    },
    new33: {
      vi: "Ngẫu nhiên trong 33 Quốc gia Mới",
      en: "Random among all 33 New Nations",
      list: (EXT.NEW_COUNTRIES || []).map((x) => x.c.id)
    }
  };

  EXT.startRegionalPack = function (packKey) {
    const pack = EXT.REGIONAL_PACKS[packKey];
    if (!pack || !pack.list.length) return false;
    const iso = pack.list[Math.floor(Math.random() * pack.list.length)];
    return EXT.startSeededLife("PACK-" + packKey.toUpperCase() + "-" + Math.floor(Math.random() * 9000 + 1000), iso, {});
  };

  EXT.captureSnapshot = function (manual) {
    if (typeof S === "undefined" || !S || S.deathAt || S.replay) return false;
    try {
      const clone = JSON.parse(JSON.stringify(S));
      const snap = {
        age: S.age,
        yr: typeof calYr === "function" ? calYr() : 2026,
        iso: S.cur,
        job: S.job || "",
        money: Math.round(S.money || 0),
        manual: !!manual,
        state: clone
      };
      EXT.snapshots = EXT.snapshots.filter((x) => x.age !== S.age);
      EXT.snapshots.push(snap);
      EXT.snapshots.sort((a, b) => a.age - b.age);
      if (EXT.snapshots.length > 10) EXT.snapshots.shift();
      return true;
    } catch (_) {
      return false;
    }
  };

  EXT.branchFromSnapshot = function (age) {
    const snap = EXT.snapshots.find((x) => x.age === age);
    if (!snap || typeof S === "undefined") return false;
    // Save current timeline summary for comparison
    const history = lsRead(K_WHATIF, []);
    if (S && S.name) {
      history.unshift({
        name: S.name.full,
        fromAge: age,
        endAge: S.age,
        iso: S.cur,
        money: Math.round(S.money || 0),
        happy: S.st ? Math.round(S.st.h) : 0,
        at: Date.now()
      });
      lsWrite(K_WHATIF, history.slice(0, 12));
    }
    if (typeof setRng === "function") setRng(Math.random);
    S = JSON.parse(JSON.stringify(snap.state));
    S.deathAt = null;
    S.phase = "live";
    S.pending = null;
    S.queue = [];
    if (typeof log === "function") {
      log(
        EXT.fmt("🔀 Rẽ nhánh What-If từ năm {0} tuổi — mọi ngã rẽ từ đây sẽ đi theo hướng mới!", "🔀 Branched What-If from age {0} — everything from here unfolds anew!", age),
        "big"
      );
    }
    if (typeof planYear === "function") planYear();
    if (typeof UI !== "undefined") {
      UI.view = "life";
      if (typeof render === "function") render();
    }
    return true;
  };

  EXT.getWhatIfHistory = function () {
    return lsRead(K_WHATIF, []);
  };

  // === OFFLINE WORLD PULSE (Replaces dead /api/show ON AIR when offline) ===
  const PULSE_PEERS = [
    { iso: "ISL", name: "Sigrún", city: "Reykjavík" },
    { iso: "TUV", name: "Tafao", city: "Funafuti" },
    { iso: "BRN", name: "Aiman", city: "Bandar Seri Begawan" },
    { iso: "BRA", name: "Mateus", city: "Recife" },
    { iso: "KEN", name: "Amina", city: "Nairobi" },
    { iso: "JPN", name: "Haruto", city: "Kanazawa" },
    { iso: "MCO", name: "Camille", city: "Monte-Carlo" },
    { iso: "VNM", name: "Minh", city: "Đà Nẵng" }
  ];

  EXT.getWorldPulse = function () {
    const age = (typeof S !== "undefined" && S) ? S.age : 0;
    const yr = typeof calYr === "function" ? calYr() : 2026;
    const meIso = (typeof S !== "undefined" && S) ? S.cur : "";
    const peers = PULSE_PEERS.filter((p) => p.iso !== meIso).slice(0, 6);
    return peers.map((p, idx) => {
      const c = (typeof CBY !== "undefined" && CBY[p.iso]) || { le: 75, ppp: 15000 };
      const cName = (typeof COUNTRY_T !== "undefined" && COUNTRY_T[p.iso]) || p.iso;
      const alive = age < Math.round(c.le + ((idx % 3) - 1) * 4);
      let status;
      if (!alive) {
        status = EXT.t("Đã khép lại cuộc đời", "Life concluded");
      } else if (age < 6) {
        status = EXT.t("Đang lớn lên bên gia đình", "Growing up at home");
      } else if (age < 18) {
        status = EXT.t("Đang đi học cùng bạn bè", "Attending local school");
      } else if (age < 26) {
        status = EXT.t("Bước vào tuổi trưởng thành & chọn nghề", "Starting adulthood & work");
      } else if (age < 62) {
        status = EXT.t("Đang mưu sinh & chăm lo gia đình", "Working & supporting family");
      } else {
        status = EXT.t("Tận hưởng tuổi già bên cộng đồng", "Living through elder years");
      }
      return { name: p.name, city: p.city, iso: p.iso, country: cName, age, yr, alive, status };
    });
  };

  // === ODDS & DATA INSPECTOR ===
  EXT.oddsLog = [];
  EXT.recordOdd = function (key, label, prob, pick) {
    EXT.oddsLog.unshift({
      age: (typeof S !== "undefined" && S) ? S.age : 0,
      yr: typeof calYr === "function" ? calYr() : 2026,
      label,
      pct: Math.round(prob * 1000) / 10,
      pick: pick || ""
    });
    if (EXT.oddsLog.length > 30) EXT.oddsLog.pop();
  };

  EXT.getCurrentOddsSnapshot = function () {
    if (typeof S === "undefined" || !S || typeof C !== "function") return null;
    const c = C();
    return {
      country: (typeof COUNTRY_T !== "undefined" && COUNTRY_T[c.id]) || c.id,
      iso: c.id,
      yr: typeof calYr === "function" ? calYr() : 2026,
      le: Math.round(c.le * 10) / 10,
      ppp: Math.round(c.ppp),
      u5: c.u5,
      net: c.net,
      ter: c.ter,
      urb: c.urb,
      hom: c.hom,
      isNewNation: NEW_SET.has(c.id)
    };
  };

  // === PROCEDURAL WEBAUDIO AMBIENT SOUNDSCAPE (Zero MP3 assets) ===
  EXT.audio = {
    on: false,
    ctx: null,
    node: null,
    gain: null,
    toggle: function () {
      if (this.on) {
        this.stop();
      } else {
        this.start();
      }
      return this.on;
    },
    start: function () {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!this.ctx) this.ctx = new AC();
        if (this.ctx.state === "suspended") this.ctx.resume();
        const sr = this.ctx.sampleRate;
        const buf = this.ctx.createBuffer(1, sr * 3, sr);
        const data = buf.getChannelData(0);
        // Pink-ish soft filtered noise (ocean/rain ambience)
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < data.length; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + w * 0.029;
          b1 = 0.985 * b1 + w * 0.032;
          b2 = 0.950 * b2 + w * 0.048;
          data[i] = (b0 + b1 + b2) * 0.25;
        }
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        const curIso = (typeof S !== "undefined" && S) ? S.cur : "";
        const isIsland = NEW_SET.has(curIso) || ["JPN", "IDN", "PHL", "MDV", "FJI"].includes(curIso);
        filter.frequency.value = isIsland ? 420 : 620;
        const gain = this.ctx.createGain();
        gain.gain.value = 0.08;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        src.start();
        this.node = src;
        this.gain = gain;
        this.on = true;
      } catch (_) {
        this.on = false;
      }
    },
    stop: function () {
      try {
        if (this.node) this.node.stop();
      } catch (_) {}
      this.node = null;
      this.on = false;
    }
  };

  // === FULL OFFLINE JSON BACKUP / RESTORE ===
  EXT.exportBackup = function () {
    const dump = { app: "1in8b-expanded", exportedAt: new Date().toISOString(), keys: {} };
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("one8b")) {
          dump.keys[k] = localStorage.getItem(k);
        }
      }
    } catch (_) {}
    const json = JSON.stringify(dump, null, 2);
    const fname = "1in8b-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    if (window.AndroidBackup && typeof window.AndroidBackup.saveJson === "function") {
      window.AndroidBackup.saveJson(fname, json);
      return true;
    }
    try {
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return true;
    } catch (_) {
      return false;
    }
  };

  EXT.importBackup = function (jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed.keys !== "object") throw new Error("Invalid backup format");
    let count = 0;
    for (const k of Object.keys(parsed.keys)) {
      if (k.startsWith("one8b") && typeof parsed.keys[k] === "string") {
        localStorage.setItem(k, parsed.keys[k]);
        count++;
      }
    }
    return count;
  };

  // === CORE ENGINE PATCHING (ONLY WHEN EXPANDED MODE IS ENABLED) ===
  EXT.patchEra = function () {
    if (typeof ERA === "undefined" || !ERA || !ERA.C) return;
    for (const item of EXT.NEW_COUNTRIES || []) {
      const id = item.c.id;
      if (!ERA.C[id]) {
        ERA.C[id] = EXT.buildEraCurve(item.c);
      }
    }
  };

  EXT.applyPatches = function () {
    if (!EXT.isEnabled()) return { enabled: false, countries: typeof COUNTRIES !== "undefined" ? COUNTRIES.length : 0 };
    if (EXT._patched) return { enabled: true, countries: COUNTRIES.length };
    EXT._patched = true;

    // 1. Inject all 33 new countries & territories
    if (typeof COUNTRIES !== "undefined" && typeof CBY !== "undefined") {
      for (const item of EXT.NEW_COUNTRIES || []) {
        const c = item.c;
        if (!CBY[c.id]) {
          COUNTRIES.push(c);
          CBY[c.id] = c;
        }
        const localName = EXT.regionName(c.id, item.vi, item.en);
        if (typeof COUNTRY_T !== "undefined" && !COUNTRY_T[c.id]) COUNTRY_T[c.id] = localName;
        if (typeof CITIES_T !== "undefined" && !CITIES_T[c.id]) CITIES_T[c.id] = item.cities;
        if (typeof CITIES !== "undefined" && !CITIES[c.id]) CITIES[c.id] = item.cities;
        if (typeof LANG_OF !== "undefined" && !LANG_OF[c.id]) LANG_OF[c.id] = item.lang;
        if (typeof CAL !== "undefined" && CAL[c.id] == null) CAL[c.id] = 1.0;
        if (typeof PCAL !== "undefined" && PCAL[c.id] == null) PCAL[c.id] = 1.0;
        if (typeof L45 !== "undefined" && L45[c.id] == null) L45[c.id] = Math.max(0.4, Math.round(c.u5 * 0.18 * 10) / 10);
        if (typeof SUIC !== "undefined" && !SUIC[c.id]) SUIC[c.id] = [10.5, 3.2, [1.0, 1.0, 1.0, 1.0, 1.0]];
        if (typeof AIR !== "undefined" && !AIR[c.id]) AIR[c.id] = [[12, 12, 11, 11], [10, 10, 10, 10]];
        if (typeof FUEL !== "undefined" && !FUEL[c.id]) {
          const clean = c.ppp > 20000 ? 99 : c.ppp > 8000 ? 85 : 55;
          FUEL[c.id] = [[clean, clean, clean, clean, clean, clean], [Math.max(10, clean - 15), Math.max(15, clean - 10), Math.max(20, clean - 5), clean, clean, clean]];
        }
        if (typeof DISH !== "undefined" && !DISH[c.id]) DISH[c.id] = EXT.t(item.dish[0], item.dish[1]);
        if (typeof FEST_C !== "undefined" && !FEST_C[c.id]) FEST_C[c.id] = EXT.t(item.fest[0], item.fest[1]);
        if (typeof PLACE_DAY !== "undefined" && !PLACE_DAY[c.id]) PLACE_DAY[c.id] = item.days.slice();
      }
    }

    // 2. Fill all 67 missing DISH, 153 missing FEST_C, and 147 missing PLACE_DAY for existing 177 countries
    if (typeof DISH !== "undefined" && EXT.EXTRA_DISH) {
      for (const [iso, pair] of Object.entries(EXT.EXTRA_DISH)) {
        if (!DISH[iso]) DISH[iso] = EXT.t(pair[0], pair[1]);
      }
    }
    if (typeof FEST_C !== "undefined" && EXT.EXTRA_FEST) {
      for (const [iso, pair] of Object.entries(EXT.EXTRA_FEST)) {
        if (!FEST_C[iso]) FEST_C[iso] = EXT.t(pair[0], pair[1]);
      }
    }
    if (typeof PLACE_DAY !== "undefined" && typeof COUNTRIES !== "undefined" && EXT.buildCultureDaysFor) {
      for (const c of COUNTRIES) {
        if (!PLACE_DAY[c.id] || PLACE_DAY[c.id].length === 0) {
          const dishStr = (typeof DISH !== "undefined" && DISH[c.id]) || EXT.t("món ăn truyền thống", "a local dish");
          const festStr = (typeof FEST_C !== "undefined" && FEST_C[c.id]) || EXT.t("ngày hội địa phương", "the local festival");
          PLACE_DAY[c.id] = EXT.buildCultureDaysFor(c.id, c, dishStr, festStr);
        }
      }
    }

    // 3. Inject 5 new careers into JOBS
    if (typeof JOBS !== "undefined" && EXT.NEW_JOBS) {
      for (const [id, spec] of Object.entries(EXT.NEW_JOBS)) {
        if (!JOBS[id]) {
          JOBS[id] = {
            n: spec.def.n(),
            s: spec.def.s,
            e: spec.def.e,
            lo: spec.def.lo,
            hi: spec.def.hi,
            u: spec.def.u
          };
        }
      }
    }

    // 4. Merge ARC_DECISIONS + MEGA_DECISIONS and inject all new interactive decisions into DEC
    if (EXT.ARC_DECISIONS) {
      EXT.NEW_DECISIONS = Object.assign({}, EXT.NEW_DECISIONS || {}, EXT.ARC_DECISIONS);
    }
    if (EXT.MEGA_DECISIONS) {
      EXT.NEW_DECISIONS = Object.assign({}, EXT.NEW_DECISIONS || {}, EXT.MEGA_DECISIONS);
    }
    if (typeof DEC !== "undefined" && EXT.NEW_DECISIONS) {
      for (const [id, def] of Object.entries(EXT.NEW_DECISIONS)) {
        if (!DEC[id]) DEC[id] = def;
      }
    }

    // 4b. Inject 100 Layer-1 feed events into BOTH EVENTS & EVMAP + EV_BOOK ledger labels
    if (typeof EVENTS !== "undefined" && Array.isArray(EVENTS) && Array.isArray(EXT.FEED_EVENTS)) {
      const hasMap = typeof EVMAP !== "undefined" && EVMAP;
      const existing = new Set(EVENTS.map((e) => e && e.id));
      for (const fe of EXT.FEED_EVENTS) {
        if (fe && fe.id && !existing.has(fe.id)) {
          EVENTS.push(fe);
          existing.add(fe.id);
        }
        if (hasMap && fe && fe.id && !EVMAP[fe.id]) {
          EVMAP[fe.id] = fe;
        }
      }
    }
    if (typeof EV_BOOK !== "undefined" && EV_BOOK && EXT.EV_BOOK_LABELS) {
      for (const [k, v] of Object.entries(EXT.EV_BOOK_LABELS)) {
        if (!EV_BOOK[k]) EV_BOOK[k] = v;
      }
    }

    // 5. Patch ERA now if loaded, and wrap eraLoad() for lazy Past/Future loads
    EXT.patchEra();
    if (typeof eraLoad === "function" && !eraLoad._extWrapped) {
      const origEraLoad = eraLoad;
      eraLoad = function () {
        return origEraLoad.apply(this, arguments).then((res) => {
          EXT.patchEra();
          if (EXT.syncEraWorldScale) EXT.syncEraWorldScale();
          return res;
        });
      };
      eraLoad._extWrapped = true;
    }

    // 5b. Initialize Rust/JS World Stat Engine (Normal / Shuffle / Dynamic)
    if (EXT.initWorldEngine) {
      EXT.initWorldEngine();
      if (EXT.applyWorldMode) {
        EXT.applyWorldMode(EXT.getWorldMode());
      }
    }

    // 6. Wrap HOOK.year and HOOK.death cleanly without breaking vanilla listeners
    if (typeof HOOK !== "undefined" && !HOOK._extWrapped) {
      const origYear = HOOK.year;
      HOOK.year = function () {
        const out = origYear ? origYear.apply(this, arguments) : undefined;
        try {
          if (typeof S === "undefined" || !S || S.isComp || S.replay || S.deathAt) {
            return out;
          }
          const yr = typeof calYr === "function" ? calYr() : 2026;
          if ([15, 18, 22, 30, 40, 50].includes(S.age)) {
            EXT.captureSnapshot(false);
          }
          if (EXT.getWorldMode && EXT.getWorldMode() === "dynamic" && EXT.stepDynamicWorld) {
            EXT.stepDynamicWorld(yr);
            S.flags = S.flags || {};
            S.flags.ext = S.flags.ext || {};
            S.flags.ext.dynYears = (S.flags.ext.dynYears || 0) + 1;
            if (S.flags.ext.dynYears >= 10) EXT.unlockBadge("world_shaper");
          } else if (EXT.stepMacroEconomy) {
            EXT.stepMacroEconomy(yr);
          }
          if (EXT.tickLifeProject) EXT.tickLifeProject();
          if (EXT.onExpandedYear) EXT.onExpandedYear();
          if (EXT.scheduleDenseSecondPass) EXT.scheduleDenseSecondPass();
          if (EXT.refreshToolbar) EXT.refreshToolbar();
        } catch (err) {
          console.warn("[1in8b-ext] year hook:", err);
        }
        return out;
      };
      EXT._wrappedYearHook = HOOK.year;

      const origDeath = HOOK.death;
      HOOK.death = function () {
        const out = origDeath ? origDeath.apply(this, arguments) : undefined;
        try {
          if (typeof S !== "undefined" && S && !S.isComp && !S.replay) {
            EXT.recordGeneration(S);
            if (EXT.recordBiographyOnDeath) EXT.recordBiographyOnDeath(S);
            if (EXT.onDeathUI) EXT.onDeathUI();
          }
        } catch (err) {
          console.warn("[1in8b-ext] death hook:", err);
        }
        return out;
      };
      HOOK._extWrapped = true;
    }

    return { enabled: true, countries: typeof COUNTRIES !== "undefined" ? COUNTRIES.length : 0 };
  };

  // Auto-apply immediately when loaded right after the main bundle
  if (typeof window !== "undefined") {
    try {
      EXT.applyPatches();
    } catch (e) {
      console.warn("[1in8b-ext] boot patch error:", e);
    }
  }
})();
