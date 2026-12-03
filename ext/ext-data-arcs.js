/* 1in8b Expanded Edition — Small-Scale Conflict Arc (Option 1), 6 Multi-Year Story Arcs, and Context-Aware Events */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  EXT.EXTRA_BADGES = {
    border_survivor: { icon: "🕊️", vi: "Vượt qua Khói lửa", en: "Through the Crossfire" },
    craft_founder: { icon: "🛠️", vi: "Người gây dựng Cơ nghiệp", en: "Workshop Founder" },
    world_shaper: { icon: "🌐", vi: "Chứng nhân Thế giới Biến động", en: "Dynamic World Witness" }
  };

  // Real fragile / border-flashpoint nations (Normal mode realism guard)
  const REAL_BORDER_FRAGILE = new Set([
    "MMR", "SDN", "SSD", "SOM", "COD", "CAF", "MLI", "BFA", "NER", "ETH",
    "YEM", "SYR", "LBN", "IRQ", "AFG", "PAK", "UKR", "HTI", "COL", "NGA",
    "MOZ", "CMR", "TCD", "LBY"
  ]);

  const BORDER_NEIGHBORS = {
    VNM: ["THA", "KHM", "LAO", "MYS", "CHN"],
    MMR: ["THA", "MYS", "IND", "BGD"],
    SDN: ["EGY", "ETH", "KEN", "SAU"],
    SSD: ["KEN", "UGA", "ETH"],
    SOM: ["KEN", "ETH", "DJI"],
    COD: ["RWA", "UGA", "ZMB", "TZA", "COG"],
    CAF: ["CMR", "COG", "GAB"],
    MLI: ["SEN", "CIV", "GHA", "MAR"],
    BFA: ["GHA", "CIV", "TGO", "BEN"],
    NER: ["BEN", "NGA", "DZA", "TUN"],
    ETH: ["KEN", "DJI", "UGA"],
    YEM: ["OMN", "SAU", "DJI", "JOR"],
    SYR: ["JOR", "TUR", "DEU", "SWE"],
    LBN: ["CYP", "JOR", "TUR", "FRA"],
    IRQ: ["JOR", "TUR", "ARE", "KWT"],
    AFG: ["UZB", "TJK", "IRN", "TUR"],
    PAK: ["ARE", "OMN", "TUR", "MYS"],
    UKR: ["POL", "ROU", "DEU", "CZE", "SVK"],
    HTI: ["DOM", "JAM", "BHS", "CAN"],
    COL: ["ECU", "PER", "PAN", "ESP", "CHL"],
    NGA: ["GHA", "BEN", "CMR", "ZAF"],
    MOZ: ["ZAF", "ZWE", "MWI", "TZA"],
    CMR: ["GAB", "GHA", "GNQ"],
    TCD: ["CMR", "TUN", "EGY"],
    LBY: ["TUN", "EGY", "ITA"],
    KHM: ["THA", "VNM", "MYS"],
    LAO: ["THA", "VNM", "CHN"],
    BIH: ["HRV", "AUT", "DEU", "SVN"],
    SRB: ["HUN", "AUT", "DEU", "GRC"],
    HRV: ["SVN", "AUT", "DEU"],
    RWA: ["UGA", "TZA", "KEN"],
    BDI: ["TZA", "RWA", "UGA"],
    LKA: ["IND", "MYS", "SGP", "GBR"],
    DZA: ["TUN", "MAR", "FRA", "ESP"]
  };

  function isHistoricalConflictEra(iso, yr) {
    if (iso === "VNM" && yr >= 1945 && yr <= 1989) return true;
    if (iso === "KHM" && yr >= 1970 && yr <= 1991) return true;
    if (iso === "LAO" && yr >= 1960 && yr <= 1975) return true;
    if ((iso === "BIH" || iso === "SRB" || iso === "HRV") && yr >= 1991 && yr <= 1999) return true;
    if ((iso === "RWA" || iso === "BDI") && yr >= 1990 && yr <= 2000) return true;
    if (iso === "LKA" && yr >= 1983 && yr <= 2009) return true;
    if (iso === "DZA" && yr >= 1991 && yr <= 2001) return true;
    return false;
  }

  function getYr() {
    return typeof calYr === "function" ? calYr() : 2026;
  }

  function getCurCountry() {
    return typeof C === "function" ? C() : (typeof CBY !== "undefined" && S ? CBY[S.cur] : null);
  }

  function getCountryName(iso) {
    try {
      if (typeof COUNTRY_T !== "undefined" && COUNTRY_T[iso]) return COUNTRY_T[iso];
      if (typeof CBY !== "undefined" && CBY[iso]) return CBY[iso].ko || iso;
    } catch (_) {}
    return iso;
  }

  function safeEff(delta) {
    if (typeof eff === "function") eff(delta);
  }

  function safeLog(text, cls, fact) {
    if (typeof log === "function") log(text, cls || "ev", fact);
  }

  function safeIncome(frac) {
    try {
      if (typeof incomeAt === "function" && typeof C === "function") {
        return Math.max(200, Math.round(incomeAt(C(), frac || 0.5)));
      }
    } catch (_) {}
    return 1600;
  }

  function clampVal(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function rollP(p) {
    return typeof chance === "function" ? chance(p) : Math.random() < p;
  }

  function flags() {
    if (typeof S === "undefined" || !S) return {};
    if (!S.flags) S.flags = {};
    if (!S.flags.ext) S.flags.ext = {};
    return S.flags.ext;
  }

  function arcs() {
    const f = flags();
    if (!f.arcs) f.arcs = {};
    return f.arcs;
  }

  function cityNameFor(iso) {
    try {
      if (typeof cityOf === "function" && typeof CBY !== "undefined" && CBY[iso]) {
        return cityOf(CBY[iso]);
      }
      if (typeof CITIES_T !== "undefined" && CITIES_T[iso]) {
        return String(CITIES_T[iso]).split(",")[0].trim();
      }
    } catch (_) {}
    return iso;
  }

  // Option 1: World-Mode-Aware Local Conflict Gating
  EXT.canTriggerLocalConflict = function (c, yr) {
    if (EXT.isConflictEnabled && !EXT.isConflictEnabled()) return false;
    if (typeof SOFT_ON !== "undefined" && SOFT_ON) return false;
    if (typeof S === "undefined" || !S || S.war || S.deathAt || S.replay || S.isComp) return false;
    if (S.age < 16 || S.age > 68 || S.job === "prison") return false;
    const f = flags();
    if (f.conflict) return false;
    if (!c) return false;

    const wm = EXT.getWorldMode ? EXT.getWorldMode() : "normal";
    if (wm === "normal") {
      return (c.war > 0) || REAL_BORDER_FRAGILE.has(c.id) || isHistoricalConflictEra(c.id, yr);
    }
    if (wm === "shuffle") {
      return (c._extInstability || 0) >= 0.58;
    }
    // dynamic mode
    return !!c._extConflictActive || (c._extInstability || 0) >= 0.65;
  };

  EXT.pickSafeHaven = function (fromIso) {
    if (typeof CBY === "undefined") return "ISL";
    const candidates = [];
    if (BORDER_NEIGHBORS[fromIso]) {
      for (const iso of BORDER_NEIGHBORS[fromIso]) {
        if (iso !== fromIso && CBY[iso]) candidates.push(CBY[iso]);
      }
    }
    const fromC = CBY[fromIso];
    if (fromC && fromC.mig) {
      for (const raw of String(fromC.mig).split(",")) {
        const iso = raw.trim();
        if (iso && iso !== fromIso && CBY[iso] && !candidates.some((x) => x.id === iso)) {
          candidates.push(CBY[iso]);
        }
      }
    }
    const calm = candidates.filter((x) => !x._extConflictActive && (!x.war || x.war === 0));
    if (calm.length) {
      calm.sort((a, b) => (a._extInstability || 0) - (b._extInstability || 0));
      return calm[0].id;
    }
    if (candidates.length) return candidates[0].id;

    if (typeof COUNTRIES !== "undefined" && COUNTRIES.length) {
      const sameReg = COUNTRIES.filter((x) => x.id !== fromIso && fromC && x.p === fromC.p && !x._extConflictActive);
      const pool = sameReg.length ? sameReg : COUNTRIES.filter((x) => x.id !== fromIso);
      if (pool.length) {
        pool.sort((a, b) => (a._extInstability || 0) - (b._extInstability || 0));
        return pool[0].id;
      }
    }
    return fromIso === "ISL" ? "NOR" : "ISL";
  };

  // === MULTI-YEAR STORY ARC DECISIONS ===
  EXT.ARC_DECISIONS = {
    // --- ARC 1: SMALL-SCALE LOCAL CONFLICT (CROSS BORDER vs STAY) ---
    ext_conf_outbreak: {
      ok: () => EXT.canTriggerLocalConflict(getCurCountry(), getYr()),
      build: (p) => {
        const havenIso = (p && p.havenIso) || EXT.pickSafeHaven(S.cur);
        const havenName = getCountryName(havenIso);
        const curName = getCountryName(S.cur);
        const hl = (S.st && S.st.hl) || 70;
        const fleeP = clampVal(0.58 + (hl - 50) * 0.002 + ((S.money || 0) > safeIncome(0.5) ? 0.14 : 0), 0.42, 0.88);
        return {
          title: EXT.t("Xung đột Cục bộ Bùng phát quanh Vùng bạn Sống", "Local Hostilities Erupt Near Home"),
          body: EXT.fmt(
            "Giao tranh quy mô nhỏ bất ngờ lan tới khu vực quanh nhà bạn tại {0}. Lệnh giới nghiêm ban đêm được ban bố, điện nước chập chờn và tin đồn sắp đóng cửa khẩu lan nhanh. Gia đình bạn phải quyết định ngay trong tuần này.",
            "Small-scale fighting has reached the districts around your home in {0}. Curfews are in force, power and supplies are erratic, and rumors say border crossings may close soon. You have days to choose.",
            curName
          ),
          fact: EXT.t(
            "Theo UNHCR, phần lớn người phải rời bỏ nhà cửa do xung đột cục bộ di chuyển trước tiên sang các quốc gia láng giềng gần nhất và thường đối mặt với lựa chọn khó khăn giữa mưu sinh nơi đất khách hay bám trụ quê nhà.",
            "UNHCR data shows most people displaced by localized conflicts flee first to neighboring countries, balancing border risks and lost livelihoods against severe hardship if they remain."
          ),
          choices: [
            {
              k: "flee",
              label: EXT.fmt("Tìm đường vượt biên sang {0} tránh chiến sự", "Cross the border to safety in {0}", havenName),
              sub: EXT.fmt("Tốn phần lớn tiền tích lũy · Xác suất qua chốt ~{0}%", "Spends most savings · Crossing odds ~{0}%", Math.round(fleeP * 100))
            },
            {
              k: "stay",
              label: EXT.t("Ở lại giữ nhà và nương tựa hàng xóm", "Stay behind to protect home and neighbors"),
              sub: EXT.t("Chịu 3 năm khó khăn, thiếu thốn & rủi ro sức khỏe", "3 years of scarcity, income loss & health strain")
            }
          ]
        };
      },
      apply: (k, p) => {
        const yr = getYr();
        const f = flags();
        const oldIso = S.cur;
        const havenIso = (p && p.havenIso) || EXT.pickSafeHaven(oldIso);
        const havenName = getCountryName(havenIso);

        if (k === "flee") {
          const hl = (S.st && S.st.hl) || 70;
          const fleeP = clampVal(0.58 + (hl - 50) * 0.002 + ((S.money || 0) > safeIncome(0.5) ? 0.14 : 0), 0.42, 0.88);
          EXT.recordOdd && EXT.recordOdd("conf_cross", EXT.t("Vượt biên tránh chiến sự", "Border crossing in conflict"), fleeP, k);
          const travelCost = Math.round(Math.max(0, (S.money || 0) * 0.55) + safeIncome(0.20));
          safeEff({ money: -Math.min(Math.max(0, S.money || 0), travelCost) });

          if (rollP(fleeP)) {
            S.stats = S.stats || { moves: 0 };
            S.cur = havenIso;
            S.mig = havenIso;
            S.migY = S.age;
            S.migPen = 0.22;
            S.urban = true;
            S.city = cityNameFor(havenIso);
            S.stats.moves = (S.stats.moves || 0) + 1;
            if (S.job && !["student", "retired", "homemaker"].includes(S.job)) {
              S.flags = S.flags || {};
              S.flags.lastJob = S.job;
              S.job = "seeking";
              S.jobY = 0;
            }
            f.conflict = { path: "fled", from: oldIso, host: havenIso, startAge: S.age, startYr: yr, stage: 1 };
            safeEff({ h: -5, hl: -3, so: -6 });
            EXT.recordPassportVisit && EXT.recordPassportVisit(havenIso, "lived");
            EXT.unlockBadge && EXT.unlockBadge("border_survivor");
            return EXT.fmt(
              "Sau nhiều ngày đi vòng qua đường mòn và trạm kiểm soát, bạn đã sang tới {0} với hành lý gọn nhẹ. Bạn mất việc cũ và phải làm lại từ đầu nơi xứ người.",
              "After days navigating checkpoints and back roads, you crossed safely into {0} with one bag. Your old job is gone, and life starts over in a new land.",
              havenName
            );
          }

          f.conflict = { path: "stayed", forced: true, from: oldIso, host: havenIso, startAge: S.age, startYr: yr, yrsLeft: 3, stage: 1 };
          safeEff({ hl: -6, h: -9, so: -2 });
          return EXT.t(
            "Cửa khẩu phong tỏa đột ngột khiến bạn bị chặn lại giữa đường và mất phần lớn tiền lộ phí. Bạn buộc phải quay về quê nhà bám trụ giữa vùng chiến sự căng thẳng.",
            "Sudden checkpoint closures turned you back after losing most of your travel money. You returned home to endure the conflict with your neighborhood."
          );
        }

        f.conflict = { path: "stayed", forced: false, from: oldIso, host: havenIso, startAge: S.age, startYr: yr, yrsLeft: 3, stage: 1 };
        safeEff({ h: -5, so: 4 });
        return EXT.t(
          "Bạn chọn ở lại bên gia đình và hàng xóm, bắt đầu dự trữ nước sạch, gia cố cửa sổ và đối diện những tháng ngày thiếu thốn phía trước.",
          "You chose to stay with family and neighbors, storing clean water, reinforcing windows, and bracing for hard months ahead."
        );
      }
    },

    ext_conf_stay_aid: {
      ok: () => {
        const cf = flags().conflict;
        return !!(cf && cf.path === "stayed" && cf.stage === 1 && S.age >= cf.startAge + 1);
      },
      build: () => ({
        title: EXT.t("Những tháng ngày Bám trụ giữa Vùng Chiến sự", "Enduring Inside the Conflict Zone"),
        body: EXT.t(
          "Điện lưới và hàng hóa vẫn khan hiếm sau nhiều tháng xung đột dai dẳng. Khu phố tổ chức trạm nước sạch và sơ cứu tự quản, nhưng việc ra ngoài ban ngày tiềm ẩn rủi ro đạn lạc.",
          "Supplies and power remain scarce months into the localized fighting. Neighbors are organizing a shared water and first-aid post, though daytime errands carry real danger."
        ),
        choices: [
          { k: "aid", label: EXT.t("Tham gia đội tương trợ nước sạch & y tế cộng đồng", "Volunteer at the neighborhood water & first-aid post"), sub: EXT.t("Gắn kết +8, Hạnh phúc +3, rủi ro sức khỏe -3", "Social +8, Happiness +3, Health -3") },
          { k: "shelter", label: EXT.t("Thu mình bảo toàn gia đình và chia khẩu phần tiết kiệm", "Shelter closely at home and ration carefully"), sub: EXT.t("Giữ sức khỏe +2, tốn ít tiền dự phòng", "Health +2, small reserve spend") }
        ]
      }),
      apply: (k) => {
        const cf = flags().conflict || (flags().conflict = { path: "stayed", from: S.cur, startAge: S.age, yrsLeft: 1, stage: 1 });
        cf.stage = 2;
        if (k === "aid") {
          safeEff({ so: 8, h: 3, hl: -3 });
          return EXT.t(
            "Bạn cùng bà con thay phiên trực máy lọc nước và băng bó cho người bị thương nhẹ; tình nghĩa xóm giềng trong cơn hoạn nạn trở thành chỗ dựa lớn nhất.",
            "You took shifts running the water filter and treating minor injuries; solidarity under fire became your neighborhood's strongest lifeline."
          );
        }
        safeEff({ hl: 2, so: -2, money: -Math.round(safeIncome(0.12)) });
        return EXT.t(
          "Bạn giữ gia đình an toàn sau cánh cửa khóa kín, dè sẻn từng bao gạo và can nước cho tới khi tiếng súng thưa dần.",
          "You kept your household safe behind shuttered windows, stretching rice and water reserves until the shelling eased."
        );
      }
    },

    ext_conf_refugee_rebuild: {
      ok: () => {
        const cf = flags().conflict;
        return !!(cf && cf.path === "fled" && cf.stage === 1 && S.age >= cf.startAge + 2);
      },
      build: () => {
        const cf = flags().conflict || { host: S.cur };
        const hName = getCountryName(cf.host || S.cur);
        return {
          title: EXT.fmt("Gây dựng lại từ Đầu tại {0}", "Starting Over in {0}", hName),
          body: EXT.fmt(
            "Hai năm sau ngày vượt biên tới {0}, giấy tờ tạm trú đã tạm ổn nhưng thu nhập vẫn bấp bênh vì rào cản ngôn ngữ và bằng cấp cũ không được công nhận.",
            "Two years after crossing into {0}, your temporary papers are sorted, yet income lags behind because of the language barrier and unrecognized credentials.",
            hName
          ),
          choices: [
            { k: "cert", label: EXT.t("Học bổ túc tiếng địa phương & thi lại chứng chỉ nghề", "Attend evening language & trade recertification classes"), sub: EXT.t("Giảm rào cản hội nhập, Tri thức +6", "Halves migrant penalty, Knowledge +6") },
            { k: "grind", label: EXT.t("Nhận tăng ca kép trong khu đồng hương lấy tiền ngay", "Work double informal shifts for immediate cash"), sub: EXT.t("Thu nhập ngay, Sức khỏe -4", "Immediate cash, Health -4") },
            { k: "grant", label: EXT.t("Nộp đơn xin quỹ hỗ trợ khởi nghiệp cộng đồng", "Apply for a refugee small-business micro-grant"), sub: EXT.t("Thử vận may vốn mở tiệm nhỏ", "Chance at seed capital") }
          ]
        };
      },
      apply: (k) => {
        const cf = flags().conflict || (flags().conflict = { path: "fled", from: S.born, host: S.cur, startAge: S.age - 2, stage: 1 });
        cf.stage = 2;
        if (k === "cert") {
          S.migPen = Math.min(S.migPen || 0.1, 0.10);
          safeEff({ sm: 6, h: 4, money: -Math.round(safeIncome(0.10)) });
          return EXT.t(
            "Tối nào bạn cũng ngồi lớp học miễn phí sau ca làm; tấm chứng chỉ mới mở ra công việc chính thức đầu tiên ở quê hương thứ hai.",
            "Night classes after long shifts paid off with a local credential and your first formal paycheck in your host country."
          );
        }
        if (k === "grant") {
          const ok = rollP(0.56);
          EXT.recordOdd && EXT.recordOdd("refugee_grant", EXT.t("Quỹ hỗ trợ tái định cư", "Refugee micro-grant"), 0.56, k);
          if (ok) {
            safeEff({ money: Math.round(safeIncome(0.45)), h: 6, so: 4 });
            return EXT.t("Hồ sơ của bạn được duyệt cấp vốn nhỏ để mở quầy sửa đồ và bán món ăn quê nhà ngay giữa khu phố mới.", "Your micro-grant was approved, funding a tiny repair counter and food stall sharing dishes from home.");
          }
          safeEff({ h: -2, so: 2 });
          return EXT.t("Hồ sơ chưa được duyệt vì ngân sách hạn hẹp, nhưng bạn kết nối được thêm nhiều hội đồng hương thân thiết.", "Funds ran short this round, though you built lasting ties inside the local community center.");
        }
        safeEff({ money: Math.round(safeIncome(0.32)), hl: -4, h: -2 });
        return EXT.t("Bạn cày hai ca liên tục mỗi ngày để gửi tiền phòng thân; ví tiền dày lên nhưng lưng và giấc ngủ mệt nhoài.", "Double shifts rebuilt your emergency fund, though exhaustion weighed on your body.");
      }
    },

    ext_conf_resolution: {
      ok: () => {
        const cf = flags().conflict;
        return !!(cf && cf.stage === 2 && S.age >= cf.startAge + 4);
      },
      build: () => {
        const cf = flags().conflict || { path: "stayed", from: S.born, host: S.cur };
        const fromName = getCountryName(cf.from || S.born);
        const hostName = getCountryName(cf.host || S.cur);
        if (cf.path === "fled") {
          return {
            title: EXT.t("Ngừng bắn & Ngã rẽ Sau Chiến sự", "Ceasefire & Where Home Belongs"),
            body: EXT.fmt(
              "Thỏa thuận ngừng bắn được ký kết tại {0}; các tuyến đường biên giới dần mở lại. Trong khi đó bạn đã gắn bó nhiều năm với cuộc sống mới ở {1}.",
              "A ceasefire has restored calm in {0} and border roads are reopening. Meanwhile, you have spent years putting down roots in {1}.",
              fromName, hostName
            ),
            choices: [
              { k: "home", label: EXT.fmt("Hồi hương trở về {0} chung tay tái thiết quê nhà", "Return home to {0} and help rebuild", fromName), sub: EXT.t("Trở về quốc gia cũ, Gắn kết +9, Hạnh phúc +7", "Moves back home, Social +9, Happiness +7") },
              { k: "settle", label: EXT.fmt("Ở lại định cư lâu dài tại {0}", "Stay permanently and settle in {0}", hostName), sub: EXT.t("Ổn định cuộc sống mới, tài chính vững", "Settle down, steady finances") }
            ]
          };
        }
        return {
          title: EXT.t("Hậu chiến & Tái thiết Cộng đồng", "Ceasefire & Post-Conflict Rebuilding"),
          body: EXT.fmt(
            "Tiếng súng đã lùi xa khỏi {0}. Cả khu phố bắt đầu dọn dẹp gạch ngói, sửa lại mái nhà, mở lại chợ phiên và đón những người thân từng tản cư trở về.",
            "The fighting around {0} has finally subsided. Neighbors gather to clear rubble, mend roofs, reopen the local market, and welcome displaced relatives back.",
            fromName
          ),
          choices: [
            { k: "rebuild", label: EXT.t("Cùng bà con sửa trường học & khôi phục sinh kế", "Rebuild the neighborhood market and school together"), sub: EXT.t("Mở khóa huy hiệu Vượt qua Khói lửa", "Unlocks Through the Crossfire badge") },
            { k: "quiet", label: EXT.t("Tập trung hồi phục sức khỏe và gia đình", "Focus quietly on family recovery"), sub: EXT.t("Sức khỏe +5, Hạnh phúc +6", "Health +5, Happiness +6") }
          ]
        };
      },
      apply: (k) => {
        const cf = flags().conflict || (flags().conflict = { path: "stayed", from: S.born || S.cur, host: S.cur, stage: 2 });
        cf.stage = 3;
        EXT.unlockBadge && EXT.unlockBadge("border_survivor");

        if (cf.path === "fled" && k === "home") {
          const homeIso = cf.from || S.born;
          S.stats = S.stats || { moves: 0 };
          S.cur = homeIso;
          S.mig = null;
          S.migPen = 0;
          S.city = cityNameFor(homeIso);
          S.flags = S.flags || {};
          S.flags.returnee = 1;
          S.stats.moves = (S.stats.moves || 0) + 1;
          safeEff({ so: 9, h: 7, money: -Math.round(safeIncome(0.10)) });
          return EXT.fmt(
            "Bạn gói ghém hành trang hồi hương về {0}. Căn nhà cũ cần nhiều công sửa sang nhưng giây phút gặp lại người thân xóa tan mọi nhọc nhằn.",
            "You packed your bags and returned to {0}. Much needed repairing, yet embracing family again made every mile worthwhile.",
            getCountryName(homeIso)
          );
        }
        if (cf.path === "fled") {
          S.migPen = 0.03;
          safeEff({ h: 6, money: Math.round(safeIncome(0.22)), so: 3 });
          return EXT.fmt(
            "Bạn quyết định gắn bó lâu dài tại {0}, nơi con cái và công việc đã bén rễ vững vàng, vẫn giữ liên lạc thường xuyên với quê cũ.",
            "You decided to settle permanently in {0}, where new roots had grown deep while keeping ties alive with your homeland.",
            getCountryName(cf.host || S.cur)
          );
        }
        if (k === "rebuild") {
          safeEff({ h: 9, so: 8, money: Math.round(safeIncome(0.15)) });
          return EXT.t(
            "Những buổi lợp lại mái ngói tập thể biến đống đổ nát thành khu chợ nhộn nhịp trở lại; bạn và hàng xóm bước ra khỏi thời kỳ đen tối với sự gắn bó suốt đời.",
            "Collective roof-raisings brought the market back to life; you and your neighbors emerged from the dark years with lifelong solidarity."
          );
        }
        safeEff({ hl: 5, h: 6, so: 3 });
        return EXT.t("Sự yên bình trở lại giúp gia đình bạn dần lấy lại nhịp sống và sức khỏe sau nhiều năm căng thẳng.", "Returning peace allowed your household to slowly heal body and spirit.");
      }
    },

    // --- ARC 2: SMALL WORKSHOP / MICRO-BUSINESS (3 STAGES) ---
    ext_biz_start: {
      ok: () => S && S.age >= 23 && S.age <= 48 && !arcs().biz && (S.money || 0) >= safeIncome(0.25) && S.job !== "prison",
      build: () => ({
        title: EXT.t("Góp vốn Mở Xưởng Nghề & Tiệm Nhỏ", "Pooling Savings for a Neighborhood Workshop"),
        body: EXT.t(
          "Sau vài năm làm thuê tích cóp kinh nghiệm, bạn có cơ hội thuê một mặt bằng nhỏ để tự mở xưởng sửa chữa, tiệm bánh hoặc dịch vụ địa phương.",
          "After years learning a trade on someone else's payroll, a modest corner shopfront becomes available to launch your own repair workshop, bakery, or local service."
        ),
        fact: EXT.t("Theo Ngân hàng Thế giới, hơn 70% việc làm tại các nền kinh tế đang phát triển đến từ hộ kinh doanh cá thể và doanh nghiệp siêu nhỏ.", "According to the World Bank, small and micro enterprises provide the majority of non-farm livelihoods across developing and middle-income communities."),
        choices: [
          { k: "open", label: EXT.t("Dồn vốn mở tiệm nhỏ tự làm chủ", "Invest savings and launch the small business"), sub: EXT.t("Khởi tạo tuyến Khởi nghiệp 3 chặng", "Begins 3-stage Workshop arc") },
          { k: "wait", label: EXT.t("Giữ tiền gửi tiết kiệm cho chắc chắn", "Keep savings safe and stay on salary"), sub: "" }
        ]
      }),
      apply: (k) => {
        if (k === "wait") {
          arcs().biz = { stage: 99 };
          return EXT.t("Bạn cân nhắc rủi ro mặt bằng và quyết định tiếp tục tích lũy thêm.", "You weighed the overhead risk and chose to keep building savings first.");
        }
        arcs().biz = { stage: 1, startAge: S.age, thriving: false };
        safeEff({ money: -Math.round(safeIncome(0.35)), h: 5, sm: 3 });
        return EXT.t("Ngày khai trương cửa tiệm đầu tiên của riêng mình, bạn treo tấm biển gỗ trước cửa với bao hy vọng lẫn lo âu.", "On opening morning, you hung a hand-painted sign above your own modest shopfront with equal parts hope and nerves.");
      }
    },

    ext_biz_crisis: {
      ok: () => {
        const b = arcs().biz;
        return !!(b && b.stage === 1 && S.age >= b.startAge + 3);
      },
      build: () => ({
        title: EXT.t("Cú sốc Dòng tiền Năm thứ 3", "Year-3 Cash-Flow Squeeze"),
        body: EXT.t(
          "Giá thuê mặt bằng tăng 30% cùng lúc nguyên liệu đầu vào đắt đỏ khiến cửa tiệm của bạn đứng trước ngã ba đường.",
          "A 30% rent hike hit the same month raw material prices jumped, pushing your young workshop into a cash-flow squeeze."
        ),
        choices: [
          { k: "pivot", label: EXT.t("Cắt giảm mẫu mã phụ, giữ khách quen & dốc sức vượt bão", "Trim inventory, keep loyal regulars, and push through"), sub: EXT.t("Thử thách tay nghề và kỷ luật tài chính", "Tests resilience & margin") },
          { k: "close", label: EXT.t("Sang nhượng mặt bằng đúng lúc để bảo toàn vốn", "Sell equipment early to avoid deeper debt"), sub: EXT.t("Thu hồi một phần vốn, Tri thức +4", "Recovers partial cash, Knowledge +4") }
        ]
      }),
      apply: (k) => {
        const b = arcs().biz || (arcs().biz = { stage: 1, startAge: S.age - 3 });
        if (k === "close") {
          b.stage = 99;
          safeEff({ money: Math.round(safeIncome(0.18)), sm: 4, h: -3 });
          return EXT.t("Bạn đóng cửa tiệm gọn gàng trước khi nợ chồng chất; bài học sổ sách giúp bạn trưởng thành hơn nhiều.", "You wound down cleanly before debt snowballed, walking away with sharper business instincts.");
        }
        b.stage = 2;
        const okP = clampVal(0.54 + ((S.st && S.st.sm) || 40) * 0.003, 0.45, 0.85);
        EXT.recordOdd && EXT.recordOdd("biz_survive", EXT.t("Vượt khủng hoảng khởi nghiệp", "Small shop survival"), okP, k);
        if (rollP(okP)) {
          b.survived = true;
          safeEff({ money: Math.round(safeIncome(0.28)), sm: 4, h: 4 });
          return EXT.t("Nhờ giữ chữ tín với khách quen và xoay vòng vốn chặt chẽ, cửa tiệm trụ vững qua mùa khó khăn nhất.", "By protecting quality for regulars and tightening expenses, your shop weathered the worst quarter.");
        }
        b.survived = false;
        safeEff({ money: -Math.round(safeIncome(0.18)), h: -4, hl: -2 });
        return EXT.t("Bạn phải gồng mình làm thêm cả cuối tuần mới trả đủ tiền nhà, tiệm vẫn mở nhưng kiệt sức.", "You worked seven days a week just to cover rent; the doors stayed open, though barely.");
      }
    },

    ext_biz_mature: {
      ok: () => {
        const b = arcs().biz;
        return !!(b && b.stage === 2 && S.age >= b.startAge + 7);
      },
      build: () => ({
        title: EXT.t("Cơ nghiệp Bảy năm & Thợ học việc", "Seven-Year Milestone & Apprentices"),
        body: EXT.t(
          "Tiệm của bạn đã đứng vững bảy năm qua bao biến động thị trường. Hai bạn trẻ trong khu phố tìm đến xin học nghề và phụ giúp mở rộng xưởng.",
          "Your workshop has stood for seven years through market swings. Two local youths ask to apprentice under you as orders grow."
        ),
        choices: [
          { k: "expand", label: EXT.t("Nhận truyền nghề và mở rộng xưởng vững bền", "Train apprentices and grow the workshop"), sub: EXT.t("Mở khóa huy hiệu Cơ nghiệp + cổ tức định kỳ", "Unlocks Workshop Founder badge + recurring income") },
          { k: "lean", label: EXT.t("Giữ quy mô gia đình gọn nhẹ cho an nhàn", "Keep it lean as a quiet one-family trade"), sub: EXT.t("Ổn định, Hạnh phúc +6", "Steady, Happiness +6") }
        ]
      }),
      apply: (k) => {
        const b = arcs().biz || (arcs().biz = { stage: 2 });
        b.stage = 3;
        EXT.unlockBadge && EXT.unlockBadge("craft_founder");
        if (k === "expand") {
          b.thriving = true;
          safeEff({ money: Math.round(safeIncome(0.55)), so: 7, h: 7 });
          return EXT.t("Xưởng nhỏ ngày nào nay thành điểm tựa nghề nghiệp cho cả mấy gia đình thợ trẻ trong khu phố.", "Your once-tiny stall now sustains apprentices' families and brings steady returns every few years.");
        }
        safeEff({ money: Math.round(safeIncome(0.30)), h: 6, hl: 3 });
        return EXT.t("Bạn giữ tiệm vừa đủ khách quen để mỗi chiều vẫn kịp về ăn cơm tối bên gia đình.", "You kept a manageable clientele so evenings remained yours for family dinner.");
      }
    },

    // --- ARC 3: LABOR MIGRATION & REMITTANCES (3 STAGES) ---
    ext_remit_depart: {
      ok: () => {
        const c = getCurCountry();
        return !!(S && S.age >= 19 && S.age <= 34 && c && c.ppp < 24000 && !arcs().remit && S.job !== "prison");
      },
      build: () => ({
        title: EXT.t("Hợp đồng Lao động Xa quê", "Overseas & Industrial Labor Contract"),
        body: EXT.t(
          "Bạn đứng trước cơ hội ký hợp đồng lao động 3–5 năm tại khu công nghiệp lớn hoặc xuất khẩu lao động với mức lương cao gấp nhiều lần ở quê, nhưng phải vay trước khoản phí môi giới.",
          "An opportunity opens for a multi-year factory or overseas labor contract paying triple local wages, though it requires an upfront placement loan."
        ),
        fact: EXT.t("Theo Ngân hàng Thế giới, kiều hối của người lao động xa quê vượt 650 tỷ USD/năm, là phao cứu sinh giáo dục và y tế cho hàng triệu hộ gia đình.", "World Bank figures show migrant remittances exceed \$650B annually, funding schooling and healthcare for millions of families."),
        choices: [
          { k: "go", label: EXT.t("Vay vốn đi làm ăn xa gửi tiền về nhà", "Take the placement loan and depart for work"), sub: EXT.t("Mở tuyến Kiều hối nhiều năm", "Starts Remittance & Homecoming arc") },
          { k: "home", label: EXT.t("Ở lại gần gia đình tìm kế sinh nhai tại chỗ", "Stay close to family and build locally"), sub: "" }
        ]
      }),
      apply: (k) => {
        if (k === "home") {
          arcs().remit = { stage: 99 };
          return EXT.t("Bạn chọn ở lại quê để tránh nợ nần ban đầu và giữ trọn bữa cơm gia đình.", "You stayed home, avoiding placement debt and keeping daily life close to loved ones.");
        }
        arcs().remit = { stage: 1, startAge: S.age, sent: 0 };
        safeEff({ money: -Math.round(safeIncome(0.28)), h: -2, so: -3 });
        return EXT.t("Chuyến xe rời quê vào sáng sớm mang theo món nợ đầu tiên và lời dặn chắt chiu gửi về mỗi tháng.", "An early-morning bus carried you away with placement debt and a promise to wire savings home.");
      }
    },

    ext_remit_strain: {
      ok: () => {
        const r = arcs().remit;
        return !!(r && r.stage === 1 && S.age >= r.startAge + 2);
      },
      build: () => ({
        title: EXT.t("Áp lực Kiều hối & Nỗi cô đơn Đất khách", "Remittance Pressure & Distance"),
        body: EXT.t(
          "Hai năm làm ca kíp liên tục giúp bạn trả xong nợ ban đầu, nhưng ở nhà liên tục nhắn tin nhờ gửi thêm tiền sửa mái nhà và đóng học phí cho em.",
          "Two years of overtime paid off the placement loan, yet messages from home keep asking for extra transfers for roof repairs and younger siblings' tuition."
        ),
        choices: [
          { k: "send", label: EXT.t("Thắt lưng buộc bụng gửi phần lớn lương về nhà", "Live frugally and remit most of your pay"), sub: EXT.t("Gắn kết gia đình +7, tích lũy cá nhân ít lại", "Family Social +7, less personal cash") },
          { k: "split", label: EXT.t("Gửi mức cố định, giữ một phần phòng thân cho mình", "Send a fixed share and guard an emergency fund"), sub: EXT.t("Cân bằng tài chính dài hạn", "Balanced savings & boundary") }
        ]
      }),
      apply: (k) => {
        const r = arcs().remit || (arcs().remit = { stage: 1, startAge: S.age - 2 });
        r.stage = 2;
        if (k === "send") {
          r.sent = 2;
          safeEff({ so: 7, money: Math.round(safeIncome(0.18)), hl: -2, h: 1 });
          return EXT.t("Số tiền bạn gửi về giúp cả nhà vượt qua mùa bão và giữ cho các em tiếp tục đến trường.", "Your transfers put a new roof overhead and kept your siblings in school.");
        }
        r.sent = 1;
        safeEff({ money: Math.round(safeIncome(0.42)), so: 2, sm: 2 });
        return EXT.t("Bạn đặt hạn mức gửi tiền rõ ràng để vừa phụ giúp gia đình vừa có khoản vốn riêng cho tương lai.", "You set steady remittance limits, supporting relatives while building your own nest egg.");
      }
    },

    ext_remit_homecoming: {
      ok: () => {
        const r = arcs().remit;
        return !!(r && r.stage === 2 && S.age >= r.startAge + 5);
      },
      build: () => ({
        title: EXT.t("Ngày Hết hạn Hợp đồng: Về hay Ở?", "End of Contract: Homecoming or Renew?"),
        body: EXT.t(
          "Năm năm xa nhà khép lại với một khoản vốn quý giá trong tay. Bạn phân vân giữa việc hồi hương đầu tư tại quê hay gia hạn hợp đồng thêm vài năm.",
          "Five years away conclude with hard-earned savings in hand. Should you return home to invest locally or renew for one more contract?"
        ),
        choices: [
          { k: "return", label: EXT.t("Về quê mua mảnh đất nhỏ / mở nghề tự doanh", "Return home to invest savings locally"), sub: EXT.t("Hạnh phúc +8, Gắn kết +6", "Happiness +8, Social +6") },
          { k: "renew", label: EXT.t("Gia hạn thêm để tích lũy vốn lớn hơn", "Renew the contract for stronger savings"), sub: EXT.t("Tài chính tăng mạnh, Sức khỏe -2", "Higher cash, Health -2") }
        ]
      }),
      apply: (k) => {
        const r = arcs().remit || (arcs().remit = { stage: 2 });
        r.stage = 3;
        if (k === "return") {
          safeEff({ money: Math.round(safeIncome(0.38)), h: 8, so: 6 });
          return EXT.t("Ngày xách vali về lại bến xe quê, hàng xóm nhận không ra dáng vẻ chững chạc và nụ cười nhẹ nhõm của bạn.", "Stepping off the bus back home, you carried quiet confidence and hard-won financial breathing room.");
        }
        safeEff({ money: Math.round(safeIncome(0.70)), hl: -2, so: -2, h: 2 });
        return EXT.t("Bạn ký gia hạn thêm một chặng nữa để đảm bảo nền tảng kinh tế vững vàng hơn cho cả nhà.", "You signed one final extension to secure an even stronger cushion for your household.");
      }
    },

    // --- ARC 4: SANDWICH GENERATION ELDERCARE (3 STAGES) ---
    ext_care_onset: {
      ok: () => S && S.age >= 36 && S.age <= 56 && !arcs().care,
      build: () => ({
        title: EXT.t("Cha mẹ Bắt đầu Yếu dần", "Aging Parents Need Support"),
        body: EXT.t(
          "Ở tuổi trung niên, vừa lo công việc và con cái, bạn nhận ra sức khỏe của cha mẹ già suy giảm rõ rệt sau một lần té ngã và quên đường về nhà.",
          "Midway through raising your own household and holding down work, an unexpected fall makes it clear your aging parent can no longer manage alone."
        ),
        choices: [
          { k: "home", label: EXT.t("Đón về ở cùng / giảm giờ làm trực tiếp chăm sóc", "Bring parent closer and reduce work hours to care"), sub: EXT.t("Gắn kết sâu sắc, áp lực thu nhập", "Deep Social gain, tighter budget") },
          { k: "split", label: EXT.t("Họp anh chị em chia ca & góp quỹ thuê người phụ", "Pool funds with siblings for part-time home care"), sub: EXT.t("Cân bằng chi phí & công việc", "Balanced cost & work") }
        ]
      }),
      apply: (k) => {
        arcs().care = { stage: 1, startAge: S.age, mode: k };
        const c = getCurCountry() || { oop: 25 };
        const oopCost = Math.round(safeIncome(0.12 + (c.oop || 25) * 0.004));
        if (k === "home") {
          safeEff({ so: 7, money: -Math.round(oopCost * 0.6), h: -2 });
          return EXT.t("Bạn sắp xếp lại góc phòng sáng nắng cho cha mẹ, bắt đầu những tháng ngày vừa chạy việc vừa lo từng bữa thuốc.", "You cleared a sunny room for your parent, stepping into the daily juggle of work shifts and pill organizers.");
        }
        safeEff({ money: -oopCost, so: 4, h: 1 });
        return EXT.t("Gia đình thống nhất phân công lịch thăm nom rõ ràng và chia đều chi phí y tế hằng tháng.", "You and your relatives set a shared care roster and split monthly medical bills.");
      }
    },

    ext_care_balance: {
      ok: () => {
        const cr = arcs().care;
        return !!(cr && cr.stage === 1 && S.age >= cr.startAge + 3);
      },
      build: () => {
        const c = getCurCountry() || { oop: 25 };
        const highOop = (c.oop || 25) >= 35;
        return {
          title: EXT.t("Áp lực Thế hệ 'Bánh mì kẹp'", "The Sandwich-Generation Strain"),
          body: EXT.fmt(
            "Ba năm trôi qua khiến chi phí y tế {0} và thiếu ngủ bào mòn sức lực của bạn giữa hai đầu trách nhiệm trên già dưới trẻ.",
            "Three years of caregiving, {0}, and broken sleep test your stamina between aging parents and younger dependents.",
            highOop ? EXT.t("tự chi trả cao", "steep out-of-pocket medical fees") : EXT.t("chăm sóc dài ngày", "ongoing clinic visits")
          ),
          choices: [
            { k: "respite", label: EXT.t("Thuê thêm điều dưỡng hỗ trợ cuối tuần để tự hồi sức", "Pay for weekend respite care to protect your health"), sub: EXT.t("Tốn thêm chi phí, giữ sức khỏe +4", "Extra cost, protects Health +4") },
            { k: "endure", label: EXT.t("Tự gánh vác toàn bộ để tiết kiệm tiền thuốc men", "Shoulder every shift personally to save cash"), sub: EXT.t("Tiết kiệm tiền, Sức khỏe -5", "Saves cash, Health -5") }
          ]
        };
      },
      apply: (k) => {
        const cr = arcs().care || (arcs().care = { stage: 1, startAge: S.age - 3 });
        cr.stage = 2;
        if (k === "respite") {
          safeEff({ money: -Math.round(safeIncome(0.22)), hl: 4, h: 4 });
          return EXT.t("Những buổi chiều có điều dưỡng trông giúp trở thành khoảng thở quý giá để bạn giữ được sự kiên nhẫn và yêu thương.", "Having trusted weekend respite gave you room to breathe and stay patient without burning out.");
        }
        safeEff({ hl: -5, h: -3, so: 3 });
        return EXT.t("Bạn tự tay lo từng bữa ăn giấc ngủ cho cha mẹ dù nhiều đêm lưng đau nhức không chợp mắt.", "You handled every meal and midnight wake-up yourself, trading your own sleep for savings.");
      }
    },

    ext_care_legacy: {
      ok: () => {
        const cr = arcs().care;
        return !!(cr && cr.stage === 2 && S.age >= cr.startAge + 6);
      },
      build: () => ({
        title: EXT.t("Kỷ vật & Lời dặn Cuối chặng Đường", "Stories & Keepsakes Handed Down"),
        body: EXT.t(
          "Trong những buổi chiều ngồi hiên nhà chậm rãi cùng cha mẹ già, bạn có dịp nghe lại những câu chuyện thời trẻ chưa từng được kể.",
          "In quiet afternoon hours on the porch, your aging parent begins sharing family stories and old photographs never spoken of before."
        ),
        choices: [
          { k: "record", label: EXT.t("Ghi chép lại câu chuyện dòng họ truyền cho con cháu", "Write down the family history for younger generations"), sub: EXT.t("Hạnh phúc +8, Gắn kết +7", "Happiness +8, Social +7") },
          { k: "rest", label: EXT.t("Chỉ lặng lẽ nắm tay nghe cho trọn vẹn từng chiều", "Simply sit quietly together and listen"), sub: EXT.t("Hạnh phúc +7", "Happiness +7") }
        ]
      }),
      apply: (k) => {
        const cr = arcs().care || (arcs().care = { stage: 2 });
        cr.stage = 3;
        if (k === "record") {
          safeEff({ h: 8, so: 7, sm: 2 });
          return EXT.t("Cuốn sổ tay ghi lại tên tuổi, quê quán và những năm tháng gian khó của ông bà trở thành gia bảo vô giá của cả nhà.", "The notebook capturing your family's forgotten decades became an heirloom passed to the children.");
        }
        safeEff({ h: 7, so: 5 });
        return EXT.t("Sự có mặt trọn vẹn của bạn trong những năm tháng cuối đời mang lại bình yên sâu sắc không gì thay thế được.", "Your quiet presence through those late seasons left a lasting sense of peace.");
      }
    },

    // --- ARC 5: CHRONIC HEALTH & RECOVERY (3 STAGES) ---
    ext_chronic_diag: {
      ok: () => S && S.age >= 38 && S.age <= 64 && !arcs().health,
      build: () => ({
        title: EXT.t("Cảnh báo Sức khỏe Mạn tính", "Chronic Health Warning"),
        body: EXT.t(
          "Kết quả khám sức khỏe phát hiện huyết áp và đường huyết của bạn đã vượt ngưỡng an toàn nhiều tháng qua do căng thẳng kéo dài và ít vận động.",
          "A routine checkup flags persistently elevated blood pressure and blood sugar after years of work stress and irregular meals."
        ),
        fact: EXT.t("Theo WHO, phát hiện sớm và thay đổi lối sống kết hợp điều trị đều đặn giúp giảm tới 70% biến chứng tim mạch nghiêm trọng.", "WHO studies show early detection paired with steady lifestyle changes cuts severe cardiovascular complications dramatically."),
        choices: [
          { k: "treat", label: EXT.t("Tuân thủ phác đồ thuốc, bớt tăng ca và đi bộ mỗi sáng", "Follow treatment, trim overtime, and walk each morning"), sub: EXT.t("Tốn ít chi phí khám, bảo vệ sức khỏe dài hạn", "Modest clinic cost, protects long-term health") },
          { k: "ignore", label: EXT.t("Khất lại để chạy theo thu nhập trước mắt", "Brush it off and keep pushing work hours"), sub: EXT.t("Không tốn tiền ngay, rủi ro biến chứng cao", "No upfront cost, high complication risk") }
        ]
      }),
      apply: (k) => {
        arcs().health = { stage: 1, startAge: S.age, disciplined: k === "treat" };
        if (k === "treat") {
          safeEff({ money: -Math.round(safeIncome(0.09)), hl: 4, h: 2 });
          return EXT.t("Bạn đặt lịch tái khám định kỳ, bớt rượu bia và hình thành thói quen đi bộ sớm quanh công viên.", "You kept regular checkups, scaled back late meals, and started brisk morning walks.");
        }
        safeEff({ money: Math.round(safeIncome(0.08)), hl: -4 });
        return EXT.t("Bạn cất đơn thuốc vào ngăn kéo vì sợ mất ngày công, tự nhủ cuối năm rảnh sẽ đi khám lại.", "You tucked the prescription into a drawer so you wouldn't miss paid shifts.");
      }
    },

    ext_chronic_adhere: {
      ok: () => {
        const hd = arcs().health;
        return !!(hd && hd.stage === 1 && S.age >= hd.startAge + 4);
      },
      build: () => {
        const hd = arcs().health || {};
        return {
          title: EXT.t("Ngã rẽ Sau 4 năm Chung sống cùng Bệnh lý", "Four Years On: Health Crossroads"),
          body: hd.disciplined
            ? EXT.t("Sau 4 năm kiên trì tập luyện và uống thuốc đều, chỉ số cơ thể đã ổn định nhưng đôi lúc bạn thấy chán nản với chế độ ăn kiêng nghiêm ngặt.", "After four disciplined years, your lab markers stabilized, though sticking strictly to diet and medication feels exhausting.")
            : EXT.t("Sau 4 năm phớt lờ cảnh báo, một cơn choáng váng giữa giờ làm buộc bạn phải vào phòng cấp cứu trong đêm.", "After four years of ignoring symptoms, a sudden dizzy spell at work sends you to the emergency room."),
          choices: [
            { k: "keep", label: EXT.t("Kiên quyết ưu tiên sức khỏe & ranh giới công việc", "Lock in strict recovery & healthier work boundaries"), sub: EXT.t("Sức khỏe +6 dài hạn", "Long-term Health +6") },
            { k: "slip", label: EXT.t("Nới lỏng kỷ luật để sống thoải mái hơn", "Loosen the routine and take chances"), sub: EXT.t("Hạnh phúc +2 nhưng Sức khỏe -6", "Happiness +2, Health -6") }
          ]
        };
      },
      apply: (k) => {
        const hd = arcs().health || (arcs().health = { stage: 1, startAge: S.age - 4 });
        hd.stage = 2;
        if (k === "keep") {
          hd.disciplined = true;
          safeEff({ hl: 6, h: 3, money: -Math.round(safeIncome(0.08)) });
          return EXT.t("Bạn điều chỉnh nhịp sống bền vững hơn, giữ cơ thể ổn định qua ngưỡng trung niên.", "You committed to sustainable pacing, keeping your vitality steady through midlife.");
        }
        hd.disciplined = false;
        safeEff({ hl: -6, h: 2 });
        return EXT.t("Những lần bỏ thuốc liên tiếp khiến cơ thể mệt mỏi âm ỉ mỗi khi trái gió trở trời.", "Skipped doses and late nights left lingering fatigue whenever seasons shifted.");
      }
    },

    ext_chronic_remission: {
      ok: () => {
        const hd = arcs().health;
        return !!(hd && hd.stage === 2 && S.age >= hd.startAge + 8);
      },
      build: () => ({
        title: EXT.t("Chia sẻ Kinh nghiệm Phục hồi cho Người mới", "Turning Recovery Into Community Wisdom"),
        body: EXT.t(
          "Một đồng nghiệp hoặc người hàng xóm trẻ vừa nhận chẩn đoán giống hệt bạn tám năm trước và đang rất hoang mang.",
          "A younger neighbor just received the exact diagnosis you faced eight years ago and feels overwhelmed."
        ),
        choices: [
          { k: "mentor", label: EXT.t("Rủ đi bộ cùng mỗi sáng và chia sẻ kinh nghiệm thực tế", "Invite them on morning walks and share practical habits"), sub: EXT.t("Sức khỏe +4, Gắn kết +6, Hạnh phúc +5", "Health +4, Social +6, Happiness +5") },
          { k: "private", label: EXT.t("Chúc mau khỏe và giữ nhịp sống yên tĩnh cho riêng mình", "Wish them well and keep your routine private"), sub: EXT.t("Sức khỏe +2", "Health +2") }
        ]
      }),
      apply: (k) => {
        const hd = arcs().health || (arcs().health = { stage: 2 });
        hd.stage = 3;
        if (k === "mentor") {
          safeEff({ hl: 4, so: 6, h: 5 });
          return EXT.t("Hai người trở thành bạn đồng hành buổi sớm; việc giúp người khác sống khỏe cũng tiếp thêm động lực cho chính bạn.", "Morning walks together helped both of you stay consistent and upbeat.");
        }
        safeEff({ hl: 2, h: 3 });
        return EXT.t("Bạn duy trì lối sống điều độ và biết ơn từng ngày khỏe mạnh bình thường.", "You kept a quiet steady routine, grateful for every ordinary healthy morning.");
      }
    },

    // --- ARC 6: AUTOMATION & LIFELONG RETRAINING (3 STAGES) ---
    ext_auto_shift: {
      ok: () => {
        const c = getCurCountry();
        return !!(S && S.age >= 26 && S.age <= 52 && c && c.net >= 38 && getYr() >= 2016 && !arcs().auto && S.job !== "prison");
      },
      build: () => ({
        title: EXT.t("Áp lực Tự động hóa tại Nơi làm việc", "Automation Squeeze at Work"),
        body: EXT.t(
          "Phần mềm tự động và dây chuyền mới thay thế dần các công việc hành chính, nhập liệu và thao tác lặp lại tại nơi bạn làm; giờ làm thêm bị cắt mạnh.",
          "New software and automated systems are replacing routine clerical and repetitive tasks at your workplace, cutting hours and overtime."
        ),
        fact: EXT.t("OECD ghi nhận học tập suốt đời và chứng chỉ kỹ thuật ngắn hạn giúp người lao động trung niên giữ mức lương thực tế cao hơn 18% khi công nghệ đổi nhanh.", "OECD research finds adult technical retraining shields mid-career workers during rapid technological transitions."),
        choices: [
          { k: "retrain", label: EXT.t("Đăng ký học lớp kỹ thuật / công cụ số buổi tối", "Enroll in evening technical & digital retraining"), sub: EXT.t("Tốn học phí, mở đường chuyển nghề tốt hơn", "Tuition cost, opens higher-tier pivot") },
          { k: "hold", label: EXT.t("Cố bám giữ vị trí cũ cho đến khi buộc phải đổi", "Hold onto current duties as long as possible"), sub: EXT.t("An toàn trước mắt, lương dễ chững lại", "Safe short-term, wage stagnation risk") }
        ]
      }),
      apply: (k) => {
        arcs().auto = { stage: 1, startAge: S.age, trained: k === "retrain" };
        if (k === "retrain") {
          safeEff({ money: -Math.round(safeIncome(0.16)), sm: 6, h: -1 });
          return EXT.t("Sau 8 tiếng đi làm, bạn lại cặm cụi đến trường nghề buổi tối học vận hành hệ thống và sửa chữa thiết bị mới.", "After full shifts, you spent evenings at a technical center learning system diagnostics and digital tools.");
        }
        safeEff({ h: -2, money: -Math.round(safeIncome(0.05)) });
        return EXT.t("Bạn chọn bám việc cũ thêm vài năm dù công việc ngày càng đơn điệu và thu nhập co lại theo lạm phát.", "You clung to familiar tasks even as shifts grew thinner and wages lagged behind living costs.");
      }
    },

    ext_auto_retrain: {
      ok: () => {
        const au = arcs().auto;
        return !!(au && au.stage === 1 && S.age >= au.startAge + 3);
      },
      build: () => ({
        title: EXT.t("Thử thách Áp dụng Kỹ năng Mới", "Proving Yourself in a Changing Market"),
        body: EXT.t(
          "Thị trường lao động bước sang chu kỳ tuyển dụng mới: nhà tuyển dụng ưu tiên những người biết phối hợp công cụ mới hoặc bảo trì thiết bị thực địa.",
          "Employers now prioritize workers who combine practical field judgment with modern digital tools and equipment diagnostics."
        ),
        choices: [
          { k: "apply", label: EXT.t("Mạnh dạn ứng tuyển vị trí kỹ thuật / điều phối mới", "Apply for a higher-responsibility technical role"), sub: EXT.t("Cơ hội tăng thu nhập rõ rệt", "Strong upside if successful") },
          { k: "freelance", label: EXT.t("Nhận việc bán thời gian song song làm quen dần", "Test part-time project gigs on the side"), sub: EXT.t("Ít rủi ro hơn, Tri thức +3", "Lower risk, Knowledge +3") }
        ]
      }),
      apply: (k) => {
        const au = arcs().auto || (arcs().auto = { stage: 1, startAge: S.age - 3 });
        au.stage = 2;
        const pWin = clampVal((au.trained ? 0.68 : 0.36) + ((S.st && S.st.sm) || 40) * 0.002, 0.3, 0.88);
        EXT.recordOdd && EXT.recordOdd("auto_pivot", EXT.t("Chuyển đổi nghề thời AI", "Tech retraining pivot"), pWin, k);
        if (k === "apply" && rollP(pWin)) {
          au.won = true;
          safeEff({ money: Math.round(safeIncome(0.38)), h: 6, sm: 4 });
          return EXT.t("Kinh nghiệm thực tế kết hợp chứng chỉ mới giúp bạn vượt qua vòng phỏng vấn và chuyển sang vị trí kỹ thuật đãi ngộ tốt.", "Practical field experience plus new technical skills won you a well-paid specialist role.");
        }
        safeEff({ money: Math.round(safeIncome(0.14)), sm: 3 });
        return EXT.t("Bạn tích lũy thêm thu nhập từ những hợp đồng nhỏ và giữ được chỗ đứng giữa làn sóng thay đổi công việc.", "Side contracts smoothed household income while you adapted step by step.");
      }
    },

    ext_auto_pivot: {
      ok: () => {
        const au = arcs().auto;
        return !!(au && au.stage === 2 && S.age >= au.startAge + 6);
      },
      build: () => ({
        title: EXT.t("Đào tạo lại Thế hệ Kế cận", "Sharing Hard-Won Skills With Younger Staff"),
        body: EXT.t(
          "Nhờ tự học qua giai đoạn chuyển đổi công nghệ, bạn trở thành người hướng dẫn tin cậy cho nhân viên mới vừa bước vào ngành.",
          "Having navigated the technological shift yourself, younger colleagues turn to you as an approachable mentor."
        ),
        choices: [
          { k: "teach", label: EXT.t("Viết sổ tay thực hành & kèm cặp đồng nghiệp mới", "Create a practical handbook and mentor junior hires"), sub: EXT.t("Gắn kết +6, Hạnh phúc +6, Tri thức +3", "Social +6, Happiness +6, Knowledge +3") },
          { k: "solo", label: EXT.t("Tập trung hoàn thiện chuyên môn cá nhân", "Focus on mastering your own craft"), sub: EXT.t("Thu nhập +0.2x, Tri thức +4", "Bonus income, Knowledge +4") }
        ]
      }),
      apply: (k) => {
        const au = arcs().auto || (arcs().auto = { stage: 2 });
        au.stage = 3;
        if (k === "teach") {
          safeEff({ so: 6, h: 6, sm: 3, money: Math.round(safeIncome(0.12)) });
          return EXT.t("Cuốn cẩm nang ngắn bạn soạn giúp nhiều người lớn tuổi bớt bỡ ngỡ trước hệ thống mới.", "Your plain-language handbook helped older coworkers adapt without losing confidence.");
        }
        safeEff({ money: Math.round(safeIncome(0.22)), sm: 4, h: 3 });
        return EXT.t("Bạn giữ vững tay nghề chuyên sâu và luôn có việc làm ổn định bất chấp máy móc tiếp tục đổi mới.", "Deep practical competence kept your services indispensable through another wave of automation.");
      }
    },

    // --- ARC 7: LOCAL CLIMATE LIVELIHOOD CO-OP (3 STAGES) ---
    ext_coop_drought: {
      ok: () => {
        const c = getCurCountry();
        return !!(S && S.age >= 22 && S.age <= 58 && c && (c.haz || c.agr >= 15) && !arcs().coop && S.job !== "prison");
      },
      build: () => ({
        title: EXT.t("Chuỗi Năm Thời tiết Khắc nghiệt tại Địa phương", "Multi-Year Extreme Weather Strain"),
        body: EXT.t(
          "Hai mùa liên tiếp hạn hán, nắng nóng kỷ lục hoặc mưa lũ thất thường làm nguồn nước sinh hoạt và thu nhập mùa vụ trong vùng bấp bênh rõ rệt.",
          "Two consecutive seasons of severe drought, heatwaves, or erratic floods strained local water reserves and neighborhood livelihoods."
        ),
        fact: EXT.t("Theo FAO, các hợp tác xã trữ nước và chia sẻ giống chịu hạn cấp cộng đồng giúp giảm tới 40% thiệt hại kinh tế hộ gia đình.", "FAO assessments show local water-sharing and resilient-seed cooperatives sharply cut household climate losses."),
        choices: [
          { k: "join", label: EXT.t("Cùng hàng xóm lập tổ hợp tác trữ nước / mái che mát", "Form a neighborhood water & shade cooperative"), sub: EXT.t("Mở tuyến Hợp tác Xanh 3 chặng", "Begins Climate Co-op arc") },
          { k: "solo", label: EXT.t("Tự xoay xở trong phạm vi gia đình", "Cope strictly within your own household"), sub: "" }
        ]
      }),
      apply: (k) => {
        if (k === "solo") {
          arcs().coop = { stage: 99 };
          safeEff({ money: -Math.round(safeIncome(0.08)) });
          return EXT.t("Gia đình bạn tự mua thêm bồn chứa nước dự phòng và cố gắng vượt qua mùa khắc nghiệt.", "Your household bought extra water drums and managed on its own through the harsh season.");
        }
        arcs().coop = { stage: 1, startAge: S.age };
        safeEff({ money: -Math.round(safeIncome(0.14)), so: 6, h: 3 });
        return EXT.t("Cả xóm góp công đào hồ chứa chung và thống nhất lịch chia nước công bằng trong những tháng khô hạn nhất.", "Neighbors pooled labor to dig a shared cistern and agreed on fair water-sharing schedules.");
      }
    },

    ext_coop_build: {
      ok: () => {
        const cp = arcs().coop;
        return !!(cp && cp.stage === 1 && S.age >= cp.startAge + 3);
      },
      build: () => ({
        title: EXT.t("Mở rộng Hợp tác xã Chống chịu Khí hậu", "Scaling Up the Climate Co-op"),
        body: EXT.t(
          "Hệ thống trữ nước cộng đồng phát huy tác dụng rõ rệt. Một tổ chức phát triển địa phương đề nghị hỗ trợ thêm giống cây chịu nhiệt hoặc trạm lọc nước sạch nếu tổ hợp tác mở rộng.",
          "Your neighborhood cistern proved its worth. A regional fund offers matching support for solar water pumps or heat-resilient crops if the co-op expands."
        ),
        choices: [
          { k: "scale", label: EXT.t("Đăng ký nhận tài trợ đối ứng & quản lý quỹ chung", "Apply for matching funds and steward the co-op"), sub: EXT.t("Huy hiệu Thích nghi Khí hậu, Gắn kết +6", "Climate Adapter badge, Social +6") },
          { k: "steady", label: EXT.t("Giữ mô hình nhỏ gọn không thêm thủ tục", "Keep the small informal circle as is"), sub: EXT.t("Gắn kết +3, Hạnh phúc +3", "Social +3, Happiness +3") }
        ]
      }),
      apply: (k) => {
        const cp = arcs().coop || (arcs().coop = { stage: 1, startAge: S.age - 3 });
        cp.stage = 2;
        if (k === "scale") {
          safeEff({ so: 6, sm: 3, money: Math.round(safeIncome(0.16)), h: 5 });
          EXT.unlockBadge && EXT.unlockBadge("climate_adapter");
          return EXT.t("Trạm bơm năng lượng mặt trời hoàn thành đúng mùa khô năm sau, đảm bảo nước sạch cho hơn bốn mươi hộ dân.", "The solar water pump went live before the next dry season, securing clean water for forty households.");
        }
        safeEff({ so: 3, h: 3 });
        return EXT.t("Tổ nhóm tiếp tục giúp nhau nương tựa bình dị qua những mùa thời tiết thất thường.", "Your small circle kept mutual aid simple and dependable across rough seasons.");
      }
    },

    ext_coop_resilient: {
      ok: () => {
        const cp = arcs().coop;
        return !!(cp && cp.stage === 2 && S.age >= cp.startAge + 6);
      },
      build: () => ({
        title: EXT.t("Khu phố Xanh Bền vững", "A Resilient Neighborhood Model"),
        body: EXT.t(
          "Sau sáu năm chung tay, khu dân cư của bạn giảm hẳn thiệt hại mỗi mùa bão hạn, trở thành điểm tham quan học hỏi của các xã lân cận.",
          "After six years of collective upkeep, your neighborhood cuts drought and flood losses sharply, drawing visitors from nearby towns."
        ),
        choices: [
          { k: "share", label: EXT.t("Chia sẻ mô hình cho các khu vực lân cận", "Share blueprints with neighboring villages"), sub: EXT.t("Hạnh phúc +7, Gắn kết +6", "Happiness +7, Social +6") },
          { k: "enjoy", label: EXT.t("Chăm chút khu vườn chung cho con cháu", "Tend the shared green commons quietly"), sub: EXT.t("Sức khỏe +4, Hạnh phúc +5", "Health +4, Happiness +5") }
        ]
      }),
      apply: (k) => {
        const cp = arcs().coop || (arcs().coop = { stage: 2 });
        cp.stage = 3;
        if (k === "share") {
          safeEff({ h: 7, so: 6, sm: 2 });
          return EXT.t("Kinh nghiệm thực tế từ khu phố nhỏ lan sang nhiều địa phương khác cùng thích nghi khí hậu.", "Your town's simple cooperative design spread to neighboring communities facing similar extremes.");
        }
        safeEff({ hl: 4, h: 5, so: 3 });
        return EXT.t("Hàng cây chắn gió và bể nước sạch trở thành khoảng xanh thân thuộc nâng niu tuổi già của bạn.", "Shaded lanes and clean cisterns became an everyday shelter well into your later years.");
      }
    }
  };

  // === 24 DEEP REAL-WORLD & STAT-ADAPTIVE NARRATIVE EVENTS (zero ID collisions) ===
  EXT.CONTEXT_EVENTS = [
    // Vietnam & Southeast Asia deep historical/social realism
    {
      id: "ext_ctx_vnm_doimoi",
      ok: (c, yr) => c.id === "VNM" && yr >= 1986 && yr <= 2002 && S.age >= 15,
      text: () => EXT.t(
        "Không khí Đổi Mới lan khắp phố thị và làng quê: tem phiếu dần nhường chỗ cho chợ tự do nhộn nhịp, xe máy Honda bắt đầu chạy đầy ngõ nhỏ và nhiều hộ gia đình mạnh dạn mở quán ăn, xưởng may.",
        "Doi Moi market reforms reshaped towns and villages alike: ration books gave way to bustling open markets, motorbikes filled narrow lanes, and families opened workshops and eateries."
      ),
      fact: () => EXT.t("Từ năm 1986 đến đầu thập niên 2000, tỷ lệ nghèo ở Việt Nam giảm với tốc độ thuộc nhóm nhanh nhất thế giới (World Bank).", "Between 1986 and the early 2000s, Vietnam achieved one of the fastest poverty reductions recorded globally (World Bank).")
    },
    {
      id: "ext_ctx_vnm_dike",
      ok: (c, yr) => (c.id === "VNM" || c.id === "THA" || c.id === "KHM" || c.id === "BGD") && S.age >= 12 && yr >= 1950,
      text: () => EXT.t(
        "Mùa nước nổi và gió mùa về, cả làng cùng ra đê gia cố bao cát trước cơn lũ đêm, rồi quây quần bên nồi cháo nóng khi nước rút để lại lớp phù sa màu mỡ.",
        "As monsoon waters rose, neighbors hauled sandbags along the river embankment before dusk and gathered afterward around hot bowls of porridge as fertile silt settled."
      ),
      fact: () => EXT.t("Hệ thống đê điều và kênh rạch cộng đồng tại các châu thổ châu Á là di sản thích ứng thủy lợi suốt hàng nghìn năm.", "Community embankment and canal stewardship across Asian river deltas spans centuries of collective adaptation.")
    },
    {
      id: "ext_ctx_sea_dorm",
      ok: (c, yr) => (c.id === "VNM" || c.id === "IDN" || c.id === "PHL" || c.id === "MYS" || c.id === "THA") && S.age >= 18 && S.age <= 35 && yr >= 2000,
      text: () => EXT.t(
        "Khu nhà trọ công nhân gần khu công nghiệp sáng đèn từ 5 giờ sáng; tiếng rao xôi bánh mì hòa cùng dòng xe máy nối đuôi nhau vào ca sớm.",
        "Worker dormitories near the industrial park lit up at 5 a.m., street vendors selling warm sticky rice and coffee as rows of motorbikes filed toward the early factory shift."
      ),
      fact: () => EXT.t("Làn sóng công nghiệp hóa Đông Nam Á thu hút hàng chục triệu lao động trẻ từ nông thôn ra đô thị vệ tinh (ILO).", "Southeast Asian industrialization drew tens of millions of young rural workers into manufacturing corridors (ILO).")
    },
    {
      id: "ext_ctx_vnm_craft",
      ok: (c, yr) => c.id === "VNM" && yr >= 2010 && S.age >= 16,
      text: () => EXT.t(
        "Làng nghề truyền thống bên ven đô dần kết hợp đơn hàng xuất khẩu qua mạng với những chuyến tàu điện đô thị mới vươn dài tới ngoại ô.",
        "Peri-urban craft villages blended online export orders with new elevated metro lines stretching outward into formerly quiet suburbs."
      ),
      fact: () => EXT.t("Tốc độ đô thị hóa của Việt Nam tăng từ dưới 20% năm 1990 lên gần 40% vào giữa thập niên 2020 (UN).", "Vietnam's urban population share more than doubled from under 20% in 1990 to nearly 40% by the mid-2020s (UN).")
    },
    {
      id: "ext_ctx_sea_maritime",
      ok: (c) => (c.id === "IDN" || c.id === "PHL" || c.id === "BRN" || c.id === "TLS") && S.age >= 14,
      text: () => EXT.t(
        "Chuyến phà liên đảo lúc bình minh chở đầy cá tươi, học sinh mặc đồng phục và bưu kiện từ đất liền ghé bến cảng quen thuộc.",
        "The dawn inter-island ferry docked carrying fresh catch, uniformed students, and mail parcels linking coastal towns across the archipelago."
      ),
      fact: () => EXT.t("Giao thông đường biển và phà địa phương là mạch máu kết nối giáo dục, y tế cho hơn 20.000 hòn đảo có người sinh sống tại Đông Nam Á.", "Inter-island ferries serve as the daily lifeline for schooling and clinics across tens of thousands of inhabited Southeast Asian islands.")
    },
    // Global regional realism
    {
      id: "ext_ctx_eca_retool",
      ok: (c, yr) => (c.p === "eca" || c.p === "hi") && yr >= 1995 && S.age >= 24,
      text: () => EXT.t(
        "Nhà máy cũ đóng cửa từ thập niên trước nay được cải tạo thành trung tâm dạy nghề, không gian khởi nghiệp và thư viện công cộng cho thị trấn.",
        "A brick factory shuttered decades ago reopened as a municipal vocational hub, coworking hall, and neighborhood library."
      ),
      fact: () => EXT.t("Nhiều đô thị hậu công nghiệp tại châu Âu và Bắc Mỹ chuyển dịch sinh kế từ sản xuất nặng sang dịch vụ kỹ thuật và năng lượng sạch (OECD).", "Former industrial towns across Europe and North America gradually pivoted toward technical services and clean-energy manufacturing (OECD).")
    },
    {
      id: "ext_ctx_ssa_momo",
      ok: (c, yr) => c.p === "ssa" && yr >= 2012 && S.age >= 18,
      text: () => EXT.t(
        "Ngay cả ở khu chợ xa ngân hàng truyền thống, mọi giao dịch mua bán từ bó rau đến tiền học đều được thanh toán tức thì qua ví điện tử điện thoại phổ thông.",
        "Even miles from a brick-and-mortar bank branch, market stalls and school fees settled instantly via mobile money transfers on basic phones."
      ),
      fact: () => EXT.t("Châu Phi Hạ Sahara dẫn đầu thế giới về tỷ lệ sử dụng ví tiền di động, giúp hàng trăm triệu người lần đầu tiếp cận tài chính chính thức (World Bank Findex).", "Sub-Saharan Africa leads the world in mobile-money adoption, expanding financial inclusion to hundreds of millions (World Bank Global Findex).")
    },
    {
      id: "ext_ctx_ssa_solar",
      ok: (c, yr) => c.p === "ssa" && yr >= 2018 && S.age >= 14,
      text: () => EXT.t(
        "Trạm sạc năng lượng mặt trời ở đầu xóm trở thành nơi tụ họp buổi tối: học sinh đọc sách dưới đèn LED sáng trưng và nông dân xem dự báo giá nông sản.",
        "The solar kiosk at the edge of town became an evening gathering point where students studied under bright LED lamps and farmers checked market prices."
      ),
      fact: () => EXT.t("Lưới điện mặt trời độc lập và mini-grid đang thắp sáng hàng triệu hộ gia đình nông thôn ngoài lưới điện quốc gia (IEA).", "Off-grid solar kiosks and microgrids have brought reliable lighting and phone charging to millions of rural households (IEA).")
    },
    {
      id: "ext_ctx_mena_heat",
      ok: (c, yr) => c.p === "mena" && yr >= 2010 && S.age >= 16,
      text: () => EXT.t(
        "Những tháng nắng đỉnh điểm vượt 45°C, thành phố chuyển nhịp sống về đêm: công trường nghỉ buổi trưa và quảng trường, quán trà chỉ đông nghẹt từ sau 9 giờ tối.",
        "During 45°C summer peaks, city rhythms inverted: outdoor work paused at midday while parks and tea houses came alive well after 9 p.m."
      ),
      fact: () => EXT.t("Nhiều quốc gia Trung Đông và Bắc Phi áp dụng luật cấm làm việc ngoài trời giờ cao điểm nắng nóng mùa hè để bảo vệ sức khỏe lao động (ILO).", "Midday outdoor work bans during summer peaks are enforced across multiple MENA nations to protect workers from heat stress (ILO).")
    },
    {
      id: "ext_ctx_lac_coop",
      ok: (c) => c.p === "lac" && S.age >= 18,
      text: () => EXT.t(
        "Hội đồng dân cư tự quản khu phố cùng nhau tu sửa sân bóng, mở bếp ăn cộng đồng cuối tuần và hỗ trợ nhau gửi con đi học.",
        "The neighborhood association pooled small dues to repair the local football court, host weekend community meals, and organize school carpools."
      ),
      fact: () => EXT.t("Mạng lưới hợp tác xã và hội đồng khu dân cư (juntas vecinales) đóng vai trò lớn trong gắn kết xã hội Mỹ Latinh.", "Neighborhood councils and producer cooperatives form a cornerstone of civic resilience across Latin America.")
    },
    {
      id: "ext_ctx_eap_cram",
      ok: (c, yr) => (c.p === "eap" || c.p === "sa") && S.age >= 14 && S.age <= 20 && yr >= 1990,
      text: () => EXT.t(
        "Ánh đèn lớp ôn thi vẫn sáng đến tận nửa đêm; cả dãy phố lặng đi chờ kết quả kỳ thi chuyển cấp và đại học mang theo kỳ vọng của bao thế hệ.",
        "Exam-prep classrooms glowed past midnight as families held their breath ahead of national entrance exams carrying multi-generational hopes."
      ),
      fact: () => EXT.t("Áp lực thi cử tại Đông Á và Nam Á thúc đẩy tỷ lệ học đại học tăng vọt nhưng cũng gây căng thẳng tâm lý lớn ở thanh thiếu niên (UNESCO).", "Intense examination culture across East and South Asia drove rapid educational attainment alongside heavy youth stress (UNESCO).")
    },
    {
      id: "ext_ctx_island_cable",
      ok: (c, yr) => ATOLL_SET.has(c.id) && yr >= 2015 && S.age >= 15,
      text: () => EXT.t(
        "Ngày tàu cáp quang biển cập bến đảo, tốc độ kết nối tăng vọt giúp phòng khám địa phương hội chẩn trực tuyến thẳng với bác sĩ đất liền.",
        "When the subsea fiber cable landed on the island, bandwidth leaped overnight—letting the local clinic hold live telehealth consults with mainland specialists."
      ),
      fact: () => EXT.t("Cáp quang biển và y tế từ xa đã rút ngắn đáng kể khoảng cách chăm sóc chuyên khoa cho các quốc đảo xa bờ (ITU).", "Subsea cables and telemedicine have narrowed specialist healthcare gaps across remote island nations (ITU).")
    },
    {
      id: "ext_ctx_micro_commute",
      ok: (c) => MICRO_SET.has(c.id) && S.age >= 20,
      text: () => EXT.t(
        "Mỗi sáng ở tiểu quốc, chuyến tàu xuyên biên giới 15 phút đưa hàng nghìn người lao động qua lại giữa hai quốc gia như đi giữa hai quận của một thành phố.",
        "Each morning in the microstate, a 15-minute cross-border train carried workers seamlessly between countries as if crossing city districts."
      ),
      fact: () => EXT.t("Tại các tiểu quốc như Monaco, Luxembourg hay Liechtenstein, lao động xuyên biên giới chiếm phần lớn lực lượng việc làm hằng ngày.", "Cross-border commuters form a vital share of the daily workforce in European microstates such as Luxembourg, Monaco, and Liechtenstein.")
    },
    // Stat-adaptive events (coherent even when Shuffle or Dynamic mode transforms a nation!)
    {
      id: "ext_ctx_stat_boom",
      ok: (c) => (c._extDeltaPppPct || 0) >= 25 && S.age >= 18,
      text: (c) => EXT.fmt(
        "Nền kinh tế {0} bứt tốc ngoạn mục những năm qua: cần cẩu mọc lên khắp các công trường, lương thực tế tăng nhanh và người trẻ tràn đầy lạc quan về cơ hội mới.",
        "Economic growth in {0} surged dramatically in recent years: cranes filled the skyline, real wages climbed, and young adults raced to seize new opportunities.",
        getCountryName(c.id)
      ),
      fact: () => EXT.t("Trong các giai đoạn tăng trưởng bứt phá, đô thị hóa và chuyển dịch từ nông nghiệp sang công nghiệp–dịch vụ diễn ra với tốc độ chóng mặt.", "Rapid catch-up growth phases historically accelerate urbanization and shifts from farm labor into higher-wage services and industry.")
    },
    {
      id: "ext_ctx_stat_austerity",
      ok: (c) => (c._extDeltaPppPct || 0) <= -18 && S.age >= 18,
      text: (c) => EXT.fmt(
        "Suy thoái kéo dài khiến chi tiêu công tại {0} bị cắt giảm; nhiều gia đình chuyển sang sửa đồ cũ dùng lại, chia nhau đi chợ đầu mối và lập hội trao đổi kỹ năng.",
        "Prolonged austerity tightened public budgets in {0}; households repaired older appliances, bought staples in bulk, and traded neighborhood skills.",
        getCountryName(c.id)
      ),
      fact: () => EXT.t("Trong thời kỳ suy thoái sâu, mạng lưới tương trợ phi chính thức thường đóng vai trò giảm sốc quan trọng cho các hộ gia đình thu nhập thấp.", "During protracted downturns, informal mutual-aid networks cushion lower-income households against acute income shocks.")
    },
    {
      id: "ext_ctx_stat_rich",
      ok: (c) => c.ppp >= 58000 && S.age >= 20,
      text: (c) => EXT.fmt(
        "Với mức thu nhập bình quân vượt trội tại {0}, hạ tầng giao thông công cộng êm ái, bảo hiểm toàn dân và quỹ an sinh tạo nên nhịp sống gọn gàng nhưng đắt đỏ.",
        "High national prosperity in {0} shows in quiet electric transit, well-equipped hospitals, and generous pensions—paired with steep housing costs.",
        getCountryName(c.id)
      ),
      fact: () => EXT.t("Ở các nền kinh tế thu nhập rất cao, chi phí nhà ở đô thị thường là thách thức lớn nhất đối với thế hệ trẻ lập nghiệp (OECD).", "Across very high-income economies, urban housing affordability typically ranks as young adults' steepest hurdle (OECD).")
    },
    {
      id: "ext_ctx_stat_lowinc",
      ok: (c) => c.ppp <= 3600 && S.age >= 16,
      text: (c) => EXT.fmt(
        "Cuộc sống thường nhật tại {0} xoay quanh khu chợ sớm tấp nập, tinh thần xoay xở bền bỉ và những bữa cơm sum họp đầm ấm bất chấp vật chất thiếu thốn.",
        "Daily life in {0} pulses around bustling early markets, ingenious small repairs, and tight-knit family dinners despite scarce cash reserves.",
        getCountryName(c.id)
      ),
      fact: () => EXT.t("Kinh tế phi chính thức và hộ gia đình tự sản tự tiêu chiếm tỷ trọng lớn trong sinh kế tại các quốc gia thu nhập thấp (ILO).", "Informal trade and household enterprise represent the primary livelihood engine in lower-income economies (ILO).")
    },
    {
      id: "ext_ctx_stat_aging",
      ok: (c) => c.tfr <= 1.25 && S.age >= 20,
      text: (c) => EXT.fmt(
        "Tỷ lệ sinh xuống thấp kỷ lục khiến nhiều trường tiểu học cũ tại {0} được chuyển thành nhà sinh hoạt người cao tuổi và phố xá thưa vắng tiếng trẻ nhỏ.",
        "Record-low birth rates in {0} turned quiet elementary schools into senior community centers as fewer children walked the neighborhood streets.",
        getCountryName(c.id)
      ),
      fact: () => EXT.t("Khi tổng tỷ suất sinh duy trì dưới 1,3, tốc độ già hóa dân số tăng gấp đôi và đặt áp lực lớn lên hệ thống hưu trí (UN WPP).", "Persistent fertility below 1.3 births per woman rapidly reshapes school capacity, labor supply, and pension systems (UN WPP).")
    },
    {
      id: "ext_ctx_stat_youth",
      ok: (c) => c.tfr >= 3.8 && S.age >= 10 && S.age <= 25,
      text: (c) => EXT.fmt(
        "Dân số trẻ bùng nổ khiến các sân trường và giải bóng đá phủi tại {0} lúc nào cũng náo nhiệt tiếng cười nói của hàng trăm thanh thiếu niên cùng trang lứa.",
        "A booming youth population in {0} packed schoolyards and dusty evening pitches with energetic crowds of teenagers.",
        getCountryName(c.id)
      ),
      fact: () => EXT.t("Cơ cấu dân số trẻ có thể tạo 'lợi tức nhân khẩu học' mạnh mẽ nếu đi kèm đầu tư y tế, giáo dục và việc làm (UNFPA).", "A large youth cohort offers a powerful demographic dividend when paired with schooling and job creation (UNFPA).")
    },
    {
      id: "ext_ctx_stat_urban",
      ok: (c) => c.urb >= 88 && S.age >= 18,
      text: () => EXT.t(
        "Sống giữa siêu đô thị đèn sáng suốt đêm, bạn quen với nhịp thang máy, quán tiện lợi 24/7 và những công viên bỏ túi nhỏ xinh xen giữa cao ốc.",
        "Living in a hyper-urban metropolis, life ran on late subway schedules, 24/7 corner shops, and pocket parks tucked between glass towers."
      ),
      fact: () => EXT.t("Hơn một nửa nhân loại hiện sinh sống tại đô thị; tỷ lệ này dự kiến chạm mốc gần 70% vào năm 2050 (UN Habitat).", "Over half of humanity lives in urban areas today, projected to approach 70% by mid-century (UN Habitat).")
    },
    {
      id: "ext_ctx_stat_hypertech",
      ok: (c) => c.net >= 92 && c.ter >= 65 && S.age >= 18,
      text: () => EXT.t(
        "Hầu như mọi thủ tục hành chính, khám bệnh từ xa và học tập đại học đều diễn ra trơn tru trên điện thoại chỉ trong vài phút.",
        "Nearly every civic errand, clinic booking, and university seminar flowed effortlessly through smartphone portals in minutes."
      ),
      fact: () => EXT.t("Hạ tầng số kết hợp giáo dục đại học phổ cập giúp giảm chi phí giao dịch xã hội nhưng đòi hỏi kỹ năng số liên tục cập nhật (ITU).", "High-connectivity knowledge societies slash administrative friction while raising the premium on continual digital fluency (ITU).")
    },
    {
      id: "ext_ctx_stat_fragile",
      ok: (c) => (c._extInstability || 0) >= 0.50 && !(flags().conflict) && S.age >= 18,
      text: (c) => EXT.fmt(
        "Tin tức về giá lương thực biến động và bất ổn chính trị khiến người dân tại {0} bàn tán xôn xao ngoài chợ, nhiều hộ bắt đầu tích trữ nhu yếu phẩm phòng xa.",
        "Talk of rising food prices and political tension echoed across markets in {0}, prompting households to stock extra staples just in case.",
        getCountryName(c.id)
      ),
      fact: () => EXT.t("Biến động giá lương thực và bất ổn thể chế thường là dấu hiệu cảnh báo sớm căng thẳng xã hội ở cấp địa phương (World Bank).", "Food price spikes and institutional fragility frequently act as early-warning tremors for localized unrest (World Bank).")
    },
    {
      id: "ext_ctx_elder_wisdom",
      ok: () => S && S.age >= 68,
      text: () => EXT.t(
        "Ngồi đọc lại cuốn sổ ghi chép cũ bên tách trà sáng, bạn nhận ra những biến cố từng tưởng như không thể vượt qua năm ba mươi tuổi giờ chỉ còn là câu chuyện kể bình thản.",
        "Over morning tea with an old notebook, crises that once felt insurmountable in your thirties now read like quiet chapters of a long journey."
      ),
      fact: () => EXT.t("Nghiên cứu tâm lý tuổi già cho thấy mức độ hài lòng với cuộc sống thường tăng trở lại sau tuổi 65 nhờ khả năng điều hòa cảm xúc (Harvard Study).", "Longitudinal aging research observes a 'U-shaped' wellbeing rebound in later decades as perspective deepens.")
    },
    {
      id: "ext_ctx_child_school",
      ok: () => S && S.age >= 7 && S.age <= 12 && S.school,
      text: () => EXT.t(
        "Buổi đầu tự đi bộ hoặc đạp xe tới trường cùng lũ bạn cùng xóm, chiếc cặp sách lỉnh kỉnh sách vở mới thơm mùi giấy và hộp bút chì màu.",
        "Walking to school with neighborhood friends, your backpack smelled of crisp paper notebooks and freshly sharpened colored pencils."
      ),
      fact: () => EXT.t("Tỷ lệ hoàn thành bậc tiểu học toàn cầu đã tăng từ dưới 70% năm 1970 lên gần 90% hiện nay (UNESCO).", "Global primary school completion rose from under 70% in 1970 to nearly 90% today (UNESCO).")
    }
  ];

  // Local region helpers for CONTEXT_EVENTS
  const ATOLL_SET = new Set([
    "TUV", "KIR", "MHL", "MDV", "NRU", "FSM", "PLW", "FJI", "WSM", "TON",
    "VUT", "SLB", "BHS", "ATG", "SYC", "PYF", "NCL", "GUM", "BMU", "GRD",
    "DMA", "KNA", "LCA", "VCT", "BRB"
  ]);
  const MICRO_SET = new Set(["MCO", "AND", "LIE", "SMR", "VAT", "LUX", "SGP", "BRN"]);

  /**
   * Picks and schedules at most 1 arc decision per simulated year,
   * prioritizing active multi-year continuations & small-scale conflict.
   */
  EXT.pickArcDecision = function () {
    if (typeof queue !== "function" || typeof DEC === "undefined" || !S || S.deathAt || S.replay || S.isComp) {
      return false;
    }
    const yr = getYr();
    if (S._extDecYr === yr) return true;

    const priorityChecks = [
      ["ext_conf_resolution", 0.90, 0.32],
      ["ext_conf_refugee_rebuild", 0.85, 0.44],
      ["ext_conf_stay_aid", 0.85, 0.42],
      ["ext_conf_outbreak", 0.34, 0.38],
      ["ext_biz_mature", 0.72, 0.46],
      ["ext_biz_crisis", 0.78, 0.44],
      ["ext_remit_homecoming", 0.75, 0.48],
      ["ext_remit_strain", 0.78, 0.45],
      ["ext_care_legacy", 0.72, 0.52],
      ["ext_care_balance", 0.75, 0.50],
      ["ext_chronic_remission", 0.72, 0.54],
      ["ext_chronic_adhere", 0.75, 0.48],
      ["ext_auto_pivot", 0.72, 0.48],
      ["ext_auto_retrain", 0.75, 0.46],
      ["ext_coop_resilient", 0.72, 0.54],
      ["ext_coop_build", 0.75, 0.50],
      // Arc starters (moderate balanced probabilities)
      ["ext_biz_start", 0.14, 0.56],
      ["ext_remit_depart", 0.16, 0.52],
      ["ext_care_onset", 0.15, 0.58],
      ["ext_chronic_diag", 0.14, 0.60],
      ["ext_auto_shift", 0.14, 0.54],
      ["ext_coop_drought", 0.15, 0.62]
    ];

    for (const [id, prob, delay] of priorityChecks) {
      const d = DEC[id];
      if (d && d.ok && d.ok()) {
        if (rollP(prob)) {
          const payload = id === "ext_conf_outbreak" ? { havenIso: EXT.pickSafeHaven(S.cur) } : {};
          queue(delay, "dec", id, payload);
          S._extDecYr = yr;
          return true;
        }
      }
    }
    return false;
  };

  /**
   * Yearly tick for multi-year arc consequences (war scarcity drag, workshop returns, context events).
   */
  EXT.onExpandedArcsYear = function () {
    if (typeof S === "undefined" || !S || S.deathAt || S.replay || S.isComp) return;
    const yr = getYr();
    const f = flags();
    const c = getCurCountry();
    if (!c) return;

    // 1. Small-scale conflict annual hardship when player chose to stay
    if (f.conflict && f.conflict.path === "stayed" && (f.conflict.yrsLeft || 0) > 0) {
      f.conflict.yrsLeft -= 1;
      const loss = Math.round(safeIncome(0.22));
      safeEff({ money: -loss, hl: -3, h: -3 });
      safeLog(
        EXT.t(
          "Chiến sự cục bộ kéo dài khiến giá nhu yếu phẩm leo thang và việc làm gián đoạn; gia đình bạn chắt chiu vượt qua thêm một năm gian khó.",
          "Ongoing local hostilities disrupted work and sent food prices soaring; your household scraped through another strained year."
        ),
        "warn"
      );
    }

    // 2. Recurring passive dividend if player grew a thriving workshop
    if (f.arcs && f.arcs.biz && f.arcs.biz.thriving && S.age % 4 === 0) {
      safeEff({ money: Math.round(safeIncome(0.10)), h: 1 });
    }

    // 3. Fire at most 1 grounded context-aware / stat-adaptive narrative event per year
    f.ctxSeen = f.ctxSeen || [];
    const ctxProb = EXT.isDensePacing && EXT.isDensePacing() ? 0.48 : 0.28;
    for (const ev of EXT.CONTEXT_EVENTS) {
      if (!f.ctxSeen.includes(ev.id) && ev.ok(c, yr)) {
        if (rollP(ctxProb)) {
          f.ctxSeen.push(ev.id);
          safeLog(ev.text(c, yr), "ev", ev.fact(c, yr));
          break;
        }
      }
    }
  };
})();
