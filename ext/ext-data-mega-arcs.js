/* 1in8b Expanded Edition — Layer 2 & 3: 52 Interconnected Multi-Year Arc Decisions, Butterfly Payoffs, Dynasty 2.0, & 8 New Badges */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  EXT.MEGA_BADGES = {
    butterfly_weaver: { icon: "🦋", vi: "Người Dệt Nhân Duyên", en: "Weaver of Destiny" },
    dynasty_enterprise: { icon: "🏛️", vi: "Cơ Nghiệp Truyền Đời", en: "Heirloom Enterprise" },
    overseas_trail: { icon: "🧳", vi: "Dấu Chân Viễn Xứ", en: "Overseas Pioneer" },
    hearth_builder: { icon: "🏠", vi: "Mái Ấm Đầu Tiên", en: "First Hearth Builder" },
    whistle_guardian: { icon: "⚖️", vi: "Lương Tri Giữa Vùng Xám", en: "Conscience Guardian" },
    storm_hero: { icon: "🛟", vi: "Tình Người Trong Bão Dữ", en: "Storm Lifesaver" },
    magnum_opus: { icon: "🧭", vi: "Công Trình Cả Đời", en: "Magnum Opus" },
    peaceful_will: { icon: "📜", vi: "Di Chúc Thanh Thản", en: "Prepared Legacy" }
  };

  const STEPPE_SET = new Set(["MNG", "KAZ", "KGZ", "TJK", "UZB", "TKM"]);
  const ARCTIC_SET = new Set(["ISL", "GRL", "FRO", "NOR", "FIN", "SWE"]);
  const ATOLL_SET = new Set(["TUV", "KIR", "MHL", "MDV", "NRU", "FSM", "PLW", "FJI", "WSM", "TON", "VUT", "SLB", "BHS", "ATG", "SYC", "PYF", "NCL", "GUM", "BMU", "GRD", "DMA", "KNA", "LCA", "VCT", "BRB"]);
  const SEA_SET = new Set(["VNM", "THA", "IDN", "PHL", "MYS", "SGP", "KHM", "LAO", "MMR", "BRN", "TLS"]);

  function getYr() { return typeof calYr === "function" ? calYr() : 2026; }
  function getC() {
    try {
      if (typeof C === "function") return C();
      if (typeof CBY !== "undefined" && typeof S !== "undefined" && S) return CBY[S.cur] || null;
    } catch (_) {}
    return null;
  }
  function cName(iso) {
    try {
      if (typeof COUNTRY_T !== "undefined" && COUNTRY_T[iso]) return COUNTRY_T[iso];
      if (typeof CBY !== "undefined" && CBY[iso]) return CBY[iso].ko || iso;
    } catch (_) {}
    return iso || "";
  }
  function cityFor(iso) {
    try {
      if (typeof cityOf === "function" && typeof CBY !== "undefined" && CBY[iso]) return cityOf(CBY[iso]);
      if (typeof CITIES_T !== "undefined" && CITIES_T[iso]) return String(CITIES_T[iso]).split(",")[0].trim();
    } catch (_) {}
    return iso || "";
  }
  function safeEff(d) { if (typeof eff === "function") eff(d); }
  function safeInc(frac) {
    try {
      const c = getC();
      if (typeof incomeAt === "function" && c) return Math.max(300, Math.round(incomeAt(c, frac || 0.5)));
    } catch (_) {}
    return 1800;
  }
  function clampV(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function rollP(p) { return typeof chance === "function" ? chance(p) : Math.random() < p; }
  function extF() {
    if (typeof S === "undefined" || !S) return {};
    S.flags = S.flags || {};
    S.flags.ext = S.flags.ext || {};
    return S.flags.ext;
  }
  function arcs() {
    const f = extF();
    if (!f.arcs) f.arcs = {};
    return f.arcs;
  }
  function okBase() {
    return typeof S !== "undefined" && S && !S.deathAt && !S.replay && !S.isComp && S.job !== "prison";
  }
  function pickSafeForeign() {
    if (EXT.getMigrationCorridors) {
      const list = EXT.getMigrationCorridors(0);
      if (list && list.length) return list[0].iso;
    }
    const pool = ["DEU", "JPN", "KOR", "CAN", "AUS", "SGP", "MYS", "GBR"];
    return pool.find((x) => x !== (S && S.cur) && typeof CBY !== "undefined" && CBY[x]) || "DEU";
  }
  function moveToCountry(dstIso, migPenalty) {
    if (typeof S === "undefined" || !S || !CBY || !CBY[dstIso]) return;
    S.stats = S.stats || { moves: 0 };
    S.cur = dstIso;
    S.mig = dstIso;
    S.migY = S.age;
    S.migPen = migPenalty != null ? migPenalty : 0.16;
    S.urban = true;
    S.city = cityFor(dstIso);
    S.stats.moves = (S.stats.moves || 0) + 1;
    if (S.job && !["student", "retired", "homemaker"].includes(S.job)) {
      S.flags = S.flags || {};
      S.flags.lastJob = S.job;
      S.job = "seeking";
    }
    EXT.recordPassportVisit && EXT.recordPassportVisit(dstIso, "lived");
  }

  EXT.MEGA_DECISIONS = {
    // =========================================================================
    // ARC 1 (4 cards): XUẤT NGOẠI MƯU SINH (OVERSEAS MIGRATION ARC)
    // =========================================================================
    ext_mig_offer: {
      ok: () => okBase() && S.age >= 20 && S.age <= 38 && S.cur === S.born && !arcs().mig && !(extF().conflict),
      build: (p) => {
        const dst = (p && p.iso) || pickSafeForeign();
        const nm = cName(dst);
        const cost = Math.round(safeInc(0.55));
        return {
          title: EXT.t("Cánh cửa Xuất ngoại Tìm Cơ hội", "Chance to Work Abroad"),
          body: EXT.fmt(
            "Một đơn vị môi giới hợp pháp đang tuyển lao động kỹ thuật và du học nghề sang {0}. Phí xuất cảnh ban đầu khoảng ${1}, nhưng thu nhập kỳ vọng gấp đôi hiện tại.",
            "An accredited agency is recruiting skilled trainees and contract staff for {0}. Upfront costs run ~${1}, yet expected pay doubles domestic wages.",
            nm, cost.toLocaleString()
          ),
          fact: EXT.t("Hàng chục triệu gia đình dùng vốn xuất khẩu lao động làm đòn bẩy mua nhà, trả nợ hoặc khởi nghiệp khi hồi hương (ILO).", "Millions of households leverage temporary overseas earnings to clear debt, build homes, or capitalize small workshops upon return (ILO)."),
          choices: [
            { k: "legal", label: EXT.fmt("Làm hồ sơ chính ngạch sang {0}", "Apply legally to {0}", nm), sub: EXT.fmt("Tốn ~${0} · An toàn pháp lý", "Costs ~${0} · Legal contract", cost.toLocaleString()) },
            { k: "debt_go", label: EXT.fmt("Vay nóng đi đường tiểu ngạch qua lời hứa 'bao đậu' sang {0}", "Borrow from brokers for a rushed route to {0}", nm), sub: EXT.t("Chi phí ban đầu thấp · Rủi ro cao", "Lower cash upfront · High risk") },
            { k: "stay_home", label: EXT.t("Ở lại gần gia đình, chắt chiu lập nghiệp tại quê", "Stay near family and build locally"), sub: EXT.t("Gắn kết +3 · Bình yên", "Social +3 · Steady path") }
          ]
        };
      },
      apply: (k, p) => {
        const a = arcs();
        const dst = (p && p.iso) || pickSafeForeign();
        const nm = cName(dst);
        if (k === "stay_home") {
          a.mig = { stage: 99, declined: true };
          safeEff({ so: 3, h: 2 });
          return EXT.t("Bạn từ chối chuyến đi xa, chọn bám trụ gia đình và tìm cơ hội tại quê hương.", "You passed on working abroad, choosing family closeness and domestic roots.");
        }
        const isRisk = k === "debt_go";
        const cost = Math.round(safeInc(isRisk ? 0.25 : 0.55));
        const passP = isRisk ? 0.58 : 0.84;
        EXT.recordOdd && EXT.recordOdd("arc_mig_offer", EXT.t("Xuất ngoại mưu sinh", "Overseas migration"), passP, k);
        safeEff({ money: -cost });
        if (isRisk) S.debt = (S.debt || 0) + Math.round(cost * 1.4);
        if (rollP(passP)) {
          const from = S.cur;
          moveToCountry(dst, isRisk ? 0.28 : 0.12);
          a.mig = { stage: 2, from, host: dst, pathway: isRisk ? 2 : 0, startAge: S.age, startYr: getYr() };
          EXT.addScar && EXT.addScar("migrant_worker", "Rời quê xuất ngoại tới " + nm, "Worked abroad in " + nm);
          EXT.spawnBond && EXT.spawnBond("benefactor", { iso: dst, trust: 2, vi: "Người đồng hương cưu mang tuần đầu ở " + nm + ".", en: "Compatriot who sheltered your first week in " + nm + "." });
          EXT.unlockBadge && EXT.unlockBadge("overseas_trail");
          return EXT.fmt("Chuyến bay hạ cánh xuống {0}; bạn bắt đầu những tháng ngày làm việc xa xứ đầy thử thách.", "Your flight touched down in {0}, opening an arduous new chapter far from home.", nm);
        }
        a.mig = { stage: 99, declined: true };
        safeEff({ h: -5 });
        return EXT.fmt("Hồ sơ đi {0} trục trặc phút chót; bạn lỡ chuyến đi và hao hụt mất khoản tiền cọc.", "Paperwork to {0} fell through at the eleventh hour, leaving you home with lost fees.", nm);
      }
    },
    ext_mig_trial: {
      ok: () => okBase() && arcs().mig && arcs().mig.stage === 2 && S.age >= (arcs().mig.startAge || 0) + 2,
      build: () => {
        const ben = EXT.getBond("benefactor");
        const nm = cName(arcs().mig.host || S.cur);
        return {
          title: EXT.t("Thử thách Nơi Đất Khách", "Trial in a Foreign Workplace"),
          body: EXT.fmt(
            "Hai năm sống tại {0}: rào cản ngôn ngữ và nỗi nhớ nhà luôn đè nặng, nay chủ sử dụng lao động đề nghị gia hạn hợp đồng tăng ca hoặc chuyển sang công việc tự do ngoài luồng thu nhập cao hơn nhưng mất giấy tờ bảo lãnh.",
            "Two years into {0}, language friction and homesickness weigh on you. An employer now offers strenuous legal overtime—or an off-the-books gig paying more without permit sponsorship.",
            nm
          ) + (ben ? EXT.fmt(" Người đồng hương {0} khuyên bạn nên giữ giấy tờ sạch.", " Fellow countryman {0} urges keeping clean legal status.", ben.name) : ""),
          choices: [
            { k: "save_grind", label: EXT.t("Chấp nhận làm đúng luật, gửi tiền về trả nợ & tiết kiệm", "Stick to legal hours, pay down debt & save"), sub: EXT.t("Ổn định · Tích lũy +tiền", "Secure · +Savings") },
            { k: "gray_gig", label: EXT.t("Ra ngoài làm chui kiếm nhanh hơn", "Take higher-cash off-the-books shifts"), sub: EXT.t("Tiền nhiều hơn · Rủi ro kiểm tra", "More cash · Permit risk") }
          ]
        };
      },
      apply: (k) => {
        const m = arcs().mig || {};
        m.stage = 3;
        if (k === "save_grind") {
          safeEff({ money: Math.round(safeInc(0.65)), hl: -2, sm: 3 });
          const ben = EXT.getBond("benefactor");
          if (ben) EXT.adjustBond(ben.id, 1, "Giữ vững chữ tín nơi đất khách.", "Stayed grounded abroad.");
          return EXT.t("Bạn miệt mài tăng ca hợp pháp, giữ sạch lý lịch cư trú và tích được khoản vốn quý.", "You ground through legal shifts, kept spotless papers, and stacked meaningful savings.");
        }
        if (rollP(0.62)) {
          safeEff({ money: Math.round(safeInc(1.15)), hl: -3 });
          return EXT.t("Chuyến làm thêm bên ngoài đem lại thu nhập bội thu dù lúc nào cũng thấp thỏm khi thấy xe tuần tra.", "Off-the-books shifts brought heavy cash, though every patrol siren spiked your pulse.");
        }
        safeEff({ money: -Math.round(safeInc(0.45)), h: -6 });
        S.migPen = 0.35;
        return EXT.t("Đợt kiểm tra giấy tờ bất ngờ khiến bạn bị phạt nặng và mất sạch số tiền làm thêm.", "A sudden labor inspection led to steep fines and wiped out your informal earnings.");
      }
    },
    ext_mig_crossroads: {
      ok: () => okBase() && arcs().mig && arcs().mig.stage === 3 && S.age >= (arcs().mig.startAge || 0) + 5,
      build: () => ({
        title: EXT.t("Ngã rẽ Gia hạn hay Chuẩn bị Hồi hương", "Long-Term Settlement or Return"),
        body: EXT.t(
          "Năm năm xa quê trôi qua nhanh chóng. Quê nhà nhắc tin cha mẹ ngày càng yếu, còn nơi đất khách bạn vừa đủ điều kiện nộp đơn xin thường trú dài hạn.",
          "Five years abroad flew past. Family back home notes aging parents, just as you qualify to apply for permanent residency here."
        ),
        choices: [
          { k: "settle", label: EXT.t("Nộp hồ sơ định cư dài hạn nơi đất khách", "Apply for long-term residency abroad"), sub: EXT.t("Giảm rào cản hội nhập · Mất gốc F2 ở quê", "Lower migrant penalty") },
          { k: "plan_return", label: EXT.t("Gom vốn và tay nghề chuẩn bị về quê lập nghiệp", "Pack capital & trade skills to return home"), sub: EXT.t("Chuẩn bị hồi hương", "Prepare homecoming") }
        ]
      }),
      apply: (k) => {
        const m = arcs().mig || {};
        if (k === "settle") {
          m.stage = 99;
          m.settled = true;
          S.migPen = 0.04;
          safeEff({ money: -Math.round(safeInc(0.25)), so: 4, h: 4 });
          EXT.addScar && EXT.addScar("diaspora_rooted", "Bén rễ cuộc đời mới nơi viễn xứ", "Put down permanent roots abroad");
          return EXT.t("Hồ sơ định cư được chấp thuận; gia đình bạn chính thức bén rễ lâu dài nơi đất mới.", "Residency was approved; your household now puts down permanent roots in this new homeland.");
        }
        m.stage = 4;
        safeEff({ h: 3 });
        return EXT.t("Bạn bắt đầu thanh lý đồ đạc, chuyển tiền về trước để chuẩn bị ngày trở lại quê hương.", "You began wrapping up local affairs and wiring savings ahead of going home.");
      }
    },
    ext_mig_return: {
      ok: () => okBase() && arcs().mig && arcs().mig.stage === 4,
      build: () => ({
        title: EXT.t("Ngày Trở Về Quê Cha Đất Tổ", "Return Home with Capital & Craft"),
        body: EXT.fmt(
          "Bạn đặt chân xuống sân bay quê nhà {0} mang theo kinh nghiệm tích lũy nhiều năm và số vốn gom góp. Bạn sẽ dùng thành quả viễn xứ này làm gì?",
          "Back in your birthplace {0} carrying years of hard-won know-how and savings, how will you deploy your return capital?",
          cName(arcs().mig.from || S.born)
        ),
        choices: [
          { k: "open_shop", label: EXT.t("Mở cơ sở làm ăn theo mô hình học được từ nước ngoài", "Launch an enterprise using skills learned abroad"), sub: EXT.t("Kích hoạt Cơ nghiệp Gia phả 2.0", "Seeds Dynasty Workshop") },
          { k: "buy_home", label: EXT.t("Xây sửa căn nhà khang trang cho cả gia đình", "Build/upgrade a sturdy family home"), sub: EXT.t("Nhà cửa +tài sản · Hạnh phúc +7", "House equity · Happiness +7") }
        ]
      }),
      apply: (k) => {
        const m = arcs().mig || {};
        const homeIso = m.from || S.born;
        if (homeIso && CBY && CBY[homeIso]) moveToCountry(homeIso, 0);
        m.stage = 99;
        if (k === "open_shop") {
          extF().enterpriseType = "workshop";
          safeEff({ money: Math.round(safeInc(0.35)), sm: 5, h: 6 });
          return EXT.t("Xưởng nhỏ áp dụng quy trình gọn gàng từ nước ngoài nhanh chóng hút khách khắp vùng.", "Your tidy foreign-inspired workshop quickly earned loyal neighborhood patronage.");
        }
        S.house = (S.house || 0) + Math.round(safeInc(2.1));
        safeEff({ h: 7, so: 5 });
        return EXT.t("Ngôi nhà mới khang trang mọc lên giữa xóm cũ, khép lại những năm tháng xa quê vất vả.", "A sturdy new family house rose on familiar soil, closing years of lonely toil abroad.");
      }
    },

    // =========================================================================
    // ARC 2 (4 cards): GIẤC MƠ AN CƯ & BÃO LÃI SUẤT (HOME OWNERSHIP ARC)
    // =========================================================================
    ext_home_dream: {
      ok: () => okBase() && S.age >= 24 && S.age <= 52 && (S.house || 0) === 0 && !arcs().home && (S.money || 0) >= 600,
      build: () => {
        const price = Math.round(safeInc(2.6));
        return {
          title: EXT.t("Cơ hội Mua Mảnh Đất & Căn Nhà Đầu Tiên", "Chance to Buy Your First Home"),
          body: EXT.fmt(
            "Chủ cũ đang rao bán một căn nhà nhỏ ở vị trí thuận tiện đi làm trị giá ~${0}. Nếu dốc toàn bộ tiền tiết kiệm làm vốn đối ứng và vay ngân hàng phần còn thiếu, gia đình bạn sẽ thoát cảnh thuê trọ.",
            "A modest home near your commute just listed for ~${0}. Pooling savings for a down payment plus a mortgage would end years of renting.",
            price.toLocaleString()
          ),
          choices: [
            { k: "stretch_buy", label: EXT.t("Quyết tâm vay ngân hàng mua nhà ngay", "Take the mortgage and buy now"), sub: EXT.t("Sở hữu nhà ngay · Gánh nợ lãi suất", "Own home · Debt risk") },
            { k: "wait_rent", label: EXT.t("Tiếp tục thuê trọ tích lũy thêm tránh rủi ro", "Keep renting to avoid heavy debt"), sub: EXT.t("An toàn tiền mặt", "Cash safe") }
          ]
        };
      },
      apply: (k) => {
        const a = arcs();
        if (k === "wait_rent") {
          a.home = { stage: 99, declined: true };
          safeEff({ so: 1 });
          return EXT.t("Bạn giữ chặt khoản tiền mặt phòng thân, tiếp tục cuộc sống thuê nhà gọn nhẹ.", "You guarded your cash cushion and stayed flexible as a renter.");
        }
        const price = Math.round(safeInc(2.6));
        const down = Math.min(Math.max(400, Math.round((S.money || 0) * 0.72)), Math.round(price * 0.45));
        safeEff({ money: -down });
        S.house = (S.house || 0) + price;
        S.debt = (S.debt || 0) + Math.max(0, price - down);
        a.home = { stage: 2, buyYr: getYr(), buyAge: S.age, mortgage: Math.max(0, price - down) };
        EXT.addScar && EXT.addScar("first_home", "Cắm cọc mua ngôi nhà đầu tiên", "Took a mortgage for a first home");
        EXT.unlockBadge && EXT.unlockBadge("hearth_builder");
        return EXT.t("Cầm cuốn sổ nhà đất trên tay sau nhiều năm ở trọ, cả nhà rưng rưng dọn đồ về tổ ấm mới.", "Stepping across your own threshold with the deed in hand moved the entire family to tears.");
      }
    },
    ext_home_rate_shock: {
      ok: () => okBase() && arcs().home && arcs().home.stage === 2 && S.age >= (arcs().home.buyAge || 0) + 2,
      build: () => {
        const buddy = EXT.getBond("childhood_friend") || EXT.getBond("partner_biz");
        const ch = [
          { k: "cut_bone", label: EXT.t("Thắt lưng buộc bụng, làm thêm giữ bằng được nhà", "Slash expenses & work extra to pay interest"), sub: EXT.t("Hạnh phúc -4 · Giữ nhà", "Hardship · Keep house") },
          { k: "sell_cut", label: EXT.t("Bán cắt lỗ trả nợ ngân hàng cho nhẹ đầu", "Sell to clear the bank loan"), sub: EXT.t("Mất nhà · Sạch nợ", "Lose home · Debt cleared") }
        ];
        if (buddy && buddy.trust >= 1) {
          ch.unshift({ k: "bond_loan", label: EXT.fmt("Nhờ {0} cho mượn nóng không lãi qua đợt thắt tín dụng", "Borrow interest-free from {0} to bridge payments", buddy.name), sub: EXT.t("Hiệu ứng Nhân duyên · Giữ nhà nhẹ nhàng", "Bond Lifeline · Keep home") });
        }
        return {
          title: EXT.t("Bão Lãi suất Thả nổi Đổ bộ", "Floating Mortgage Rate Shock"),
          body: EXT.t(
            "Lãi suất ngân hàng bất ngờ nhảy vọt để kiềm chế lạm phát khiến tiền trả góp hằng tháng tăng gần gấp rưỡi, đẩy ngân sách gia đình tới bờ vực.",
            "Central bank rate hikes sent your monthly mortgage payments jumping by nearly half, straining household cash flow to the breaking point."
          ),
          choices: ch
        };
      },
      apply: (k) => {
        const hm = arcs().home || {};
        if (k === "bond_loan") {
          const buddy = EXT.getBond("childhood_friend") || EXT.getBond("partner_biz");
          if (buddy) EXT.adjustBond(buddy.id, 1, "Cho bạn vay nóng lúc bão lãi suất.", "Backed mortgage payment during rate crunch.");
          EXT.unlockBadge && EXT.unlockBadge("butterfly_weaver");
          hm.stage = 3;
          safeEff({ so: 5, h: 3 });
          return EXT.t("Khoản vay ân tình không lãi giúp bạn trụ vững qua đỉnh bão lãi suất mà không phải bán đổ bán tháo mái ấm.", "A zero-interest loan from a trusted friend carried your household smoothly through the rate spike.");
        }
        if (k === "sell_cut") {
          S.house = 0;
          S.debt = 0;
          hm.stage = 99;
          safeEff({ money: Math.round(safeInc(0.4)), h: -5 });
          return EXT.t("Bạn đành ký bán ngôi nhà vừa sửa sang xong để thoát gánh nặng lãi ngân hàng nặng trĩu.", "You signed over the freshly painted house to escape crushing interest bills.");
        }
        hm.stage = 3;
        safeEff({ money: -Math.round(safeInc(0.28)), hl: -2, h: -4 });
        return EXT.t("Cả nhà ăn uống tằn tiện và nhận thêm việc buổi tối suốt hai năm trời để trả đủ tiền lãi ngân hàng.", "Two grueling years of bare-bones budgets and extra shifts kept the foreclosure notice off your door.");
      }
    },
    ext_home_fever_choice: {
      ok: () => okBase() && arcs().home && arcs().home.stage === 3 && (S.house || 0) > 0 && S.age >= (arcs().home.buyAge || 0) + 6,
      build: () => ({
        title: EXT.t("Sốt Đất hay Quy hoạch Mới quanh Khu ở", "Property Boom or Rezoning Notice"),
        body: EXT.t(
          "Khu vực nhà bạn bỗng thu hút hàng loạt dự án mới; giá nhà đất được trả cao gấp rưỡi lúc mua nhưng hàng xóm cũ cũng bắt đầu dọn đi dần.",
          "New transit and development projects pulled buyers into your neighborhood, lifting offers to 1.5x your purchase price while longtime neighbors weigh cashing out."
        ),
        choices: [
          { k: "cash_out", label: EXT.t("Chốt lời chuyển ra vùng ven rộng hơn & giữ tiền mặt", "Sell high and move to a roomier edge district"), sub: EXT.t("Tiền mặt tăng mạnh", "+Large cash reserve") },
          { k: "hold_roots", label: EXT.t("Giữ mái nhà gắn bó làm di sản cho con cháu", "Hold the home as a family heirloom"), sub: EXT.t("Gia phả 2.0 +Đất nhà", "Dynasty 2.0 Equity") }
        ]
      }),
      apply: (k) => {
        const hm = arcs().home || {};
        hm.stage = 4;
        if (k === "cash_out") {
          const windfall = Math.round((S.house || safeInc(2)) * 0.45);
          S.house = Math.round((S.house || safeInc(2)) * 0.65);
          S.debt = 0;
          safeEff({ money: windfall, h: 5 });
          return EXT.t("Giao dịch chốt lời thành công xóa sạch nợ cũ và để dư ra khoản vốn vững chắc phòng xa.", "Selling into the boom erased remaining debt and left a solid cash reserve beside a simpler home.");
        }
        S.house = Math.round((S.house || safeInc(2)) * 1.25);
        safeEff({ so: 4, h: 4 });
        return EXT.t("Bạn giữ lại căn nhà quen thuộc dưới tán cây cổ thụ, nâng tầm giá trị tài sản truyền đời cho gia phả.", "You kept the familiar house beneath shade trees, anchoring lasting family equity.");
      }
    },
    ext_home_hearth: {
      ok: () => okBase() && arcs().home && arcs().home.stage === 4 && S.age >= (arcs().home.buyAge || 0) + 11,
      build: () => ({
        title: EXT.t("Mái Ấm Tròn Đầy", "Mortgage-Free Hearth"),
        body: EXT.t(
          "Khoản góp cuối cùng cho ngôi nhà đã hoàn tất. Đứng giữa phòng khách chiều cuối tuần, bạn nhận ra mái nhà không chỉ là tường gạch mà là bến đỗ bình yên sau nửa đời người.",
          "The final payment on the house just cleared. Standing in the sunlit living room, the walls feel less like masonry than half a lifetime anchored in safety."
        ),
        choices: [
          { k: "feast", label: EXT.t("Mời họ hàng và hàng xóm bữa cơm tân gia muộn", "Host neighbors and kin for a celebratory dinner"), sub: EXT.t("Gắn kết +6 · Hạnh phúc +6", "Social +6 · Happiness +6") },
          { k: "invest_reno", label: EXT.t("Lắp điện mái nhà và sửa phòng cho con cháu", "Upgrade the roof & rooms for future heirs"), sub: EXT.t("Giá trị nhà +20%", "House value +20%") }
        ]
      }),
      apply: (k) => {
        const hm = arcs().home || {};
        hm.stage = 99;
        S.debt = 0;
        if (k === "invest_reno") {
          S.house = Math.round((S.house || safeInc(2)) * 1.2);
          safeEff({ h: 5 });
          return EXT.t("Căn nhà được gia cố khang trang, mát mẻ và tăng giá trị bền vững cho thế hệ sau.", "Thoughtful renovations turned the home even sturdier and brighter for the next generation.");
        }
        safeEff({ so: 6, h: 6 });
        return EXT.t("Tiếng cười nói râm ran khắp mái ấm trong ngày ăn mừng sạch nợ ngôi nhà đầu tiên.", "Laughter echoed across the dining room as kin toasted a debt-free roof.");
      }
    },

    // =========================================================================
    // ARC 3 (4 cards): VÙNG XÁM MƯU SINH & TIẾNG CÒI LƯƠNG TRI (GRAY ZONE & WHISTLEBLOWER)
    // =========================================================================
    ext_gray_tempt: {
      ok: () => okBase() && S.age >= 24 && S.age <= 54 && !arcs().gray && !["student", "retired"].includes(S.job),
      build: () => ({
        title: EXT.t("Lời Mời Trong Vùng Xám", "A Lucrative Gray-Area Offer"),
        body: EXT.t(
          "Giữa lúc áp lực tiền bạc đè nặng, một đầu mối đề nghị bạn ký khống hóa đơn vật tư hoặc bỏ qua lỗi kiểm định lô hàng phế phẩm để nhận ngay khoản 'hoa hồng' tương đương cả năm lương.",
          "While bills pile up, an insider quietly offers nearly a year's pay to sign inflated supply receipts—or look away from faulty quality checks."
        ),
        choices: [
          { k: "take_bribe", label: EXT.t("Nhắm mắt ký nhận khoản tiền lớn", "Sign off and pocket the cash"), sub: EXT.t("Tiền ngay +lớn · Nguy cơ lộ sau này", "Big cash · Audit risk") },
          { k: "blow_whistle", label: EXT.t("Từ chối và thu thập chứng cứ tố cáo sai phạm", "Refuse & report the dangerous shortcut"), sub: EXT.t("Lương tâm sáng · Rủi ro trả thù", "Integrity · Retaliation risk") },
          { k: "quiet_decline", label: EXT.t("Khéo léo thoái thác xin chuyển bộ phận khác", "Quietly step back without confronting"), sub: EXT.t("An toàn nhưng day dứt", "Safe yet uneasy") }
        ]
      }),
      apply: (k) => {
        const a = arcs();
        if (k === "take_bribe") {
          a.gray = { stage: 2, path: "corrupt", age: S.age };
          safeEff({ money: Math.round(safeInc(0.95)), h: -3 });
          return EXT.t("Phong bì tiền mặt nằm gọn trong túi nhưng đêm nào bạn cũng giật mình mỗi khi thấy số lạ gọi tới.", "The thick envelope padded your bank balance, though every unknown caller spiked your heart rate.");
        }
        if (k === "blow_whistle") {
          a.gray = { stage: 2, path: "whistle", age: S.age };
          EXT.addScar && EXT.addScar("whistleblower", "Dám đứng ra tố giác sai phạm", "Spoke out against unsafe malpractice");
          safeEff({ so: -3, h: 2 });
          return EXT.t("Bạn gửi hồ sơ chứng cứ lên thanh tra; ngay lập tức ánh nhìn dè chừng và lời đe dọa ngầm bắt đầu bủa vây.", "You submitted documented evidence to inspectors; icy stares and veiled warnings closed in almost immediately.");
        }
        a.gray = { stage: 99, path: "avoided" };
        safeEff({ h: -1 });
        return EXT.t("Bạn xin điều chuyển sang tổ khác để tránh xa vụ việc đen tối ấy.", "You quietly transferred departments to stay clear of the mess.");
      }
    },
    ext_gray_inquiry: {
      ok: () => okBase() && arcs().gray && arcs().gray.stage === 2 && arcs().gray.path === "corrupt" && S.age >= (arcs().gray.age || 0) + 3,
      build: () => ({
        title: EXT.t("Đoàn Thanh tra Độc lập Gõ Cửa", "Independent Auditors Knock"),
        body: EXT.t(
          "Ba năm sau, một sự cố xảy ra khiến cơ quan thanh tra lật lại toàn bộ hồ sơ ký duyệt cũ. Tên bạn nằm ngay trang ba của bản kê khai.",
          "Three years later, an accident triggers a forensic audit into past approvals—and your signature sits right on page three."
        ),
        choices: [
          { k: "confess", label: EXT.t("Tự giác nộp lại phần tiền và khai báo trung thực để hưởng khoan hồng", "Cooperatively return gains and testify truthfully"), sub: EXT.t("Mất tiền · Giữ tự do", "Heavy fine · Stay free") },
          { k: "cover_up", label: EXT.t("Cố tiêu hủy sổ sách và thuê luật sư cãi trắng", "Contest the charges aggressively"), sub: EXT.t("Xác suất thoát 45% · Nếu thua mất nhiều", "45% acquittal · Severe penalty") }
        ]
      }),
      apply: (k) => {
        const g = arcs().gray || {};
        g.stage = 99;
        if (k === "confess") {
          safeEff({ money: -Math.round(safeInc(1.1)), h: -5 });
          return EXT.t("Bạn mất phần lớn tiền tích lũy để khắc phục hậu quả nhưng tránh được án tù và khép lại chuỗi ngày nơm nớp.", "Paying full restitution wiped out your illicit profit yet spared you prison and bought back peaceful sleep.");
        }
        if (rollP(0.45)) {
          safeEff({ money: -Math.round(safeInc(0.55)), h: -2 });
          return EXT.t("Hồ sơ thiếu bằng chứng trực tiếp giúp bạn thoát tội trong gang tấc sau vụ kiện tốn kém.", "Procedural gaps got the case dismissed after steep legal bills, leaving a permanent chill at work.");
        }
        safeEff({ money: -Math.round(safeInc(1.6)), so: -8, h: -10 });
        S.job = "seeking";
        return EXT.t("Bản án kỷ luật giáng xuống: bạn bị sa thải, phạt nặng và mang tiếng suốt nhiều năm.", "The ruling landed hard: dismissal, steep penalties, and years of ruined professional reputation.");
      }
    },
    ext_whistle_stand: {
      ok: () => okBase() && arcs().gray && arcs().gray.stage === 2 && arcs().gray.path === "whistle" && S.age >= (arcs().gray.age || 0) + 2,
      build: () => ({
        title: EXT.t("Sức Ép Chèn Ép Người Tố Giác", "Retaliation Against the Whistleblower"),
        body: EXT.t(
          "Nhóm lợi ích tìm cách đẩy bạn xuống khâu việc nặng nhọc nhất và tung tin đồn xấu để buộc bạn tự nghỉ việc nhằm bưng bít vụ việc trước phiên điều trần.",
          "Factions pushed you onto grueling back-room shifts and spread rumors hoping to force your resignation before the public hearing."
        ),
        choices: [
          { k: "hold_line", label: EXT.t("Kiên trì bám trụ và giữ nhân chứng độc lập", "Hold your ground & protect evidence"), sub: EXT.t("Căng thẳng tinh thần · Tiến tới công lý", "Heavy strain · Justice awaits") },
          { k: "settle_leave", label: EXT.t("Nhận tiền hỗ trợ nghỉ việc trong im lặng", "Accept quiet severance & walk away"), sub: EXT.t("Thoát áp lực +ít tiền", "Relief +Modest severance") }
        ]
      }),
      apply: (k) => {
        const g = arcs().gray || {};
        if (k === "settle_leave") {
          g.stage = 99;
          S.job = "seeking";
          safeEff({ money: Math.round(safeInc(0.35)), h: 2 });
          return EXT.t("Bạn nhận khoản trợ cấp chuyển việc và rời khỏi môi trường ngột ngạt ấy.", "You took a modest buyout and walked out into cleaner air.");
        }
        g.stage = 3;
        safeEff({ hl: -2, h: -4, sm: 3 });
        return EXT.t("Những tháng ngày cô độc nhưng bạn không chùn bước; hồ sơ gốc đã được niêm phong gửi đúng nơi có thẩm quyền.", "Months of cold shoulders tested your nerves, yet your sealed dossier reached the independent tribunal intact.");
      }
    },
    ext_whistle_vindicate: {
      ok: () => okBase() && arcs().gray && arcs().gray.stage === 3 && arcs().gray.path === "whistle" && S.age >= (arcs().gray.age || 0) + 4,
      build: () => ({
        title: EXT.t("Ánh Sáng Minh Oan", "Public Vindication"),
        body: EXT.t(
          "Kết luận điều tra chính thức công bố sai phạm lớn mà bạn đã cảnh báo từ đầu — nhờ đó hàng trăm công nhân và người dân tránh được tai nạn nghiêm trọng.",
          "The final tribunal report confirmed every violation you had flagged—preventing a dangerous failure affecting hundreds of workers and residents."
        ),
        choices: [
          { k: "public_reform", label: EXT.t("Tham gia hội đồng giám sát an toàn mới", "Join the new safety oversight panel"), sub: EXT.t("Huy hiệu Lương tri · Gắn kết +8", "Badge · Social +8") },
          { k: "quiet_reward", label: EXT.t("Nhận tiền bồi thường danh dự rồi sống lặng lẽ", "Accept restitution and live peacefully"), sub: EXT.t("Tiền +lớn · Huy hiệu Lương tri", "+Cash restitution · Badge") }
        ]
      }),
      apply: (k) => {
        const g = arcs().gray || {};
        g.stage = 99;
        EXT.unlockBadge && EXT.unlockBadge("whistle_guardian");
        EXT.spawnBond && EXT.spawnBond("protege", { trust: 3, vi: "Đồng nghiệp trẻ kính trọng sự chính trực của bạn.", en: "Younger colleague inspired by your stand for integrity." });
        if (k === "public_reform") {
          safeEff({ so: 8, h: 7, sm: 4 });
          return EXT.t("Uy tín của bạn lan tỏa khắp ngành; bạn được bầu làm người bảo vệ quy chuẩn an toàn cho lớp thợ trẻ.", "Your credibility resonated across the trade; peers elected you to safeguard safety standards.");
        }
        safeEff({ money: Math.round(safeInc(0.85)), h: 6 });
        return EXT.t("Khoản bồi thường danh dự cùng lời xin lỗi công khai đã trả lại công bằng cho quãng thời gian bạn kiên định lẽ phải.", "Public apologies and rightful restitution closed one of the hardest yet proudest chapters of your life.");
      }
    },

    // =========================================================================
    // ARC 4 (4 cards): ĐẠI THIÊN TAI & TÌNH NGƯỜI TRONG HOẠN NẠN (DISASTER HEROISM)
    // =========================================================================
    ext_dis_onset: {
      ok: () => okBase() && S.age >= 18 && S.age <= 64 && !arcs().dis && getC() && String(getC().haz || "").length > 0,
      build: () => {
        const h = String((getC() && getC().haz) || "");
        const hazardName = h.includes("E") ? EXT.t("Động đất lớn", "Major Earthquake")
          : h.includes("F") || h.includes("C") ? EXT.t("Đại hồng thủy & Siêu bão", "Catastrophic Flood & Cyclone")
          : EXT.t("Hạn hán & Cháy rừng Lịch sử", "Historic Drought & Wildfire");
        return {
          title: EXT.fmt("Báo động Đỏ: {0}", "Red Alert: {0}", hazardName),
          body: EXT.fmt(
            "Thiên tai ({0}) ập tới dữ dội vượt mọi dự báo lịch sử tại {1}. Điện lưới mất hoàn toàn và giao thông chia cắt từng khu dân cư.",
            "An extreme disaster ({0}) struck {1} beyond historical forecasts, knocking out power grids and cutting off entire districts.",
            hazardName, cName(S.cur)
          ),
          choices: [
            { k: "evacuate", label: EXT.t("Thu gom giấy tờ khẩn cấp, đưa cả nhà sơ tán ngay", "Grab essentials and evacuate family immediately"), sub: EXT.t("An toàn sức khỏe · Thiệt hại tài sản", "High safety · Property loss") },
            { k: "sandbag_guard", label: EXT.t("Ở lại chằng chống nhà cửa và phụ đội xung kích khu phố", "Brace home & join neighborhood rescue watch"), sub: EXT.t("Cơ hội cứu người · Rủi ro chấn thương", "Heroic odds · Injury risk") }
          ]
        };
      },
      apply: (k) => {
        const a = arcs();
        if (k === "evacuate") {
          a.dis = { stage: 3, age: S.age, hero: false };
          safeEff({ money: -Math.round(safeInc(0.18)), hl: 1, h: -3 });
          return EXT.t("Gia đình bạn rút lên điểm cao tránh trú an toàn dù đồ đạc tầng trệt hư hại đáng kể.", "Your family reached high-ground shelters unharmed though ground-floor belongings took water and dust damage.");
        }
        a.dis = { stage: 2, age: S.age, hero: true };
        safeEff({ hl: -2, money: -Math.round(safeInc(0.12)) });
        return EXT.t("Giữa đêm mưa gió gầm rít, bạn khoác áo phao cầm đèn pin lao ra ngõ cùng thanh niên trong tổ dân phố.", "Beneath howling gusts and pitch-black streets, you grabbed a flashlight and waded out with neighbors.");
      }
    },
    ext_dis_neighbor_plea: {
      ok: () => okBase() && arcs().dis && arcs().dis.stage === 2,
      build: () => ({
        title: EXT.t("Tiếng Kêu Cứu Dưới Mái Sập", "Plea for Help Under Rising Water"),
        body: EXT.t(
          "Đoạn ngõ cụt cuối xóm bị chia cắt; tiếng đập cửa cầu cứu vang lên từ căn nhà có cụ già và em nhỏ mắc kẹt khi mực nước hoặc khói lửa đang dâng lên từng phút.",
          "At the flooded dead-end lane, frantic banging came from a house trapping an elderly resident and a child as danger climbed every minute."
        ),
        choices: [
          { k: "dive_save", label: EXT.t("Cột dây an toàn lao vào đưa cả hai người ra ngoài", "Tie a rope line and pull both to safety"), sub: EXT.t("Huy hiệu Tình người · Ân nhân trọn đời", "Storm Hero Badge · Lifelong Bond") },
          { k: "signal_crew", label: EXT.t("Gọi lực lượng cứu hộ chuyên nghiệp và đứng chỉ đường", "Summon professional rescue crew & guide them in"), sub: EXT.t("An toàn hơn · Mất nhiều thời gian", "Safer · Tense wait") }
        ]
      }),
      apply: (k) => {
        const d = arcs().dis || {};
        d.stage = 3;
        if (k === "dive_save") {
          EXT.spawnBond && EXT.spawnBond("benefactor", { trust: 4, vi: "Người gia đình bạn đã liều mình cứu sống giữa trận đại thiên tai.", en: "Family whose lives you saved during a historic natural disaster." });
          EXT.addScar && EXT.addScar("disaster_rescuer", "Liều mình cứu người giữa cơn đại họa", "Pulled neighbors from rising disaster waters");
          EXT.unlockBadge && EXT.unlockBadge("storm_hero");
          safeEff({ hl: -3, h: 6, so: 8 });
          return EXT.t("Bị vài vết xước rướm máu nhưng bạn kịp dìu cả hai người ra khỏi căn nhà sập đúng lúc đội xuồng cứu hộ vừa cập tới.", "Bruised and breathless, you carried both neighbors onto dry ground seconds before rescue boats arrived.");
        }
        safeEff({ so: 3, h: 1 });
        return EXT.t("Bạn giữ bình tĩnh chiếu đèn phát tín hiệu dẫn xuồng cứu hộ vào đúng mái nhà có người kẹt.", "Holding steady with flashlights, you guided professional responders right to the trapped roof.");
      }
    },
    ext_dis_relocate_or_stay: {
      ok: () => okBase() && arcs().dis && arcs().dis.stage === 3 && S.age >= (arcs().dis.age || 0) + 1,
      build: () => ({
        title: EXT.t("Sau Cơn Bão: Di Dời hay Dựng Lại Mái Nhà", "Aftermath: Relocate or Rebuild"),
        body: EXT.t(
          "Thiên tai rút đi để lại bùn đất ngổn ngang. Chính quyền địa phương đề xuất hỗ trợ đất tái định cư trên gò cao hoặc cấp vật tư nhỏ để sửa lại ngay trên nền đất cũ.",
          "Receding disaster waters left mud and cracked walls. Authorities offer relocation vouchers onto higher safe ground—or modest materials to rebuild on your original lot."
        ),
        choices: [
          { k: "relocate_high", label: EXT.t("Nhận suất tái định cư lên khu an toàn trên cao", "Accept safer high-ground relocation"), sub: EXT.t("An toàn dài hạn · Gắn kết cũ thưa dần", "Long-term safety") },
          { k: "rebuild_old", label: EXT.t("Cùng hàng xóm đắp nền nâng móng dựng lại ngay xóm cũ", "Raise foundations and rebuild with neighbors"), sub: EXT.t("Gắn kết +6 · Hao tiền sửa nhà", "Community +6 · Repair cost") }
        ]
      }),
      apply: (k) => {
        const d = arcs().dis || {};
        d.stage = 4;
        if (k === "relocate_high") {
          S.house = Math.max(S.house || 0, Math.round(safeInc(1.3)));
          safeEff({ hl: 2, h: 3 });
          return EXT.t("Khu dân cư mới trên gò cao khô ráo giúp cả gia đình an tâm trước những mùa thời tiết thất thường sau này.", "Higher ground in the new settlement relieved fears of future extreme storms.");
        }
        safeEff({ money: -Math.round(safeInc(0.24)), so: 6, h: 3 });
        return EXT.t("Xóm cũ lại rộn tiếng búa tiếng bay; hàng chục hộ đổi công giúp nhau dựng lại tường rào, giếng nước.", "Hammers rang out down the old lane as dozens of neighbors swapped labor raising walls above flood lines.");
      }
    },
    ext_dis_memorial: {
      ok: () => okBase() && arcs().dis && arcs().dis.stage === 4 && S.age >= (arcs().dis.age || 0) + 5,
      build: () => ({
        title: EXT.t("Năm Năm Sau Trận Thiên Tai Lịch Sử", "Five Years After the Great Storm"),
        body: EXT.t(
          "Khu phố tổ chức buổi tưởng niệm và diễn tập cộng đồng nhân mốc năm năm sau đại họa. Cây xanh mới trồng dọc bờ kè nay đã tỏa bóng râm.",
          "Your district holds a five-year remembrance and readiness drill. Saplings planted along the reinforced levee now cast afternoon shade."
        ),
        choices: [
          { k: "lead_drill", label: EXT.t("Chia sẻ kinh nghiệm sống sót cho lớp trẻ trong xóm", "Teach neighborhood youth emergency preparedness"), sub: EXT.t("Tri thức +2 · Gắn kết +4", "Smarts +2 · Social +4") },
          { k: "quiet_candle", label: EXT.t("Thắp ngọn nến tri ân sự sống bình an hôm nay", "Light a quiet candle in gratitude"), sub: EXT.t("Hạnh phúc +5", "Happiness +5") }
        ]
      }),
      apply: (k) => {
        arcs().dis.stage = 99;
        if (k === "lead_drill") {
          safeEff({ sm: 2, so: 4, h: 3 });
          return EXT.t("Những kỹ năng cứu hộ giản dị mà bạn truyền lại giúp cả khu dân cư thêm vững vàng trước thiên tai.", "Practical preparedness lessons you shared left the entire neighborhood markedly more resilient.");
        }
        safeEff({ h: 5 });
        return EXT.t("Ngồi bên ánh nến ấm áp, bạn thấy quý trọng từng ngày yên bình tưởng như bình thường nhất.", "In warm candlelight, ordinary quiet afternoons felt like an earned blessing.");
      }
    },

    // =========================================================================
    // ARC 5 (4 cards): SÓNG GIÓ HÔN NHÂN & ĐỨA TRẺ MỒ CÔI (MARRIAGE & FOSTER)
    // =========================================================================
    ext_fam_strain: {
      ok: () => okBase() && S.age >= 28 && S.age <= 55 && S.fam && S.fam.married && S.fam.partner && S.fam.partner.alive && !arcs().mar,
      build: () => ({
        title: EXT.t("Khoảng Lặng Nặng Nề Trong Hôn Nhân", "Quiet Drift Inside a Marriage"),
        body: EXT.t(
          "Cơm áo gạo tiền, việc nhà và kỳ vọng khác nhau khiến hai vợ chồng ít trò chuyện hẳn đi suốt nửa năm nay; mỗi cuộc trao đổi ngắn dễ bùng thành tranh cãi.",
          "Work fatigue, tight bills, and unspoken expectations cooled conversation at home for months; small remarks kept sparking sharp arguments."
        ),
        choices: [
          { k: "talk_honest", label: EXT.t("Sắp một buổi tối nói chuyện thẳng thắn, chia sẻ lại việc nhà", "Set an honest evening to rebuild shared routines"), sub: EXT.t("Cơ hội hàn gắn sâu sắc", "Repair & closeness") },
          { k: "bottle_up", label: EXT.t("Tránh mặt ôm thêm việc, mặc kệ thời gian trôi", "Bury yourself in extra shifts to avoid conflict"), sub: EXT.t("Hạnh phúc -4 · Rạn nứt kéo dài", "Drifting further apart") }
        ]
      }),
      apply: (k) => {
        const a = arcs();
        a.mar = { stage: 2, age: S.age, mended: k === "talk_honest" };
        if (k === "talk_honest") {
          safeEff({ h: 4, so: 4 });
          return EXT.t("Cả hai cùng khóc cùng lắng nghe suốt đêm hôm ấy, tháo gỡ được nhiều nút thắt chất chứa bao tháng.", "Talking past midnight let both of you lay down months of bottled exhaustion.");
        }
        safeEff({ h: -4, so: -3, money: Math.round(safeInc(0.08)) });
        return EXT.t("Căn nhà trở nên lặng lẽ đến ngột ngạt khi hai người sống cạnh nhau như hai người trọ cùng mái.", "Days turned stiffly polite—two people sharing keys rather than lives.");
      }
    },
    ext_fam_turning: {
      ok: () => okBase() && arcs().mar && arcs().mar.stage === 2 && S.age >= (arcs().mar.age || 0) + 3,
      build: () => ({
        title: EXT.t("Ngã Rẽ Chung Đôi Sau Ba Năm", "Crossroads of Commitment"),
        body: EXT.t(
          "Nhìn lại ba năm đầy thử thách vừa qua, mối quan hệ gia đình đứng trước thời khắc quyết định: tiếp tục cùng nắm tay đi hết chặng đường dài hay giải thoát cho nhau nhẹ nhàng.",
          "After three testing years, your marriage stands at a clear fork: renew commitment side-by-side or separate respectfully."
        ),
        choices: [
          { k: "recommit", label: EXT.t("Nắm tay làm lại từ đầu, trân trọng người bạn đời bên cạnh", "Renew vows and walk forward together"), sub: EXT.t("Hạnh phúc +7 · Gắn kết +6", "Happiness +7 · Bond +6") },
          { k: "part_peace", label: EXT.t("Chia tay trong tôn trọng để cả hai tìm bình yên riêng", "Part amicably for each other's peace"), sub: EXT.t("Tài sản chia nhẹ · Thanh thản", "Amicable separation") }
        ]
      }),
      apply: (k) => {
        arcs().mar.stage = 99;
        if (k === "recommit") {
          safeEff({ h: 7, so: 6 });
          return EXT.t("Hai bạn bắt đầu lại thói quen đi dạo buổi tối, biến những vết rạn cũ thành sự thấu hiểu sâu sắc hơn.", "Evening walks returned to your routine, turning old fractures into seasoned understanding.");
        }
        if (S.fam && S.fam.partner) S.fam.partner.divorced = true;
        S.fam.married = false;
        safeEff({ money: -Math.round(safeInc(0.20)), h: 2 });
        return EXT.t("Cuộc chia tay diễn ra văn minh không oán trách; mỗi người giữ lại sự tôn trọng cho quãng đời từng chung bước.", "Parting with mutual grace left room for calm healing on both sides.");
      }
    },
    ext_fam_orphan_take: {
      ok: () => okBase() && S.age >= 28 && S.age <= 52 && !arcs().foster && !EXT.getBond("foster_child") && (S.money || 0) >= 350,
      build: () => ({
        title: EXT.t("Đứa Trẻ Mồ Côi Cần Một Mái Nhà", "An Orphaned Child Needs Shelter"),
        body: EXT.t(
          "Sau biến cố mất người thân ở họ hàng hoặc hàng xóm sát vách, một bé thơ mồ côi đứng bơ vơ trước nguy cơ phải vào trại mồ côi xa lạ. Nhà bạn tuy không dư dả nhưng còn một chiếc giường nhỏ.",
          "After tragedy struck a relative's or neighbor's household, an orphaned child faces transfer to an overcrowded facility. Your budget is modest, yet a spare cot waits."
        ),
        choices: [
          { k: "adopt_child", label: EXT.t("Đón bé về nuôi dưỡng như con ruột trong nhà", "Welcome the child into your home as your own"), sub: EXT.t("Tốn thêm chi phí · Nhân duyên Con nuôi", "+Living expenses · Foster Child Bond") },
          { k: "chip_fund", label: EXT.t("Đóng góp tiền học phí định kỳ nhưng gửi bé ở bên họ hàng khác", "Support school fees while kin hosts them"), sub: EXT.t("Tiền -ít · Gắn kết +3", "Modest gift · Social +3") }
        ]
      }),
      apply: (k) => {
        const a = arcs();
        if (k === "chip_fund") {
          a.foster = { stage: 99, adopted: false };
          safeEff({ money: -Math.round(safeInc(0.10)), so: 3, h: 2 });
          return EXT.t("Khoản trợ cấp hằng năm bạn gửi giúp đứa trẻ vẫn được cắp sách tới trường đàng hoàng.", "Your steady tuition stipends ensured the youngster stayed safely in school.");
        }
        const fc = EXT.spawnBond && EXT.spawnBond("foster_child", { trust: 3, vi: "Đứa trẻ mồ côi bạn đón về nuôi dưỡng từ tấm lòng nhân ái.", en: "Orphaned child raised inside your household." });
        a.foster = { stage: 2, startAge: S.age, adopted: true, name: fc ? fc.name : "" };
        EXT.addScar && EXT.addScar("foster_parent", "Cưu mang nuôi nấng một mảnh đời cơ nhỡ", "Raised an orphaned youngster as your own");
        safeEff({ money: -Math.round(safeInc(0.24)), h: 6, so: 6 });
        return EXT.fmt("Dù bữa cơm phải chia thêm một phần, tiếng gọi 'bố/mẹ' rụt rè đầu tiên của {0} khiến căn nhà ấm lên lạ kỳ.", "Though portions stretched thinner, {0}'s shy first laughter warmed every corner of the house.", fc ? fc.name : EXT.t("bé", "the child"));
      }
    },
    ext_fam_orphan_bloom: {
      ok: () => okBase() && arcs().foster && arcs().foster.stage === 2 && S.age >= (arcs().foster.startAge || 0) + 12,
      build: () => {
        const fc = EXT.getBond("foster_child");
        return {
          title: EXT.t("Ngày Trưởng Thành Của Đứa Con Nuôi", "Your Adopted Child Comes of Age"),
          body: EXT.fmt(
            "Mười hai năm thấm thoắt trôi qua; {0} — đứa bé bơ vơ ngày nào — nay đã khôn lớn thành người trưởng thành tự lập, quay về cúi đầu cảm tạ công dưỡng dục của bạn.",
            "Twelve years rolled by; {0}, once the quiet orphaned youngster at your door, now steps into steady adulthood with deep gratitude.",
            (fc && fc.name) || (arcs().foster && arcs().foster.name) || EXT.t("người con nuôi", "your foster child")
          ),
          choices: [
            { k: "bless_wings", label: EXT.t("Khuyên con tự tin bay xa xây dựng cuộc đời riêng", "Bless their wings to chase their own horizon"), sub: EXT.t("Hạnh phúc +9 · Nhân duyên bền", "Happiness +9 · Deep Bond") },
            { k: "build_together", label: EXT.t("Đón con cùng góp sức đỡ đần gia đình lúc xế chiều", "Share family enterprise & mutual support"), sub: EXT.t("Tiền +lớn · Gắn kết +7", "+Family support · Social +7") }
          ]
        };
      },
      apply: (k) => {
        arcs().foster.stage = 99;
        const fc = EXT.getBond("foster_child");
        if (fc) EXT.adjustBond(fc.id, 2, "Trưởng thành thành công, khắc cốt ghi tâm ân tình.", "Came of age deeply grateful.");
        EXT.unlockBadge && EXT.unlockBadge("butterfly_weaver");
        if (k === "build_together") {
          safeEff({ money: Math.round(safeInc(0.45)), h: 7, so: 7 });
          return EXT.t("Lòng tốt gieo từ hơn một thập kỷ trước nay trở thành điểm tựa hiếu thảo vững chắc cho tuổi già của bạn.", "Kindness sown over a decade ago returned as tender devotion in your later years.");
        }
        safeEff({ h: 9, so: 5 });
        return EXT.t("Nhìn con bước ra đời tự tin và tử tế là phần thưởng lớn lao nhất đời bạn từng nhận được.", "Watching them stride forward with confidence felt greater than any trophy.");
      }
    },

    // =========================================================================
    // ARC 6 (3 cards): TRANH CHẤP HƯƠNG HỎA (INHERITANCE LAND DISPUTE)
    // =========================================================================
    ext_kin_land_dispute: {
      ok: () => okBase() && S.age >= 36 && S.age <= 64 && !arcs().kin && S.fam && ((S.fam.older || 0) + (S.fam.younger || 0)) > 0,
      build: () => ({
        title: EXT.t("Sóng Gió Phân Chia Mảnh Đất Hương Hỏa", "Sibling Dispute Over Family Land"),
        body: EXT.t(
          "Giá đất quê tăng lên khi đường mới mở qua xã; anh chị em trong họ bắt đầu tranh cãi gay gắt xem nên bán chia đều tiền mặt hay giữ lại làm nơi thờ tự tổ tiên.",
          "With land prices climbing back home, siblings clash fiercely over selling the ancestral plot for cash versus preserving the family memorial home."
        ),
        choices: [
          { k: "buyout_keep", label: EXT.t("Bù phần tiền mặt trả anh em để giữ nguyên mảnh đất hương hỏa", "Buy out siblings' shares to preserve the ancestral house"), sub: EXT.t("Tốn tiền · Gia phả 2.0 giữ đất", "High cost · Keeps homestead") },
          { k: "split_cash", label: EXT.t("Đồng thuận bán chia đều phần mỗi người", "Agree to sell and split proceeds equally"), sub: EXT.t("Nhận tiền mặt · Nguôi ngoai nhanh", "+Cash share") },
          { k: "fight_claim", label: EXT.t("Kiên quyết đòi phần lớn hơn vì mình gánh vác nhiều nhất", "Contest legally for the lion's share"), sub: EXT.t("Rạn nứt họ hàng · Rủi ro kiện tụng", "Family rift · Court battle") }
        ]
      }),
      apply: (k) => {
        const a = arcs();
        if (k === "split_cash") {
          a.kin = { stage: 99, outcome: "split" };
          safeEff({ money: Math.round(safeInc(0.75)), h: -1 });
          return EXT.t("Đất hương hỏa đổi chủ lấy khoản tiền chia đều; dù hơi tiếc nhưng anh em giữ được hòa khí.", "Proceeds split cleanly; a wistful farewell, yet sibling peace remained intact.");
        }
        if (k === "buyout_keep") {
          a.kin = { stage: 3, outcome: "kept", age: S.age };
          const price = Math.round(safeInc(0.9));
          safeEff({ money: -price, so: 4, h: 4 });
          S.house = (S.house || 0) + Math.round(price * 1.4);
          return EXT.t("Bạn gồng mình vay mượn trả phần chênh cho anh chị em để giữ trọn nếp nhà cũ của ông bà.", "You stretched every spare dollar to pay siblings fairly and preserve the ancestral roof.");
        }
        a.kin = { stage: 2, outcome: "sued", age: S.age };
        EXT.spawnBond && EXT.spawnBond("rival", { trust: -2, vi: "Mâu thuẫn sâu sắc với người thân vì tranh chấp đất đai.", en: "Deep rift over family estate division." });
        safeEff({ h: -6, so: -7 });
        return EXT.t("Đơn kiện gửi đi cũng là lúc những bữa cơm giỗ chung gia tộc chính thức tan rã trong im lặng nặng nề.", "The legal filing froze holiday gatherings into years of bitter silence.");
      }
    },
    ext_kin_court_or_yield: {
      ok: () => okBase() && arcs().kin && arcs().kin.stage === 2 && S.age >= (arcs().kin.age || 0) + 3,
      build: () => ({
        title: EXT.t("Phiên Hòa Giải Tranh Chấp Gia Tộc", "Family Mediation Hearing"),
        body: EXT.t(
          "Ba năm theo kiện tốn kém tiền án phí và sức khỏe. Trước bàn hòa giải, các bô lão trong họ khuyên nhủ hai bên nhường nhau một bước.",
          "Three exhausting years of legal fees later, community elders urge a dignified compromise at the mediation table."
        ),
        choices: [
          { k: "compromise", label: EXT.t("Gật đầu hòa giải công bằng, hàn gắn tình máu mủ", "Accept fair mediation and heal the rift"), sub: EXT.t("Gắn kết +5 · Hạnh phúc +4", "Reconcile · Relief") },
          { k: "win_all", label: EXT.t("Theo đuổi bản án đến cùng bất chấp cạn tình", "Push verdict to the bitter end"), sub: EXT.t("Rủi ro tiền + · Mất tình thân", "All-or-nothing cash · Estranged") }
        ]
      }),
      apply: (k) => {
        arcs().kin.stage = 3;
        if (k === "compromise") {
          safeEff({ money: Math.round(safeInc(0.45)), so: 5, h: 4 });
          const r = EXT.getBond("rival");
          if (r) EXT.adjustBond(r.id, 2, "Nhường bước hòa giải tranh chấp gia đình.", "Settled family dispute peacefully.");
          return EXT.t("Buổi hòa giải kết thúc bằng cái bắt tay nghẹn ngào; mảnh đất được chia hợp lý và gánh nặng thù hận được buông bỏ.", "The hearing closed with overdue handshakes, lifting years of heavy anger.");
        }
        if (rollP(0.5)) {
          safeEff({ money: Math.round(safeInc(1.1)), so: -8, h: -4 });
          return EXT.t("Bạn thắng kiện phần đất giá trị nhất, nhưng từ đó bước ra đường không còn anh em nào ghé cửa hỏi thăm.", "You won the title outright—yet family holidays passed behind closed doors ever after.");
        }
        safeEff({ money: -Math.round(safeInc(0.45)), so: -8, h: -7 });
        return EXT.t("Bản án bác yêu cầu khiến bạn vừa mất tiền án phí nặng vừa đánh mất luôn tình thân.", "Losing the appeal drained legal fees and severed kinship all at once.");
      }
    },
    ext_kin_ancestral_peace: {
      ok: () => okBase() && arcs().kin && arcs().kin.stage === 3 && S.age >= (arcs().kin.age || 0) + 8,
      build: () => ({
        title: EXT.t("Ngày Hội Ngộ Dưới Mái Nhà Cũ", "Gathering Under the Old Roof"),
        body: EXT.t(
          "Nhiều năm qua đi, tóc ai cũng đã điểm bạc. Lớp con cháu đứng ra tổ chức buổi sum họp đại gia đình tại chính quê gốc.",
          "Years softened sharp edges as the younger generation organized an extended family reunion back in the ancestral hometown."
        ),
        choices: [
          { k: "host_warm", label: EXT.t("Mở rộng cửa đón mọi người về ăn bữa cơm đoàn tụ", "Open your doors warmly to the whole clan"), sub: EXT.t("Hạnh phúc +6 · Gắn kết +7", "Happiness +6 · Kinship +7") },
          { k: "plant_tree", label: EXT.t("Cùng con cháu trồng cây lưu niệm ghi nhớ nguồn cội", "Plant a lineage tree with younger heirs"), sub: EXT.t("Gia phả +Ký ức · Hạnh phúc +5", "Dynasty Keepsake · +5 Happy") }
        ]
      }),
      apply: (k) => {
        arcs().kin.stage = 99;
        safeEff({ h: 6, so: 7 });
        return k === "plant_tree"
          ? EXT.t("Gốc cây xanh mới trồng giữa sân nhà trở thành chứng nhân nhắc con cháu nhớ đường tìm về cội nguồn.", "A new sapling in the courtyard stood as a quiet promise for grandchildren to remember their roots.")
          : EXT.t("Tiếng trẻ con chạy nhảy cười đùa làm bừng sáng gian nhà cũ sau bao năm dài lặng lẽ.", "Grandchildren's laughter filled the old timber room with long-missed warmth.");
      }
    },

    // =========================================================================
    // ARC 7 (4 cards): NĂNG KHIẾU VƯƠN LÊN TỪ KHỐN KHÓ (UNDERDOG TALENT)
    // =========================================================================
    ext_tal_discovery: {
      ok: () => okBase() && S.age >= 12 && S.age <= 20 && !arcs().tal && ((S.tal && S.tal >= 55) || (S.st && S.st.sm >= 58) || rollP(0.35)),
      build: () => ({
        title: EXT.t("Hạt Giống Năng Khiếu Nơi Gian Khó", "A Hidden Gift Spotted Early"),
        body: EXT.t(
          "Một huấn luyện viên hoặc thầy dạy năng khiếu vô tình thấy bạn thể hiện vượt trội (thể thao/âm nhạc/tay nghề) trên sân bãi thô sơ và ngỏ ý nhận dìu dắt không lấy học phí nếu chịu khổ luyện mỗi sáng sớm.",
          "A coach or master noticed rare raw talent on a dusty field/workshop and offered free dawn training—demanding ruthless discipline."
        ),
        choices: [
          { k: "commit_dawn", label: EXT.t("Thức dậy từ 5 giờ sáng theo thầy rèn luyện nghiêm ngặt", "Wake at 5 a.m. daily for strict mentorship"), sub: EXT.t("Sinh Mentor · Đánh đổi sức lực", "Spawns Mentor · Intense effort") },
          { k: "stay_casual", label: EXT.t("Giữ làm niềm vui nhẹ nhàng, ưu tiên phụ việc nhà", "Keep it as a casual hobby"), sub: EXT.t("Thoải mái · Không áp lực", "Balanced life") }
        ]
      }),
      apply: (k) => {
        const a = arcs();
        if (k === "stay_casual") {
          a.tal = { stage: 99 };
          safeEff({ h: 3, so: 2 });
          return EXT.t("Bạn giữ đam mê như khoảng trời riêng thư giãn sau giờ học và phụ giúp gia đình.", "You kept the passion light and joyful alongside everyday chores.");
        }
        const m = EXT.spawnBond && EXT.spawnBond("mentor", { trust: 2, vi: "Người thầy đầu tiên phát hiện năng khiếu và rèn bạn từ 5 giờ sáng.", en: "Early mentor who drilled your raw talent before sunrise." });
        a.tal = { stage: 2, startAge: S.age, mentorName: m ? m.name : "" };
        safeEff({ sm: 4, hl: 3, h: 3 });
        return EXT.fmt("Dưới sự rèn giũa khắt khe của {0}, từng buổi tập lúc sương sớm dần mài giũa bạn sắc bén vượt bạn bè cùng lứa.", "Under {0}'s demanding dawn drills, ragged energy gradually forged sharp skill.", m ? m.name : EXT.t("thầy", "the mentor"));
      }
    },
    ext_tal_sacrifice: {
      ok: () => okBase() && arcs().tal && arcs().tal.stage === 2 && S.age >= (arcs().tal.startAge || 0) + 3,
      build: () => ({
        title: EXT.t("Ngã Rẽ Đầu Tư Tương Lai", "All-In Before National Trials"),
        body: EXT.t(
          "Giải đấu hoặc kỳ tuyển chọn cấp quốc gia sắp mở. Để đi xa hơn cần mua dụng cụ đạt chuẩn và tạm gác công việc làm thêm kiếm tiền.",
          "National selections are approaching—requiring proper gear and months off part-time work to train full-time."
        ),
        choices: [
          { k: "push_all", label: EXT.t("Dốc sức thi đấu hết mình cho giấc mơ lớn", "Commit everything to the selection trials"), sub: EXT.t("Tốn tiền · Cơ hội tỏa sáng", "Costs cash · Breakthrough shot") },
          { k: "part_work", label: EXT.t("Chia đôi sức vừa làm thêm vừa tập để đỡ gánh nhà", "Split hours between work and practice"), sub: EXT.t("An toàn tiền · Khó vào sâu", "Balanced · Harder climb") }
        ]
      }),
      apply: (k) => {
        const t = arcs().tal || {};
        t.stage = 3;
        t.allIn = k === "push_all";
        if (k === "push_all") {
          safeEff({ money: -Math.round(safeInc(0.22)), hl: 2, sm: 5 });
          return EXT.t("Cả nhà gom góp tin tưởng giao bạn bộ đồ nghề chuẩn mực cho trận đánh lớn đầu đời.", "Family pooled spare bills so you could step into qualifiers properly equipped.");
        }
        safeEff({ money: Math.round(safeInc(0.06)), hl: -1, sm: 2 });
        return EXT.t("Bạn xoay xở vất vả giữa ca làm buổi tối và sân tập sáng, bước vào kỳ thi trong trạng thái thiếu ngủ.", "Juggling shifts and practice kept cash flowing while testing your stamina.");
      }
    },
    ext_tal_setback: {
      ok: () => okBase() && arcs().tal && arcs().tal.stage === 3 && S.age >= (arcs().tal.startAge || 0) + 6,
      build: () => ({
        title: EXT.t("Cú Chững Chấn Thương Hay Thất Bại Sát Nút", "Injury & Setback Before the Peak"),
        body: EXT.t(
          "Chấn thương hoặc cú trượt điểm sát nút ở vòng chung kết khiến giấc mơ đỉnh cao tưởng chừng sụp đổ ngay trước vạch đích.",
          "An injury or razor-thin miss at the finals threatened to shatter years of dawn training overnight."
        ),
        choices: [
          { k: "rehab_coach", label: EXT.t("Chuyển sang rèn luyện bền bỉ & dẫn dắt lớp đàn em mới", "Rehabilitate patiently & mentor younger talent"), sub: EXT.t("Sinh Đàn em · Phục hồi vững", "Spawns Protégé · Steady rebirth") },
          { k: "final_comeback", label: EXT.t("Nghiến răng phục hồi thi lại thêm một mùa quyết định", "Grit through rehab for one last comeback"), sub: EXT.t("Xác suất bứt phá 55%", "55% glory breakthrough") }
        ]
      }),
      apply: (k) => {
        const t = arcs().tal || {};
        t.stage = 4;
        if (k === "final_comeback" && rollP(0.55)) {
          t.glory = true;
          EXT.addScar && EXT.addScar("talent_master", "Tỏa sáng sau chấn thương từ gian khó", "Rose from humble roots to national acclaim");
          safeEff({ h: 9, money: Math.round(safeInc(0.95)), so: 7 });
          return EXT.t("Màn lội ngược dòng ngoạn mục giúp tên tuổi bạn được vinh danh, đổi thay hoàn toàn vị thế kinh tế của gia đình!", "A gritty comeback clinched podium recognition, lifting your family's standing overnight.");
        }
        EXT.spawnBond && EXT.spawnBond("protege", { trust: 3, vi: "Học trò kế thừa ngọn lửa đam mê từ bạn.", en: "Young apprentice carrying forward your hard-won craft." });
        safeEff({ hl: k === "final_comeback" ? -3 : 2, h: 4, sm: 4 });
        return EXT.t("Không giành huy chương cao nhất, bạn truyền lại toàn bộ giáo án mồ hôi cho thế hệ trẻ hơn mình ngày xưa.", "Though the podium slipped away, passing your playbook to eager newcomers healed the sting.");
      }
    },
    ext_tal_legacy: {
      ok: () => okBase() && arcs().tal && arcs().tal.stage === 4 && S.age >= (arcs().tal.startAge || 0) + 14,
      build: () => ({
        title: EXT.t("Ngọn Lửa Truyền Tiếp Thế Hệ", "Passing the Torch Years Later"),
        body: EXT.t(
          "Nhiều năm sau giải đấu năm nào, một lớp trẻ trong vùng cầm tấm ảnh cũ tìm tới nhờ bạn mở lớp hướng dẫn cuối tuần.",
          "Years on, local youth track down your old clippings asking for weekend coaching."
        ),
        choices: [
          { k: "teach_free", label: EXT.t("Mở lớp truyền lửa miễn phí cuối tuần cho trẻ nghèo", "Run a free weekend clinic for local kids"), sub: EXT.t("Gắn kết +7 · Hạnh phúc +6", "Social +7 · Happy +6") },
          { k: "pro_academy", label: EXT.t("Mở trung tâm đào tạo bài bản tạo nguồn thu ổn định", "Open a structured paid academy"), sub: EXT.t("Tiền +ổn định · Gia phả", "+Steady income") }
        ]
      }),
      apply: (k) => {
        arcs().tal.stage = 99;
        if (k === "teach_free") {
          safeEff({ so: 7, h: 6 });
          return EXT.t("Sân bãi cuối tuần rộn tiếng hò reo của lũ trẻ mang đúng khát vọng thuở thiếu thời của bạn.", "Weekend courts rang with kids chasing the exact dream you once held.");
        }
        safeEff({ money: Math.round(safeInc(0.55)), h: 5 });
        return EXT.t("Trung tâm đào tạo uy tín mang lại thu nhập bền vững đồng thời ươm mầm nhiều tài năng trẻ.", "Your respected academy balanced steady earnings with spotting tomorrow's stars.");
      }
    },

    // =========================================================================
    // ARC 8 (3 cards): KHỦNG HOẢNG TUỔI 45 & CÚ RẼ MUỘN (MIDLIFE REINVENTION)
    // =========================================================================
    ext_mid_crossroad: {
      ok: () => okBase() && S.age >= 42 && S.age <= 54 && !arcs().mid,
      build: () => ({
        title: EXT.t("Khủng Hoảng Tuổi 45: Hụt Hẫng Giữa Dốc Đời", "Midlife Crossroads at 45"),
        body: EXT.t(
          "Bước qua tuổi bốn lăm, cơ thể hay mỏi nhừ vào sáng sớm, nghề nghiệp cũ chững lại trong khi chi phí gia đình vẫn đều đặn. Bạn đứng trước câu hỏi có dám đổi hướng muộn màng không?",
          "Mid-forties mornings bring stiffer joints, stagnant work prospects, and relentless household bills. Do you risk a late-career pivot now?"
        ),
        choices: [
          { k: "pivot_new", label: EXT.t("Dám học kỹ năng mới chuyển sang nghề thực tế vững hơn", "Retrain boldly into a practical second career"), sub: EXT.t("Hao sức ngắn hạn · Đổi vận trung niên", "Short dip · Fresh runway") },
          { k: "steady_fort", label: EXT.t("Tối giản chi tiêu, giữ chắc công việc quen tới tuổi hưu", "Trim lifestyle and hold steady until retirement"), sub: EXT.t("An toàn · Sức khỏe ưu tiên", "Protect health & calm") }
        ]
      }),
      apply: (k) => {
        const a = arcs();
        if (k === "steady_fort") {
          a.mid = { stage: 99, pivoted: false };
          safeEff({ hl: 3, h: 3 });
          return EXT.t("Bạn buông bớt tham vọng viển vông, chọn nhịp sống điều độ để giữ gìn sức khỏe bên gia đình.", "Setting aside frantic comparisons, you paced your days to protect health and quiet moments.");
        }
        a.mid = { stage: 2, age: S.age };
        safeEff({ money: -Math.round(safeInc(0.20)), sm: 5, hl: -2 });
        return EXT.t("Bắt đầu làm lính mới ở tuổi 45 không dễ chịu chút nào, nhưng đầu óc lại háo hức như thuở đôi mươi.", "Being the oldest beginner in training felt awkward—yet weirdly energizing.");
      }
    },
    ext_mid_reinvent: {
      ok: () => okBase() && arcs().mid && arcs().mid.stage === 2 && S.age >= (arcs().mid.age || 0) + 3,
      build: () => ({
        title: EXT.t("Trái Ngọt Muộn Màng", "Late-Career Turning Point"),
        body: EXT.t(
          "Kinh nghiệm sống điềm tĩnh cộng với chứng chỉ kỹ năng mới giúp bạn vượt trội đám đông trẻ tuổi thiếu kiên nhẫn. Một vị trí quản lý hoặc dự án độc lập đang mở ra.",
          "Seasoned judgment paired with fresh technical skill set you apart; a supervisory lead or independent practice role just opened."
        ),
        choices: [
          { k: "lead_step", label: EXT.t("Nhận trọng trách dẫn dắt nhóm thợ trẻ", "Step up to lead younger teams"), sub: EXT.t("Thu nhập tăng · Uy tín +6", "+Pay · Reputation") },
          { k: "solo_craft", label: EXT.t("Làm chuyên gia tự do chủ động thời gian", "Go independent with flexible hours"), sub: EXT.t("Cân bằng sức khỏe · Hạnh phúc +6", "Autonomy · +6 Happy") }
        ]
      }),
      apply: (k) => {
        arcs().mid.stage = 3;
        if (k === "lead_step") {
          safeEff({ money: Math.round(safeInc(0.60)), so: 5, h: 4 });
          return EXT.t("Sự điềm đạm của tuổi trung niên biến bạn thành chỗ dựa tin cậy cho cả tổ đội.", "Midlife steadiness made you the anchor everyone leaned on during crunch weeks.");
        }
        safeEff({ money: Math.round(safeInc(0.35)), hl: 3, h: 6 });
        return EXT.t("Chủ động giờ giấc ở nửa sau cuộc đời giúp bạn vừa có thu nhập tốt vừa chăm được giấc ngủ ngon.", "Autonomy over your calendar brought healthy sleep and dignified earnings.");
      }
    },
    ext_mid_harvest: {
      ok: () => okBase() && arcs().mid && arcs().mid.stage === 3 && S.age >= (arcs().mid.age || 0) + 8,
      build: () => ({
        title: EXT.t("Nhìn Lại Cú Rẽ Tuổi Trung Niên", "Looking Back at the Midlife Leap"),
        body: EXT.t(
          "Bước vào ngưỡng cửa cao niên nhìn lại ngày can đảm nhấn nút làm lại năm 45 tuổi, bạn thấy lòng thanh thản vì đã không chịu buông xuôi.",
          "Entering senior years and glancing back at that leap in your mid-forties, you feel deep peace having chosen growth over resignation."
        ),
        choices: [
          { k: "share_note", label: EXT.t("Khuyên thế hệ trẻ đừng sợ bắt đầu muộn", "Encourage youth never to fear late starts"), sub: EXT.t("Gắn kết +4 · Hạnh phúc +5", "Inspire · +5 Happy") },
          { k: "save_cushion", label: EXT.t("Cất gọn phần thưởng cho những năm hưu trí an nhàn", "Bank the late harvest for retirement ease"), sub: EXT.t("Tiền +thêm · An nhàn", "+Retirement nest egg") }
        ]
      }),
      apply: (k) => {
        arcs().mid.stage = 99;
        if (k === "save_cushion") {
          safeEff({ money: Math.round(safeInc(0.45)), h: 5 });
          return EXT.t("Quỹ dự phòng hưu trí dày dặn giúp chặng đường cuối đời không còn lo toan viện phí.", "A solid retirement cushion removed financial dread from the decades ahead.");
        }
        safeEff({ so: 4, h: 5 });
        return EXT.t("Câu chuyện làm lại sự nghiệp giữa dốc đời của bạn truyền động lực cho nhiều bạn trẻ bế tắc.", "Your midlife pivot story helped discouraged young adults believe in second acts.");
      }
    },

    // =========================================================================
    // ARC 9 (4 cards): MẠNG LƯỚI NHÂN DUYÊN TRẢ QUẢ (BUTTERFLY MEMORY BONDS)
    // =========================================================================
    ext_bond_youth_pledge: {
      ok: () => okBase() && S.age >= 17 && S.age <= 26 && !extF().youthPledge && (S.money || 0) >= 80,
      build: () => {
        const cf = EXT.getBond("childhood_friend");
        const nm = cf ? cf.name : EXT.generateLocalNpcName(S.cur, "M");
        return {
          title: EXT.t("Lời Hứa Thuở Hàn Vi", "A Youthful Favor When Both Have Little"),
          body: EXT.fmt(
            "Bạn thân {0} sắp phải bỏ ngang việc học hoặc mất chỗ làm vì thiếu đúng một khoản tiền nhỏ đóng phí thi/sửa xe lúc ngặt nghèo. Túi bạn lúc này cũng chỉ vừa đủ tiêu tháng.",
            "Close friend {0} is days from dropping out or losing a job over a modest unpaid fee. Your own wallet holds barely enough for the month.",
            nm
          ),
          choices: [
            { k: "lend_all", label: EXT.t("Nhịn chi tiêu tháng này để giúp bạn qua cơn bĩ cực", "Tighten your belt and cover their shortfall"), sub: EXT.t("Tiền -ít · Dệt Nhân duyên sâu (trả ơn sau này)", "Sows high-trust Butterfly Bond") },
            { k: "refuse_kind", label: EXT.t("Xin lỗi từ chối để giữ an toàn tiền phòng thân", "Apologize & guard your thin cash cushion"), sub: EXT.t("An toàn · Tình bạn nguội dần", "Safe · Bond cools") }
          ]
        };
      },
      apply: (k) => {
        const cf = EXT.spawnBond && EXT.spawnBond("childhood_friend", { trust: 1, vi: "Bạn đồng hành từ tuổi đôi mươi.", en: "Companion from early twenties." });
        extF().youthPledge = k;
        if (k === "lend_all") {
          if (cf) EXT.adjustBond(cf.id, 3, "Giúp bạn đóng phí cứu nguy bước ngoặt tuổi trẻ.", "Covered friend's urgent fee at a turning point.");
          EXT.addScar && EXT.addScar("youth_loyalty", "Nhường phần ít ỏi cứu bạn năm tuổi đôi mươi", "Sacrificed scarce cash to save a friend");
          safeEff({ money: -Math.min(Math.max(40, Math.round((S.money || 0) * 0.45)), 350), so: 5, h: 3 });
          return EXT.t("Cả tháng ấy bạn ăn cơm độn giản dị hơn chút, nhưng ánh mắt biết ơn sâu thẳm của bạn thân thì bạn nhớ mãi.", "For a month your meals were leaner, yet the quiet gratitude in your friend's eyes stayed unforgettable.");
        }
        if (cf) EXT.adjustBond(cf.id, -2, "Từ chối giúp đỡ lúc khó khăn vì tự lo bản thân.", "Declined loan when times were tight.");
        safeEff({ so: -2 });
        return EXT.t("Không ai trách sự thận trọng của bạn, chỉ là từ mùa hè ấy hai đứa ít hẹn gặp nhau hơn hẳn.", "Neither of you argued, yet invitations slowly faded after that summer.");
      }
    },
    ext_bond_dark_hour_aid: {
      ok: () => {
        if (!okBase() || extF().butterflyPaid) return false;
        const crisis = (S.money || 0) < 250 || (S.st && S.st.hl < 46);
        const helper = (EXT.getActiveBonds() || []).find((b) => (b.trust || 0) >= 2 && (S.age - (b.metAge || 0)) >= 12);
        return !!(crisis && helper);
      },
      build: () => {
        const helper = (EXT.getActiveBonds() || []).find((b) => (b.trust || 0) >= 2) || { name: EXT.t("Ân nhân năm xưa", "Old Confidant"), role: "childhood_friend", metAge: 18 };
        const roleLbl = (EXT.BOND_ROLE_LABELS[helper.role] && EXT.t(EXT.BOND_ROLE_LABELS[helper.role].vi, EXT.BOND_ROLE_LABELS[helper.role].en)) || EXT.t("người cũ", "old acquaintance");
        return {
          title: EXT.t("🦋 Hiệu Ứng Cánh Bướm: Người Năm Xưa Trở Lại", "🦋 Butterfly Effect: An Old Bond Returns in Your Darkest Hour"),
          body: EXT.fmt(
            "Giữa lúc bạn kiệt quệ và bế tắc nhất, cánh cửa bất ngờ mở ra: {0} ({1}, quen biết từ năm bạn {2} tuổi) tìm đến mang theo khoản tiền hỗ trợ lẫn cơ hội việc làm/điều trị.",
            "Right when health and savings hit bottom, {0} ({1}, met when you were {2}) showed up unexpectedly carrying financial relief and a lifeline forward.",
            helper.name, roleLbl, helper.metAge || 20
          ),
          choices: [
            { k: "accept_lifeline", label: EXT.t("Nắm tay cảm ơn nhận sự giúp đỡ chân thành", "Accept the lifeline with deep gratitude"), sub: EXT.t("Cứu tiền & sức khỏe · Huy hiệu Nhân Duyên", "+Cash & Health · Weaver Badge") },
            { k: "job_only", label: EXT.t("Chỉ xin nhận cơ hội làm việc tự đứng lên", "Decline charity, accept only the job/doctor referral"), sub: EXT.t("Giữ tự trọng · Vững vàng bước tiếp", "Dignified fresh start") }
          ]
        };
      },
      apply: (k) => {
        extF().butterflyPaid = true;
        const helper = (EXT.getActiveBonds() || []).find((b) => (b.trust || 0) >= 2);
        if (helper) {
          helper.paidOff = true;
          EXT.adjustBond(helper.id, 2, "Quay lại cứu nguy giữa biến cố lớn sau nhiều thập kỷ.", "Returned decades later to pull you from crisis.");
        }
        EXT.unlockBadge && EXT.unlockBadge("butterfly_weaver");
        if (k === "accept_lifeline") {
          safeEff({ money: Math.round(safeInc(0.85)), hl: 12, h: 10, so: 6 });
          return EXT.t("Ân nghĩa gieo từ nhiều thập kỷ trước bỗng quay về cứu cả gia đình bạn khỏi vực thẳm — đúng nghĩa hiệu ứng cánh bướm của lòng tử tế.", "Kindness planted decades ago returned to lift you back onto solid ground.");
        }
        safeEff({ money: Math.round(safeInc(0.45)), hl: 8, h: 8, so: 5 });
        return EXT.t("Bạn gật đầu nhận mối việc tốt và lời giới thiệu bác sĩ uy tín, tự tay dựng lại cuộc đời với lòng biết ơn sâu sắc.", "Accepting the introduction rather than cash, you rebuilt cleanly through your own hands.");
      }
    },
    ext_bond_protege_gratitude: {
      ok: () => {
        const pr = EXT.getBond("protege");
        return okBase() && pr && !pr.paidOff && S.age >= (pr.metAge || 30) + 15 && S.age >= 55;
      },
      build: () => {
        const pr = EXT.getBond("protege") || { name: EXT.t("Người học trò cũ", "Former Protégé") };
        return {
          title: EXT.t("Người Học Trò Năm Xưa Thành Đạt Tìm Thăm", "Grateful Return of a Former Protégé"),
          body: EXT.fmt(
            "Sau mười lăm năm miệt mài phấn đấu, {0} — người bạn từng dìu dắt lúc mới vào nghề — nay đã cứng cáp thành đạt và tìm về thăm hỏi mời bạn cố vấn.",
            "Fifteen years on, {0}—once the anxious newcomer you mentored—now leads a thriving team and invites you back as senior advisor.",
            pr.name
          ),
          choices: [
            { k: "advise_paid", label: EXT.t("Nhận lời cố vấn bán thời gian truyền kinh nghiệm", "Serve as part-time senior advisor"), sub: EXT.t("Tiền +thêm · Hạnh phúc +6", "+Honorarium · Happy +6") },
            { k: "tea_only", label: EXT.t("Ngồi uống trà mừng cho thành công của em là đủ", "Share tea and celebrate their success"), sub: EXT.t("Gắn kết +6 · Hạnh phúc +5", "Warmth +6 · Happy +5") }
          ]
        };
      },
      apply: (k) => {
        const pr = EXT.getBond("protege");
        if (pr) {
          pr.paidOff = true;
          EXT.adjustBond(pr.id, 2, "Trở thành người đỡ đầu tri kỷ tuổi xế chiều.", "Honored your early mentorship.");
        }
        EXT.unlockBadge && EXT.unlockBadge("butterfly_weaver");
        if (k === "advise_paid") {
          safeEff({ money: Math.round(safeInc(0.40)), h: 6, so: 5 });
          return EXT.t("Tuổi chiều tà vẫn còn nguyên giá trị nghề nghiệp; những buổi cố vấn mang lại niềm vui tinh thần lẫn thu nhập tao nhã.", "Advisory mornings proved wisdom never retires, bringing graceful earnings and purpose.");
        }
        safeEff({ h: 5, so: 6 });
        return EXT.t("Nhìn lớp người mình từng nâng đỡ nay tỏa sáng tử tế khiến lòng bạn rạng rỡ hơn mọi phần thưởng vật chất.", "Seeing someone you once shielded now lifting others felt richer than any fee.");
      }
    },
    ext_bond_rival_thaw: {
      ok: () => {
        const r = EXT.getBond("rival");
        return okBase() && r && r.status !== "reconciled" && S.age >= (r.metAge || 20) + 18 && S.age >= 52;
      },
      build: () => {
        const r = EXT.getBond("rival") || { name: EXT.t("Người quen cũ", "Old Rival") };
        return {
          title: EXT.t("Hóa Giải Ân Oán Sau Hai Thập Kỷ", "Reconciling After Two Decades"),
          body: EXT.fmt(
            "Tình cờ chạm mặt {0} ở hành lang bệnh viện hoặc công viên sau gần hai mươi năm không nhìn mặt. Cả hai giờ đều lưng hơi còng, tóc bạc nhiều hơn đen.",
            "You crossed paths unexpectedly with {0} after nearly twenty years of silence—both of you grayer, slower, and far past old pride.",
            r.name
          ),
          choices: [
            { k: "forgive_talk", label: EXT.t("Bước tới gật đầu hỏi thăm, gác lại chuyện cũ", "Step over, nod kindly, and let old bitterness go"), sub: EXT.t("Thanh thản +8 hạnh phúc", "Closure · +8 Happiness") },
            { k: "nod_pass", label: EXT.t("Khẽ gật đầu lịch sự rồi bước đi lặng lẽ", "Exchange a polite silent nod and walk on"), sub: EXT.t("Giữ khoảng cách yên bình", "Quiet distance") }
          ]
        };
      },
      apply: (k) => {
        const r = EXT.getBond("rival");
        if (r) {
          r.status = "reconciled";
          EXT.adjustBond(r.id, k === "forgive_talk" ? 3 : 1, "Hóa giải nhẹ nhàng ở tuổi xế chiều.", "Found calm closure later in life.");
        }
        safeEff({ h: k === "forgive_talk" ? 8 : 3, so: k === "forgive_talk" ? 4 : 0 });
        return k === "forgive_talk"
          ? EXT.t("Hai mươi phút trò chuyện ngắn ngủi đã cởi bỏ nút thắt lòng âm ỉ suốt phần lớn cuộc đời.", "Twenty minutes on a park bench dissolved a grudge carried across half a lifetime.")
          : EXT.t("Ánh nhìn không còn oán giận nữa; quá khứ thực sự khép lại trong yên tĩnh.", "No anger lingered in that brief nod; the past finally rested.");
      }
    },

    // =========================================================================
    // ARC 10 (4 cards): GIA PHẢ SỐNG 2.0 (DYNASTY HEIRS & DIASPORA ROOTS)
    // =========================================================================
    ext_dyn_takeover: {
      ok: () => okBase() && S.age >= 20 && S.age <= 36 && extF().dynastyHeir && extF().dynastyHeir.enterprise && !extF().dynastyHeir.enterpriseSettled,
      build: () => {
        const dh = extF().dynastyHeir;
        const eLbl = (EXT.ENTERPRISE_LABELS[dh.enterprise] && EXT.t(EXT.ENTERPRISE_LABELS[dh.enterprise].vi, EXT.ENTERPRISE_LABELS[dh.enterprise].en)) || EXT.t("cơ nghiệp gia đình", "family enterprise");
        return {
          title: EXT.t("🏛️ Gia Phả 2.0: Ngã Rẽ Cơ Nghiệp Đời Trước", "🏛️ Dynasty 2.0: Inheriting the Family Enterprise"),
          body: EXT.fmt(
            "Ở tuổi trưởng thành, {0} đứng trước cánh cửa của {1} do đời trước ({2}) dày công gây dựng. Bạn sẽ chọn gánh vác nối nghiệp hay mở đường riêng?",
            "Entering adulthood, you stand before the {1} painstakingly built by your parent ({2}). Will you carry the family trade forward or chart a different road?",
            EXT.t("bạn", "you"), eLbl, dh.parentName || EXT.t("cha mẹ", "your parent")
          ),
          choices: [
            { k: "carry_torch", label: EXT.t("Kế thừa & giữ vững cơ nghiệp gia truyền", "Take the reins and carry the family craft forward"), sub: EXT.t("Kích hoạt Giai đoạn Hiện đại hóa · Tiền +", "Unlocks Modernization · +Income") },
            { k: "liquidate", label: EXT.t("Sang nhượng lại để tự do theo đuổi ngành mới", "Sell/transfer the business to pursue your own field"), sub: EXT.t("Nhận khoản vốn tự do lớn", "+Clean startup capital") }
          ]
        };
      },
      apply: (k) => {
        const dh = extF().dynastyHeir || {};
        dh.enterpriseSettled = true;
        EXT.unlockBadge && EXT.unlockBadge("dynasty_enterprise");
        if (k === "carry_torch") {
          dh.keptEnterprise = true;
          extF().enterpriseType = dh.enterprise;
          safeEff({ money: Math.round(safeInc(0.50)), sm: 3, so: 4, h: 4 });
          return EXT.t("Bạn lau bụi biển hiệu cũ và mở cửa đón lại những vị khách quen nhiều năm của gia đình.", "Polishing the family signboard, you welcomed back longtime patrons who remembered your parent.");
        }
        dh.keptEnterprise = false;
        safeEff({ money: Math.round(safeInc(0.90)), h: 3 });
        return EXT.t("Dù hơi bùi ngùi, khoản vốn sang nhượng giúp bạn vững vàng theo đuổi con đường riêng hợp thời đại.", "Passing the shop onto new hands gave you clean capital for a career of your own choosing.");
      }
    },
    ext_dyn_modernize: {
      ok: () => okBase() && S.age >= 28 && extF().dynastyHeir && extF().dynastyHeir.keptEnterprise && !extF().dynastyHeir.modernized,
      build: () => ({
        title: EXT.t("🏛️ Đổi Mới Cơ Nghiệp Trước Thời Cuộc", "🏛️ Modernizing the Family Legacy"),
        body: EXT.t(
          "Cách làm thủ công đời trước tuy tinh xảo nhưng chậm và tốn nhân công. Khách hàng trẻ ngày nay đòi hỏi đặt lịch qua mạng và mẫu mã mới.",
          "Traditional methods built loyal trust, yet younger buyers expect digital ordering and updated designs."
        ),
        choices: [
          { k: "digitize", label: EXT.t("Đầu tư máy móc và kênh bán hàng trực tuyến", "Invest in modern equipment & digital channels"), sub: EXT.t("Tốn vốn · Thu nhập gia nghiệp bền vững", "CapEx · High long-term profit") },
          { k: "artisan_niche", label: EXT.t("Giữ nguyên lối thủ công tinh hoa, nâng giá trị truyền thống", "Double down on heritage handcraft purity"), sub: EXT.t("Hạnh phúc +5 · Giữ bản sắc", "+Heritage prestige") }
        ]
      }),
      apply: (k) => {
        const dh = extF().dynastyHeir || {};
        dh.modernized = true;
        if (k === "digitize") {
          safeEff({ money: Math.round(safeInc(0.75)), sm: 4, h: 5 });
          return EXT.t("Đơn hàng đặt qua mạng đổ về đều đặn giúp cơ nghiệp đời cha bước sang kỷ nguyên mới rực rỡ.", "Online orders and upgraded machinery propelled the family business smoothly into a new era.");
        }
        safeEff({ money: Math.round(safeInc(0.35)), h: 6, so: 4 });
        return EXT.t("Cơ nghiệp giữ trọn tinh hoa nguyên bản, trở thành địa chỉ di sản được người sành nghề trân trọng.", "Stubborn authenticity turned the workshop into a sought-after cultural landmark.");
      }
    },
    ext_dyn_open_heirloom: {
      ok: () => okBase() && S.age >= 22 && extF().dynastyHeir && !extF().dynastyHeir.heirloomOpened,
      build: () => {
        const dh = extF().dynastyHeir;
        const hLbl = (EXT.HEIRLOOM_LABELS[dh.heirloom] && EXT.t(EXT.HEIRLOOM_LABELS[dh.heirloom].vi, EXT.HEIRLOOM_LABELS[dh.heirloom].en)) || EXT.t("kỷ vật gia đình", "family heirloom");
        return {
          title: EXT.t("🏛️ Mở Lại Kỷ Vật Gia Truyền", "🏛️ Opening the Family Heirloom"),
          body: EXT.fmt(
            "Trong ngăn tủ cổ của gia đình còn giữ lại món {0} gắn với quãng đời của {1}. Kèm bên trong là bức thư ngắn viết bằng nét chữ quen thuộc dặn dò thế hệ sau.",
            "Tucked inside the family chest sits {0} belonging to {1}, folded beside a handwritten note addressed to future heirs.",
            hLbl, dh.parentName || EXT.t("đời trước", "your ancestor")
          ),
          choices: [
            { k: "keep_heart", label: EXT.t("Đọc kỹ lời dặn, giữ kỷ vật bên mình như ngọn đèn soi đường", "Carry the heirloom forward as a moral compass"), sub: EXT.t("Hạnh phúc +7 · Trí tuệ +3", "Happiness +7 · Wisdom +3") },
            { k: "donate_museum", label: EXT.t("Trưng bày chia sẻ câu chuyện dòng họ với cộng đồng địa phương", "Display it at the local heritage hall"), sub: EXT.t("Gắn kết +7 · Tri ân", "Community +7") }
          ]
        };
      },
      apply: (k) => {
        extF().dynastyHeir.heirloomOpened = true;
        EXT.unlockBadge && EXT.unlockBadge("dynasty_enterprise");
        if (k === "donate_museum") {
          safeEff({ so: 7, h: 5 });
          return EXT.t("Kỷ vật đời trước trở thành mảnh ghép ký ức sống động của cả khu phố.", "The family keepsake found pride of place in the local heritage hall.");
        }
        safeEff({ h: 7, sm: 3 });
        return EXT.t("Đọc từng dòng tâm sự vượt khó của người đi trước, bạn thấy mình không hề đơn độc trên hành trình hôm nay.", "Reading an ancestor's handwritten courage steadied your own steps forward.");
      }
    },
    ext_dyn_homeland_pilgrimage: {
      ok: () => okBase() && S.age >= 24 && extF().dynastyHeir && extF().dynastyHeir.wasDiaspora && !extF().dynastyHeir.pilgrimageDone && extF().dynastyHeir.ancestralIso,
      build: () => {
        const rootName = cName(extF().dynastyHeir.ancestralIso);
        return {
          title: EXT.t("🏛️ Lần Đầu Tìm Về Quê Cha Đất Tổ", "🏛️ Journey to Your Parents' Homeland"),
          body: EXT.fmt(
            "Lớn lên nơi đất khách nhưng trong lời ru và món ăn gia đình luôn nhắc tới {0} — nơi cha mẹ từng phải rời đi. Giờ đây bạn có dịp tự mua vé quay về chạm tay lên mảnh đất cội nguồn ấy.",
            "Raised abroad, you grew up on stories and recipes of {0}—the land your parents once left behind. Today you can finally visit ancestral soil in person.",
            rootName
          ),
          choices: [
            { k: "visit_roots", label: EXT.fmt("Mua vé hành hương về thăm lại quê gốc {0}", "Fly back to walk ancestral streets in {0}", rootName), sub: EXT.t("Mở dấu hộ chiếu · Chiều sâu +8", "Passport Stamp · +8 Happiness") },
            { k: "skip_trip", label: EXT.t("Giữ ký ức qua mâm cơm gia đình tại nơi đang sống", "Honor roots quietly where you live"), sub: EXT.t("Tiết kiệm chi phí", "Save travel funds") }
          ]
        };
      },
      apply: (k) => {
        const dh = extF().dynastyHeir || {};
        dh.pilgrimageDone = true;
        if (k === "visit_roots") {
          const rootIso = dh.ancestralIso;
          EXT.recordPassportVisit && EXT.recordPassportVisit(rootIso, "visited");
          safeEff({ money: -Math.round(safeInc(0.22)), h: 9, so: 6 });
          return EXT.fmt("Đặt chân lên {0}, hít thở mùi đất trời từng nuôi lớn cha mẹ, nhiều câu hỏi về căn tính bản thân bỗng tìm được câu trả lời êm ả.", "Stepping onto {0}, scents and streets from family stories clicked into place with quiet emotional clarity.", cName(rootIso));
        }
        safeEff({ h: 3 });
        return EXT.t("Bạn giữ hình ảnh quê cha đất tổ ấm áp qua những câu chuyện kể bên mâm cơm sum họp.", "Homeland memories remained alive around your family dinner table.");
      }
    },

    // =========================================================================
    // ARC 11 (3 cards): CHIỀU TÀ & DI CHÚC CUỐI ĐỜI (LATE LIFE & WILL)
    // =========================================================================
    ext_will_prepare: {
      ok: () => okBase() && S.age >= 66 && !extF().willPrepared,
      build: () => ({
        title: EXT.t("📜 Lập Di Chúc & Thu Xếp Cơ Nghiệp Truyền Đời", "📜 Drafting Your Will & Family Settlement"),
        body: EXT.t(
          "Tuổi đã vào chiều, bạn muốn chủ động viết rõ di chúc tài sản, nhà đất và cơ nghiệp gia đình để con cháu tránh mọi xích mích về sau.",
          "In your golden decades, drafting a clear legal will protects heirs from messy disputes and preserves far more of your estate."
        ),
        choices: [
          { k: "formal_will", label: EXT.t("Làm di chúc công chứng minh bạch truyền trọn cho Gia phả 2.0", "Execute formal notarized will (boosts Dynasty 2.0 inheritance)"), sub: EXT.t("Nâng thừa kế Gia phả lên 62%/70% · Huy hiệu Di chúc", "Boosts Dynasty 2.0 + Badge") },
          { k: "charity_share", label: EXT.t("Trích một phần làm học bổng cộng đồng, phần còn lại cho con", "Endow community fund + pass rest to heirs"), sub: EXT.t("Hạnh phúc +8 · Huy hiệu Di chúc", "+8 Happy + Prepared Legacy Badge") }
        ]
      }),
      apply: (k) => {
        const f = extF();
        f.willPrepared = true;
        EXT.unlockBadge && EXT.unlockBadge("peaceful_will");
        if (k === "charity_share") {
          safeEff({ money: -Math.round(Math.max(0, (S.money || 0) * 0.15)), so: 7, h: 8 });
          return EXT.t("Vừa lo chu toàn cho thế hệ sau vừa gửi lại một phần nghĩa tình cho trẻ nghèo quanh xóm, lòng bạn nhẹ nhõm lạ kỳ.", "Balancing heirs' security with a neighborhood gift filled your heart with deep calm.");
        }
        safeEff({ h: 6, so: 4 });
        return EXT.t("Bản di chúc rành mạch được ký trước sự đồng thuận của cả nhà — tỷ lệ giữ lại tài sản cho đời con tăng rõ rệt.", "Clear notarized papers united the family and ensured far more of your life's work reaches your heirs.");
      }
    },
    ext_will_exile_homecoming: {
      ok: () => okBase() && S.age >= 64 && S.cur !== S.born && !extF().exileSunsetDone,
      build: () => ({
        title: EXT.t("Về Quê Cũ Tuổi Già hay Ở Lại Bên Con Cháu", "Spend Final Years Back Home or Stay Abroad?"),
        body: EXT.fmt(
          "Nhiều thập kỷ sống ở {0}, nay tuổi xế chiều bỗng trỗi dậy nỗi nhớ bầu trời và giọng nói của {1}. Bạn sẽ chọn hồi hương về nơi chôn nhau cắt rốn hay an nghỉ tại nơi mình đã gắn bó nửa đời?",
          "After decades in {0}, longing for the skies and cadence of your birthplace {1} grows stronger. Will you return home for late retirement or stay near your life here?",
          cName(S.cur), cName(S.born)
        ),
        choices: [
          { k: "go_home_born", label: EXT.fmt("Hồi hương trở về {0} an dưỡng tuổi già", "Return to birthplace {0} for final chapters", cName(S.born)), sub: EXT.t("Chuyển cư trú về quê gốc · Hạnh phúc +7", "Moves back to S.born") },
          { k: "stay_host", label: EXT.t("Ở lại nơi đã gắn bó nửa đời cùng gia đình", "Remain where your life & community now live"), sub: EXT.t("Ổn định y tế · Gắn kết +5", "Stay settled") }
        ]
      }),
      apply: (k) => {
        extF().exileSunsetDone = true;
        if (k === "go_home_born") {
          moveToCountry(S.born, 0);
          safeEff({ h: 8, so: 4 });
          return EXT.fmt("Cây rụng về cội: bạn trở về {0} tận hưởng những buổi chiều bình yên giữa khung cảnh thuở ấu thơ.", "Like leaves returning to roots, you came home to {0} for quiet evening years.", cName(S.born));
        }
        safeEff({ h: 5, so: 5 });
        return EXT.t("Quê hương thứ hai này nay đã thành mái nhà thực sự; bạn chọn ở lại bên con cháu và bạn già.", "This second homeland now holds everyone you love; you stayed close to family.");
      }
    },
    ext_will_sunset: {
      ok: () => okBase() && S.age >= 74 && !extF().sunsetTalkDone,
      build: () => ({
        title: EXT.t("Cuộc Trò Chuyện Cuối Chiều Bên Hiên Nhà", "An Unhurried Porch Conversation"),
        body: EXT.t(
          "Buổi chiều nắng nhạt, người thân ngồi vây quanh lắng nghe bạn dặn dò điều tâm đắc nhất đúc kết từ cả một đời người đã đi qua.",
          "In late amber sun, loved ones gather closely to ask what single lesson mattered most across all your lived decades."
        ),
        choices: [
          { k: "courage_love", label: EXT.t("Dặn con cháu đừng sợ vất vả, hãy sống có nghĩa tình với người quanh mình", "Tell them hardship passes, while kindness endures forever"), sub: EXT.t("Hạnh phúc +8 · Gắn kết +6", "Serenity +8") },
          { k: "stay_curious", label: EXT.t("Nhắn nhủ luôn giữ tinh thần tự học và biết thích nghi mọi thời cuộc", "Urge lifelong curiosity and quiet resilience"), sub: EXT.t("Trí tuệ +4 · Hạnh phúc +6", "Wisdom +4 · Happy +6") }
        ]
      }),
      apply: (k) => {
        extF().sunsetTalkDone = true;
        safeEff({ h: k === "courage_love" ? 8 : 6, so: k === "courage_love" ? 6 : 3, sm: k === "stay_curious" ? 4 : 0 });
        return EXT.t("Những lời tâm huyết bình dị hôm ấy được con cháu ghi nhớ như báu vật tinh thần của dòng họ.", "Your calm words lingered in the family's memory far longer than any material ledger.");
      }
    },

    // =========================================================================
    // 11 STANDALONE CROSSROADS (HISTORICAL / MACRO / REGIONAL / PROJECTS)
    // =========================================================================
    ext_macro_inflation_hedge: {
      ok: () => okBase() && S.age >= 24 && (S.money || 0) >= 1200 && getC() && ((getC()._extInflation || 0) >= 0.105 || getC()._extShockCode === 4) && !extF().infHedgeAge,
      build: () => ({
        title: EXT.t("Ứng Phó Bão Lạm Phát", "Hedging Against High Inflation"),
        body: EXT.t(
          "Tiền mặt mất giá nhanh ngoài chợ; người quanh phố đổ xô tìm cách giữ giá trị tài sản trước làn sóng lạm phát leo thang.",
          "Cash buys less every week at local markets; neighbors scramble to shield savings from climbing inflation."
        ),
        choices: [
          { k: "buy_gold_stock", label: EXT.t("Đổi tiền nhàn rỗi sang vàng, hàng thiết yếu hoặc vật liệu tích trữ", "Convert cash into durable assets & goods"), sub: EXT.t("Chống mất giá · Thanh khoản giảm", "Inflation shield") },
          { k: "keep_cash", label: EXT.t("Giữ nguyên tiền mặt phòng trường hợp cấp bách", "Stay liquid in cash reserves"), sub: EXT.t("Linh hoạt · Chịu hao hụt", "Liquid · Purchasing drop") }
        ]
      }),
      apply: (k) => {
        extF().infHedgeAge = S.age;
        if (k === "buy_gold_stock") {
          safeEff({ money: Math.round(safeInc(0.18)), sm: 2 });
          return EXT.t("Nhờ chuyển đổi kịp thời sang tài sản thực, sức mua tích lũy của bạn trụ vững qua đợt bão giá.", "Shifting savings early into tangible assets shielded your purchasing power.");
        }
        safeEff({ money: -Math.round(safeInc(0.14)) });
        return EXT.t("Tiền mặt dễ rút chi tiêu ngay lúc cần, dù thực tế giá trị đã bốc hơi đi một phần đáng kể.", "Cash stayed handy for emergencies while losing noticeable real buying power.");
      }
    },
    ext_macro_boom_venture: {
      ok: () => okBase() && S.age >= 22 && S.age <= 56 && getC() && (getC()._extShockCode === 1 || (getC()._extDeltaPppPct || 0) >= 22) && !extF().boomVentured,
      build: () => ({
        title: EXT.t("Đón Sóng Tăng Trưởng Kinh Tế", "Riding a National Boom Wave"),
        body: EXT.fmt(
          "Nền kinh tế {0} tăng tốc rực rỡ! Các cửa hàng, dịch vụ và khu công nghiệp mở rộng liên tục; một nhóm quen rủ bạn góp vốn nhỏ bắt nhịp làn sóng mới.",
          "{0}'s economy is surging! Workshops and storefronts are expanding everywhere, and acquaintances invite you into a timely small venture.",
          cName(S.cur)
        ),
        choices: [
          { k: "join_boom", label: EXT.t("Góp vốn đón sóng tăng trưởng (70% thắng lớn)", "Invest into the expansion (70% upside)"), sub: EXT.t("Đầu tư vốn nhỏ · Lợi nhuận cao", "Calculated bet") },
          { k: "focus_wage", label: EXT.t("Tận dụng thị trường sôi động để thương lượng tăng lương", "Leverage tight hiring for a wage raise"), sub: EXT.t("An toàn · Thu nhập +", "Safe raise") }
        ]
      }),
      apply: (k) => {
        extF().boomVentured = true;
        if (k === "join_boom" && rollP(0.70)) {
          safeEff({ money: Math.round(safeInc(0.80)), h: 5 });
          return EXT.t("Chuyến góp vốn đúng thời điểm tăng trưởng giúp tiền đẻ ra tiền đáng kể!", "Entering early during peak momentum doubled your modest stake!");
        }
        if (k === "join_boom") {
          safeEff({ money: -Math.round(safeInc(0.25)), h: -2 });
          return EXT.t("Thị trường cạnh tranh quá gắt khiến sạp nhỏ hụt hơi, đành rút vốn giữ thân.", "Fierce rivalry crowded out your corner shop; you exited early to cap losses.");
        }
        safeEff({ money: Math.round(safeInc(0.22)), h: 3 });
        return EXT.t("Nắm đúng lúc khan hiếm nhân lực, bạn đề nghị điều chỉnh lương thành công mỹ mãn.", "Timing tight labor demand won a smooth compensation bump.");
      }
    },
    ext_vn_doimoi_shop: {
      ok: () => okBase() && getC() && getC().id === "VNM" && getYr() >= 1986 && getYr() <= 2003 && S.age >= 20 && !extF().doimoiShop,
      build: () => ({
        title: EXT.t("Cơ Hội Mở Tiệm Mặt Đường Thời Đổi Mới", "Opening a Family Shop in the Doi Moi Dawn"),
        body: EXT.t(
          "Chính sách khoán hộ và mở cửa kinh tế tư nhân thổi luồng sinh khí mới vào phố phường. Gia đình bạn cân nhắc vay nhẹ để mở tiệm sửa chữa hoặc quán ăn mặt tiền.",
          "Reforms unlocking private enterprise energized every market street. Your family weighs opening a small repair counter or eatery out front."
        ),
        choices: [
          { k: "open_front", label: EXT.t("Dồn vốn mở ngay tiệm buôn bán mặt phố", "Convert the front room into a bustling shop"), sub: EXT.t("Cơ nghiệp Gia phả · Lợi nhuận lâu dài", "Seeds Dynasty 2.0 Workshop") },
          { k: "stay_salaried", label: EXT.t("Giữ biên chế ổn định qua giai đoạn chuyển giao", "Stay inside steady public payroll"), sub: EXT.t("Ít biến động", "Stable salary") }
        ]
      }),
      apply: (k) => {
        extF().doimoiShop = true;
        if (k === "open_front") {
          extF().enterpriseType = "workshop";
          safeEff({ money: Math.round(safeInc(0.45)), sm: 3, h: 5 });
          EXT.addScar && EXT.addScar("doimoi_pioneer", "Mở tiệm tiên phong thời Đổi Mới", "Opened a family shop during economic opening");
          return EXT.t("Tấm biển gỗ kẻ tay vừa treo lên đã tấp nập khách ghé thăm từ sáng tới tối!", "From week one, your hand-painted wooden storefront drew lively neighborhood foot traffic!");
        }
        safeEff({ h: 2 });
        return EXT.t("Bạn giữ công việc ổn định, lặng lẽ chứng kiến phố xá đổi thay từng ngày.", "You kept a quiet payroll post while watching storefronts blossom up and down the street.");
      }
    },
    ext_vn_mekong_adapt: {
      ok: () => okBase() && S.age >= 24 && !S.urban && getC() && ["VNM", "KHM", "THA", "BGD"].includes(getC().id) && !extF().mekongAdapt,
      build: () => ({
        title: EXT.t("Chuyển Đổi Sinh Kế Vùng Châu Thổ", "Delta Livelihood Shift"),
        body: EXT.t(
          "Nước mặn và mùa khô kéo dài hơn xưa khiến ruộng hai vụ truyền thống bấp bênh; kỹ sư nông nghiệp gợi ý mô hình lúa–tôm luân canh hoặc vườn cây ăn trái nâng bờ bao.",
          "Shifting seasons and brackish water stressed double rice cropping; agronomists recommend rotating shrimp-rice beds or raised orchards."
        ),
        choices: [
          { k: "rice_shrimp", label: EXT.t("Chuyển đổi sang mô hình lúa–tôm thuận thiên", "Adopt brackish shrimp-rice rotation"), sub: EXT.t("Thu nhập thích ứng +tốt", "Climate-resilient income") },
          { k: "urban_move", label: EXT.t("Rời ruộng đồng lên khu công nghiệp đô thị", "Transition into urban factory work"), sub: EXT.t("Đô thị hóa", "Move to city life") }
        ]
      }),
      apply: (k) => {
        extF().mekongAdapt = true;
        if (k === "urban_move") {
          S.urban = true;
          safeEff({ money: Math.round(safeInc(0.18)), so: -2 });
          return EXT.t("Bạn khóa cửa nhà quê, khăn gói lên thành thị gia nhập đội ngũ công nhân trẻ.", "Packing lightly, you joined steady industrial shifts in the bustling provincial hub.");
        }
        safeEff({ money: Math.round(safeInc(0.42)), sm: 3, h: 4 });
        return EXT.t("Mô hình thuận thiên nương theo con nước mang lại mùa tôm lẫn vụ lúa thơm chắc hạt.", "Working with tidal rhythms instead of fighting them paid off in strong harvests.");
      }
    },
    ext_sea_industrial_shift: {
      ok: () => okBase() && S.age >= 19 && S.age <= 34 && getC() && SEA_SET.has(getC().id) && !extF().seaIndShift,
      build: () => ({
        title: EXT.t("Chuyện Nghề Ở Khu Công Nghiệp", "Night Diploma vs Overtime Pay"),
        body: EXT.t(
          "Sau hai năm làm chuyền sản xuất, bạn đứng trước lựa chọn: tiếp tục cày tăng ca kiếm tiền ngay hay cắt giảm tăng ca để tối đi học liên thông kỹ thuật viên bảo trì dây chuyền.",
          "After two years on the assembly line: chase overtime pay now, or trim shifts to earn an evening automation-maintenance certificate?"
        ),
        choices: [
          { k: "night_tech", label: EXT.t("Cắt tăng ca đi học nghề kỹ thuật buổi tối", "Skip overtime for evening technical certification"), sub: EXT.t("Nâng trình độ · Đổi đời lâu dài", "Career climb") },
          { k: "max_ot", label: EXT.t("Đăng ký tối đa tăng ca gom tiền trước tuổi ba mươi", "Work maximum overtime for fast cash"), sub: EXT.t("Tiền ngay +cao · Hao sức", "Fast cash · Fatigue") }
        ]
      }),
      apply: (k) => {
        extF().seaIndShift = true;
        if (k === "night_tech") {
          S.edu = Math.min(4, (S.edu || 0) + 1);
          safeEff({ sm: 6, h: 4 });
          return EXT.t("Tấm bằng kỹ thuật viên đưa bạn từ công nhân đứng chuyền lên tổ vận hành kỹ thuật lương cao và đỡ độc hại.", "Your night certificate lifted you off the assembly floor into cleaner technician duties.");
        }
        safeEff({ money: Math.round(safeInc(0.45)), hl: -3 });
        return EXT.t("Ba năm tăng ca liên tục giúp ví tiền rủng rỉnh hẳn nhưng đôi vai và lưng mỏi nhừ.", "Years of extra hours padded your savings at a noticeable toll on shoulders and sleep.");
      }
    },
    ext_nomad_steppe_move: {
      ok: () => okBase() && S.age >= 20 && S.age <= 50 && getC() && STEPPE_SET.has(getC().id) && !extF().steppeMoved,
      build: () => ({
        title: EXT.t("Thảo Nguyên Hay Ánh Đèn Thủ Đô", "Pastoral Steppe or Capital City"),
        body: EXT.t(
          "Biến đổi khí hậu làm mùa đông thảo nguyên khắc nghiệt hơn trước; nhiều hộ chăn nuôi chuyển cả lều vào khu ngoại ô thủ đô tìm việc dịch vụ.",
          "Harsher steppe winters test traditional herds; many pastoral families move their felt yurts toward the capital's fast-growing suburbs."
        ),
        choices: [
          { k: "keep_steppe", label: EXT.t("Ở lại giữ đàn gia súc và tập quán du mục tự do", "Remain on the open steppe keeping ancestral herds"), sub: EXT.t("Tự do · Hạnh phúc +5", "+Cultural pride") },
          { k: "move_capital", label: EXT.t("Chuyển vào đô thị tìm việc kỹ thuật & cho con đi học", "Relocate to city districts for schooling & trades"), sub: EXT.t("Đô thị hóa · Cơ hội giáo dục", "Urban schooling boost") }
        ]
      }),
      apply: (k) => {
        extF().steppeMoved = true;
        if (k === "move_capital") {
          S.urban = true;
          safeEff({ sm: 3, money: Math.round(safeInc(0.15)), so: -2 });
          return EXT.t("Ánh đèn thủ đô rực rỡ mở ra lớp học mới cho con cái dù bạn luôn nhớ tiếng gió thổi trên đồng cỏ rộng.", "City avenues opened better classrooms while leaving a longing for wide endless skies.");
        }
        safeEff({ h: 5, hl: 2 });
        return EXT.t("Giữa trời xanh lồng lộng và đàn ngựa thảo nguyên, bạn giữ trọn nhịp sống tự tại nghìn đời của cha ông.", "Beneath boundless steppe skies, you guarded an unbroken pastoral rhythm.");
      }
    },
    ext_arctic_dark_winter: {
      ok: () => okBase() && S.age >= 20 && getC() && ARCTIC_SET.has(getC().id) && !extF().arcticDone,
      build: () => ({
        title: EXT.t("Đông Dài Cực Bắc & Nhà Kính Địa Nhiệt", "Polar Winter & Geothermal Initiative"),
        body: EXT.t(
          "Tháng mười hai tối mịt gần suốt 22 tiếng mỗi ngày. Thị trấn ven vịnh băng bàn việc góp sức mở nhà kính trồng rau sạch chạy bằng nước nóng địa nhiệt.",
          "With 22-hour December twilight, residents of your northern fjord weigh pooling effort into a geothermal community greenhouse."
        ),
        choices: [
          { k: "build_gh", label: EXT.t("Chung tay dựng nhà kính ấm chạy nước nóng lòng đất", "Join the geothermal greenhouse co-op"), sub: EXT.t("Sức khỏe +3 · Gắn kết +6", "Fresh greens + Warmth") },
          { k: "cabin_art", label: EXT.t("Tận dụng mùa đông tĩnh lặng viết lách hoặc học ngoại ngữ", "Use quiet winter nights for creative study"), sub: EXT.t("Trí tuệ +5 · Hạnh phúc +3", "Focus & Study") }
        ]
      }),
      apply: (k) => {
        extF().arcticDone = true;
        if (k === "build_gh") {
          safeEff({ hl: 3, so: 6, h: 4 });
          return EXT.t("Những chậu cà chua đỏ mọng giữa bão tuyết ngoài cửa kính khiến cả thị trấn ấm lòng đến lạ.", "Crisp tomatoes thriving behind frost-rimmed glass lifted spirits through dark midwinter.");
        }
        safeEff({ sm: 5, h: 3 });
        return EXT.t("Ngọn đèn bàn ấm áp suốt mùa đông giúp bạn hoàn thiện kỹ năng mới ngay giữa bão tuyết.", "Long quiet nights beside a warm reading lamp sharpened new fluency.");
      }
    },
    ext_island_reef_steward: {
      ok: () => okBase() && S.age >= 20 && getC() && ATOLL_SET.has(getC().id) && !extF().reefDone,
      build: () => ({
        title: EXT.t("Bảo Tồn Rạn Đầm Phá hay Cho Thuê Khai Thác", "Lagoon Sanctuary vs Short-Term Charter"),
        body: EXT.t(
          "Hội đồng làng đảo tranh luận về khu đầm phá giàu cá: khoanh vùng khu bảo tồn sinh thái du lịch cộng đồng hay cho đội tàu lớn khai thác thu phí ngay.",
          "Your island council debates zoning the rich outer lagoon as a regenerative eco-sanctuary versus licensing high-volume commercial trawlers."
        ),
        choices: [
          { k: "sanctuary", label: EXT.t("Ủng hộ khoanh vùng bảo tồn rạn san hô bền vững", "Back community reef sanctuary protection"), sub: EXT.t("Bảo vệ nguồn cá dài hạn · Uy tín", "Sustainable island future") },
          { k: "charter", label: EXT.t("Cấp phép khai thác ngắn hạn chia cổ tức ngay", "Approve commercial catch licenses"), sub: EXT.t("Tiền mặt ngay +lớn", "Fast dividend") }
        ]
      }),
      apply: (k) => {
        extF().reefDone = true;
        if (k === "sanctuary") {
          safeEff({ so: 5, h: 6, money: Math.round(safeInc(0.18)) });
          return EXT.t("Đầm phá xanh trở lại đón đàn cá sinh sản và khách du lịch sinh thái đều đặn quanh năm.", "Protected reefs rebounded briskly, sustaining artisanal fishers and steady eco-visitors.");
        }
        safeEff({ money: Math.round(safeInc(0.50)), h: -2 });
        return EXT.t("Khoản chia cổ tức năm nay khá cao nhưng ngư dân quanh bờ ngày càng phải đi xa mới có cá.", "Year-one dividends looked plump while nearshore waters grew noticeably quieter.");
      }
    },
    ext_megacity_burnout_exit: {
      ok: () => okBase() && S.age >= 28 && S.age <= 50 && S.urban && getC() && getC().ppp >= 28000 && !extF().burnoutExit,
      build: () => ({
        title: EXT.t("Áp Lực Kiệt Sức Giữa Siêu Đô Thị", "Megacity Burnout vs Slow Living"),
        body: EXT.t(
          "Chi phí thuê nhà ngất ngưởng, tiếng còi tàu điện và những đêm tăng ca đến kiệt sức khiến bác sĩ cảnh báo nhịp tim và giấc ngủ của bạn đang xuống cấp nghiêm trọng.",
          "Sky-high rent, packed metro platforms, and late-night screens left your doctor warning that stress is wearing down sleep and blood pressure."
        ),
        choices: [
          { k: "downshift", label: EXT.t("Chuyển về thành phố nhỏ yên bình, nhận lương vừa đủ", "Move to a calmer provincial town for balanced life"), sub: EXT.t("Sức khỏe +7 · Hạnh phúc +6", "Health & Peace") },
          { k: "push_climb", label: EXT.t("Cố trụ thêm năm năm chạm nấc thu nhập cao hơn", "Push five more years inside the metro core"), sub: EXT.t("Tiền +cao · Sức khỏe -4", "Higher pay · Burnout risk") }
        ]
      }),
      apply: (k) => {
        extF().burnoutExit = true;
        if (k === "downshift") {
          S.urban = false;
          safeEff({ hl: 7, h: 6 });
          return EXT.t("Buổi sáng dậy nghe tiếng chim ngoài hiên nhà thị xã yên bình trả lại cho bạn giấc ngủ say sau nhiều năm mệt nhoài.", "Provincial mornings with birdcalls outside your window restored deep, uninterrupted sleep.");
        }
        safeEff({ money: Math.round(safeInc(0.55)), hl: -4, h: -2 });
        return EXT.t("Tài khoản ngân hàng tăng lên nhanh chóng trên cao ốc kính nhưng lúc nào trên bàn cũng sẵn vỉ thuốc dạ dày.", "Your bank ledger climbed cleanly inside the glass tower right beside an antacid strip.");
      }
    },
    ext_proj_breakthrough: {
      ok: () => {
        const pr = EXT.getActiveProject && EXT.getActiveProject();
        return okBase() && pr && !pr.done && pr.progress >= Math.max(2, Math.floor(pr.duration / 2)) && !pr.boostOffered;
      },
      build: () => {
        const pr = EXT.getActiveProject();
        const spec = EXT.LIFE_PROJECTS[pr.id] || { vi: "Dự án Tâm huyết", en: "Life Project" };
        return {
          title: EXT.t("Bước Nhảy Vọt Giữa Chặng Dự Án", "Project Breakthrough Moment"),
          body: EXT.fmt(
            "Dự án dài hạn «{0}» của bạn đang bước vào giai đoạn nước rút thuận lợi. Một cơ hội tăng tốc xuất hiện giúp rút ngắn thời gian hoàn thành nếu bạn dồn thêm tâm sức ngay lúc này.",
            "Your multi-year project '{0}' hit strong momentum. A timely push could accelerate completion by a full year.",
            EXT.t(spec.vi, spec.en)
          ),
          choices: [
            { k: "sprint_finish", label: EXT.t("Dồn sức tăng tốc rút ngắn hẳn 1 năm chặng cuối", "Sprint hard to accelerate completion by 1 year"), sub: EXT.t("Tiền/Sức -nhẹ · Tiến độ +1 năm", "+1 yr project progress") },
            { k: "steady_pace", label: EXT.t("Giữ đều nhịp độ an toàn không vội vã", "Keep a steady sustainable pace"), sub: EXT.t("Hạnh phúc +2", "Steady progress") }
          ]
        };
      },
      apply: (k) => {
        const pr = EXT.getActiveProject && EXT.getActiveProject();
        if (pr) {
          pr.boostOffered = true;
          if (k === "sprint_finish") {
            pr.progress += 1;
            safeEff({ hl: -1, money: -Math.round(safeInc(0.08)), h: 3 });
            return EXT.t("Đợt nước rút dứt khoát đẩy tiến độ dự án tâm huyết tiến thẳng về đích!", "A decisive sprint pushed your flagship project much closer to the finish line!");
          }
        }
        safeEff({ h: 2 });
        return EXT.t("Bạn giữ vững nhịp bước đều đặn, tận hưởng từng chặng làm nên công trình của riêng mình.", "Keeping an unhurried pace honored the craft behind the project.");
      }
    },
    ext_elder_memoir: {
      ok: () => okBase() && S.age >= 70 && !extF().memoirWritten && ((extF().scars && extF().scars.length >= 2) || (extF().bonds && extF().bonds.length >= 2)),
      build: () => ({
        title: EXT.t("📖 Viết Hồi Ký Cho Con Cháu Mai Sau", "📖 Writing a Family Memoir for Future Generations"),
        body: EXT.t(
          "Nhìn lại những biến cố, bước ngoặt và những con người từng đi qua cuộc đời mình, bạn muốn ngồi chép lại thành cuốn hồi ký gia đình lưu giữ cho thế hệ tương lai.",
          "With a rich tapestry of turning points and lifelong companions behind you, you sit down to pen a personal memoir for descendants."
        ),
        choices: [
          { k: "honest_warts", label: EXT.t("Viết thật cả vấp ngã lẫn vinh quang như bài học sống động", "Write truthfully about both stumbles and triumphs"), sub: EXT.t("Hạnh phúc +6 · Lưu Gia phả 2.0", "Saves authentic memoir to Dynasty 2.0") },
          { k: "gentle_blessings", label: EXT.t("Ghi lại lời cảm ơn và dặn dò ấm áp cho đời sau", "Focus on gratitude and quiet blessings"), sub: EXT.t("Gắn kết +6 · Lưu Gia phả 2.0", "Saves warm memoir to Dynasty 2.0") }
        ]
      }),
      apply: (k) => {
        extF().memoirWritten = true;
        extF().memoirTone = k;
        safeEff({ h: 6, so: 5, sm: 2 });
        return EXT.t("Trang cuối cuốn sổ hồi ký đóng lại cùng giọt mực ấm áp; câu chuyện đời bạn sẽ còn tiếp tục sống trong ký ức hậu thế.", "Closing the final page of your memoir ensured your lived story walks forward with your heirs.");
      }
    }
  };

  // =========================================================================
  // UNIFIED ARC + MEGA-ARC SCHEDULER (BALANCED + DENSE PACING SUPPORT)
  // =========================================================================
  const CONTINUATION_PRIORITY = [
    ["ext_bond_dark_hour_aid", 0.92, 0.34],
    ["ext_conf_resolution", 0.90, 0.32],
    ["ext_conf_refugee_rebuild", 0.85, 0.44],
    ["ext_conf_stay_aid", 0.85, 0.42],
    ["ext_mig_return", 0.82, 0.44],
    ["ext_mig_crossroads", 0.80, 0.46],
    ["ext_mig_trial", 0.82, 0.46],
    ["ext_home_hearth", 0.80, 0.48],
    ["ext_home_fever_choice", 0.80, 0.48],
    ["ext_home_rate_shock", 0.84, 0.44],
    ["ext_whistle_vindicate", 0.85, 0.44],
    ["ext_whistle_stand", 0.85, 0.44],
    ["ext_gray_inquiry", 0.82, 0.44],
    ["ext_dis_memorial", 0.78, 0.50],
    ["ext_dis_relocate_or_stay", 0.88, 0.40],
    ["ext_dis_neighbor_plea", 0.90, 0.36],
    ["ext_fam_orphan_bloom", 0.82, 0.48],
    ["ext_fam_turning", 0.82, 0.46],
    ["ext_kin_ancestral_peace", 0.76, 0.50],
    ["ext_kin_court_or_yield", 0.84, 0.46],
    ["ext_tal_legacy", 0.78, 0.50],
    ["ext_tal_setback", 0.82, 0.46],
    ["ext_tal_sacrifice", 0.82, 0.46],
    ["ext_mid_harvest", 0.78, 0.50],
    ["ext_mid_reinvent", 0.82, 0.46],
    ["ext_dyn_homeland_pilgrimage", 0.80, 0.44],
    ["ext_dyn_modernize", 0.78, 0.48],
    ["ext_dyn_takeover", 0.84, 0.40],
    ["ext_dyn_open_heirloom", 0.80, 0.44],
    ["ext_proj_breakthrough", 0.82, 0.42],
    ["ext_bond_protege_gratitude", 0.78, 0.50],
    ["ext_bond_rival_thaw", 0.74, 0.52],
    ["ext_will_exile_homecoming", 0.75, 0.48],
    ["ext_will_prepare", 0.72, 0.50],
    ["ext_will_sunset", 0.70, 0.56],
    ["ext_elder_memoir", 0.68, 0.56],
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
    ["ext_coop_build", 0.75, 0.50]
  ];

  const STARTER_POOL = [
    ["ext_conf_outbreak", 0.34, 0.38],
    ["ext_dis_onset", 0.14, 0.40],
    ["ext_macro_inflation_hedge", 0.24, 0.48],
    ["ext_macro_boom_venture", 0.24, 0.48],
    ["ext_vn_doimoi_shop", 0.26, 0.50],
    ["ext_vn_mekong_adapt", 0.22, 0.52],
    ["ext_sea_industrial_shift", 0.20, 0.50],
    ["ext_nomad_steppe_move", 0.22, 0.50],
    ["ext_arctic_dark_winter", 0.22, 0.50],
    ["ext_island_reef_steward", 0.22, 0.50],
    ["ext_megacity_burnout_exit", 0.20, 0.50],
    ["ext_mig_offer", 0.16, 0.50],
    ["ext_home_dream", 0.18, 0.52],
    ["ext_gray_tempt", 0.13, 0.54],
    ["ext_fam_strain", 0.16, 0.54],
    ["ext_fam_orphan_take", 0.14, 0.54],
    ["ext_kin_land_dispute", 0.15, 0.54],
    ["ext_tal_discovery", 0.18, 0.48],
    ["ext_mid_crossroad", 0.18, 0.52],
    ["ext_bond_youth_pledge", 0.22, 0.48],
    ["ext_biz_start", 0.14, 0.56],
    ["ext_remit_depart", 0.14, 0.52],
    ["ext_care_onset", 0.14, 0.58],
    ["ext_chronic_diag", 0.13, 0.60],
    ["ext_auto_shift", 0.13, 0.54],
    ["ext_coop_drought", 0.13, 0.62]
  ];

  function buildDecPayload(id) {
    if (id === "ext_conf_outbreak" && EXT.pickSafeHaven) {
      return { havenIso: EXT.pickSafeHaven(S.cur) };
    }
    if (id === "ext_mig_offer") {
      return { iso: pickSafeForeign() };
    }
    return {};
  }

  function getYrDecCount(yr) {
    const c = S._extLastCountYr === yr ? (S._extDecCountYr || 0) : 0;
    return Math.max(c, S._extDecYr === yr ? 1 : 0);
  }

  function queueExpandedDec(id, delayOverride) {
    if (typeof queue !== "function" || typeof DEC === "undefined" || !DEC[id]) return false;
    if (S.queue && S.queue.some((q) => q && q.type === "dec" && q.id === id)) return false;
    const yr = getYr();
    const nextCount = getYrDecCount(yr) + 1;
    queue(delayOverride != null ? delayOverride : 0.46, "dec", id, buildDecPayload(id));
    S._extDecYr = yr;
    S._extDecCountYr = nextCount;
    S._extLastCountYr = yr;
    return true;
  }

  EXT.pickArcDecision = function (secondPassDelay) {
    if (typeof queue !== "function" || typeof DEC === "undefined" || !S || S.deathAt || S.replay || S.isComp) {
      return false;
    }
    const yr = getYr();
    const maxPerYr = EXT.isDensePacing && EXT.isDensePacing() ? 2 : 1;
    if (getYrDecCount(yr) >= maxPerYr) return false;

    const denseMult = EXT.isDensePacing && EXT.isDensePacing() ? 1.45 : 1.0;

    // 1. Strict priority on active continuations, lifelines, Dynasty 2.0 & Will
    for (const [id, prob, delay] of CONTINUATION_PRIORITY) {
      const d = DEC[id];
      if (d && d.ok && d.ok()) {
        if (rollP(Math.min(0.95, prob * denseMult))) {
          if (queueExpandedDec(id, secondPassDelay != null ? secondPassDelay : delay)) return true;
        }
      }
    }

    // 2. Fair rotated shuffle of starter arcs so ext3 & ext4 starters get equal airtime
    const n = STARTER_POOL.length;
    const startIdx = (yr + (S.age || 0) * 7) % n;
    for (let k = 0; k < n; k++) {
      const [id, prob, delay] = STARTER_POOL[(startIdx + k) % n];
      const d = DEC[id];
      if (d && d.ok && d.ok()) {
        if (rollP(Math.min(0.90, prob * denseMult))) {
          if (queueExpandedDec(id, secondPassDelay != null ? secondPassDelay : delay)) return true;
        }
      }
    }
    return false;
  };

  EXT.scheduleDenseSecondPass = function () {
    if (!EXT.isDensePacing || !EXT.isDensePacing()) return;
    if (!okBase()) return;
    const yr = getYr();
    if (getYrDecCount(yr) < 2) {
      EXT.pickArcDecision(0.76);
    }
    if (typeof queue === "function" && EXT.pickExtraDenseFeedEvent) {
      const evId = EXT.pickExtraDenseFeedEvent();
      if (evId && (!S.queue || !S.queue.some((q) => q && q.type === "ev" && q.id === evId))) {
        queue(0.66, "ev", evId, { late: 1 });
      }
    }
  };
})();
