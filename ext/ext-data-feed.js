/* 1in8b Expanded Edition — Layer 1: 100 Deep Interconnected Native Feed Events (injected into EVENTS & EVMAP) */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  const SEA_SET = new Set(["VNM", "THA", "IDN", "PHL", "MYS", "SGP", "KHM", "LAO", "MMR", "BRN", "TLS"]);
  const STEPPE_SET = new Set(["MNG", "KAZ", "KGZ", "TJK", "UZB", "TKM"]);
  const MINE_SET = new Set(["CHL", "PER", "BOL", "ZMB", "COD", "ZAF", "AUS", "GHA", "BWA", "MNG", "PNG"]);
  const ARCTIC_SET = new Set(["ISL", "GRL", "FRO", "NOR", "FIN", "SWE"]);
  const ATOLL_SET = new Set(["TUV", "KIR", "MHL", "MDV", "NRU", "FSM", "PLW", "FJI", "WSM", "TON", "VUT", "SLB", "BHS", "ATG", "SYC", "PYF", "NCL", "GUM", "BMU", "GRD", "DMA", "KNA", "LCA", "VCT", "BRB"]);
  const MICRO_SET = new Set(["MCO", "AND", "LIE", "SMR", "VAT", "LUX", "SGP", "BRN"]);
  const EA_METRO = new Set(["JPN", "KOR", "TWN", "CHN", "SGP"]);

  function getYr() {
    return typeof calYr === "function" ? calYr() : 2026;
  }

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

  function dishOf(iso) {
    return (typeof DISH !== "undefined" && DISH[iso]) || EXT.t("món truyền thống quê nhà", "a homemade staple dish");
  }

  function festOf(iso) {
    return (typeof FEST_C !== "undefined" && FEST_C[iso]) || EXT.t("ngày hội địa phương", "a local seasonal festival");
  }

  function okFeed() {
    return typeof S !== "undefined" && S && !S.deathAt && !S.replay && !S.isComp && S.job !== "prison";
  }

  function fw(base) {
    return () => (EXT.isDensePacing && EXT.isDensePacing() ? base * 1.55 : base);
  }

  function safeEff(d) {
    if (typeof eff === "function") eff(d);
  }

  function safeInc(frac) {
    try {
      const c = getC();
      if (typeof incomeAt === "function" && c) return Math.max(250, Math.round(incomeAt(c, frac || 0.5)));
    } catch (_) {}
    return 1600;
  }

  function isWorking() {
    return typeof S !== "undefined" && S && S.job && !["student", "seeking", "retired", "homemaker", "prison"].includes(S.job);
  }

  function ev(id, a, w, gap, cond, run) {
    return {
      id,
      a,
      w: typeof w === "function" ? w : fw(w),
      gap: gap || 12,
      c: () => okFeed() && (!cond || cond(getC(), getYr())),
      run: () => run(getC(), getYr())
    };
  }

  function evText(vi, en, factVi, factEn, kind) {
    const f = factVi ? EXT.t(factVi, factEn) : null;
    return { t: EXT.t(vi, en), f, k: kind || "ev" };
  }

  EXT.EV_BOOK_LABELS = {
    ext_ev_vn_motorcycle: EXT.t("Mua xe máy gia đình", "Family Motorbike Purchase"),
    ext_ev_vn_factory_ot: EXT.t("Tiền tăng ca KCN", "Factory Overtime Pay"),
    ext_ev_vn_land_fever: EXT.t("Giao dịch đất vùng ven", "Peri-urban Land Deal"),
    ext_ev_macro_grocery_spike: EXT.t("Chi phí sinh hoạt thời bão giá", "Inflation Living Expenses"),
    ext_ev_liv_first_paycheck: EXT.t("Tháng lương đầu đời", "First Paycheck"),
    ext_ev_liv_medical_bill: EXT.t("Chi phí viện phí bất ngờ", "Unexpected Medical Expense"),
    ext_ev_liv_debt_cleared: EXT.t("Khoảnh khắc sạch nợ", "Debt-Free Milestone"),
    ext_ev_liv_harvest_slump: EXT.t("Mất giá nông sản", "Harvest Price Drop")
  };

  // === GROUP 1 (25 EVENTS): VIETNAM & SOUTHEAST ASIA ACROSS ERAS ===
  const VN_SEA_EVENTS = [
    ev("ext_ev_vn_ration_line", [6, 28], 2.2, 18, (c, y) => c && c.id === "VNM" && y >= 1975 && y <= 1986, () => {
      safeEff({ hl: -1, h: 1 });
      return evText(
        "Từ mờ sáng bạn cầm sổ gạo và tem phiếu ra xếp hàng trước cửa hàng mậu dịch; viên gạch đặt giữ chỗ ngay ngắn thành ký ức khó quên của một thời bao cấp.",
        "Before dawn you lined up with rice ration coupons outside the state store, marking your spot with a brick—an unforgettable ritual of the subsidy era.",
        "Giai đoạn kinh tế kế hoạch hóa tập trung trước Đổi Mới 1986 gắn liền với chế độ phân phối tem phiếu nhu yếu phẩm.",
        "Prior to the 1986 Doi Moi reforms, essential staples in Vietnam were distributed through state ration booklets."
      );
    }),
    ev("ext_ev_vn_kerosene_lamp", [5, 16], 1.8, 16, (c, y) => SEA_SET.has(c && c.id) && y <= 1995, () => {
      safeEff({ sm: 2, h: 2 });
      return evText(
        "Cả xóm mất điện tối thui, bạn ngồi học bài bên ngọn đèn dầu hoa kỳ nhỏ hắt bóng lên vách vôi, vừa ôn chữ vừa nghe tiếng ếch nhái ngoài đồng.",
        "During an evening blackout, you studied beside a flickering kerosene lamp as frogs echoed across neighboring fields.",
        "Tỷ lệ tiếp cận điện lưới tại Đông Nam Á đã tăng vượt bậc từ cuối thập niên 1980 đến đầu thế kỷ XXI (World Bank).",
        "Rural electrification across Southeast Asia expanded rapidly from the late 1980s onward (World Bank)."
      );
    }),
    ev("ext_ev_vn_doimoi_stall", [18, 48], 2.0, 18, (c, y) => c && c.id === "VNM" && y >= 1987 && y <= 2002, () => {
      safeEff({ money: Math.round(safeInc(0.12)), h: 3 });
      return evText(
        "Không khí buôn bán thời kỳ đầu Đổi Mới rộn ràng khắp phố; nhà bạn kê thêm chiếc bàn gỗ trước hiên bán nước chè, tạp hóa nhỏ đủ đong gạo từng ngày.",
        "Early Doi Moi street commerce buzzed across town; your household set out a small wooden table by the porch selling tea and staples.",
        "Cải cách Đổi Mới mở đường cho kinh tế hộ gia đình và tiểu thương phát triển mạnh tại Việt Nam (World Bank).",
        "Doi Moi reforms legalized private household stalls and spurred rapid grassroots entrepreneurship (World Bank)."
      );
    }),
    ev("ext_ev_vn_bw_tv_match", [7, 45], 1.7, 20, (c, y) => SEA_SET.has(c && c.id) && y >= 1982 && y <= 2003, () => {
      safeEff({ so: 4, h: 4 });
      return evText(
        "Cả xóm kéo ghế nhựa sang nhà bác hàng xóm xem ké chiếc tivi trắng đen truyền hình trận bóng đá khu vực; mỗi pha ghi bàn cả ngõ hò reo vang dội.",
        "The whole alley hauled plastic stools to a neighbor's porch to crowd around a black-and-white TV during a regional football match.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_vn_motorcycle", [20, 48], 1.8, 22, (c, y) => SEA_SET.has(c && c.id) && y >= 1992 && S.money >= 600, () => {
      safeEff({ money: -Math.round(safeInc(0.28)), so: 3, h: 4 });
      return evText(
        "Gia đình chắt chiu mua được chiếc xe máy đầu tiên; từ đây quãng đường đi làm, chở hàng chợ sớm và về quê ngày Tết nhẹ gánh đi bao phần.",
        "After careful saving, your household bought its first motorbike—turning long commutes, market runs, and Lunar New Year trips far easier.",
        "Xe máy từng là tài sản cơ giới chủ lực giúp kết nối lao động và thương mại đô thị–nông thôn khắp Đông Nam Á.",
        "Motorbikes served as the backbone of household mobility and small commerce across Southeast Asia."
      );
    }),
    ev("ext_ev_vn_cram_summer", [15, 19], 2.1, 10, (c) => SEA_SET.has(c && c.id) && S.school, () => {
      safeEff({ sm: 4, hl: -1 });
      EXT.spawnBond && EXT.spawnBond("childhood_friend", { trust: 1, vi: "Bạn cùng bàn ôn thi đại học thâu đêm.", en: "Desk-mate through sweltering university entrance cram sessions." });
      return evText(
        "Tháng sáu oi ả dưới chiếc quạt trần quay lọc xọc, bạn và nhóm bạn luyện đề thi thâu đêm bên ca trà đá đặc quánh chuẩn bị cho kỳ vượt vũ môn.",
        "Beneath a rattling ceiling fan in humid June, you and classmates drilled exam papers late into the night for university entrance tests.",
        "Kỳ thi tuyển sinh đại học quốc gia luôn là bước ngoặt lớn của hàng triệu thanh niên Đông Nam Á (UNESCO).",
        "High-stakes national entrance exams shape educational trajectories for millions across Southeast Asia (UNESCO)."
      );
    }),
    ev("ext_ev_vn_factory_ot", [18, 42], 2.1, 14, (c, y) => SEA_SET.has(c && c.id) && y >= 1998 && isWorking(), () => {
      safeEff({ money: Math.round(safeInc(0.16)), hl: -2, so: -1 });
      return evText(
        "Đơn hàng xuất khẩu cuối quý dồn dập; bạn đăng ký tăng ca ba tuần liền ở khu công nghiệp, tay mỏi rã rời nhưng gói ghém thêm được ít tiền gửi về gia đình.",
        "Quarter-end export orders surged; you picked up three weeks of industrial-park overtime—exhausting shifts that yielded vital extra remittances.",
        "Sản xuất định hướng xuất khẩu thu hút hàng chục triệu lao động trẻ từ nông thôn ra khu công nghiệp Đông Nam Á (ILO).",
        "Export-oriented manufacturing drew millions of rural workers into Southeast Asian industrial corridors (ILO).",
        "ev"
      );
    }),
    ev("ext_ev_vn_boarding_alley", [18, 34], 1.7, 16, (c) => SEA_SET.has(c && c.id) && S.urban && !S.house, () => {
      safeEff({ so: 2, h: -1 });
      return evText(
        "Căn phòng trọ 14 mét vuông lợp tôn nóng hầm hập ban trưa, nhưng tối đến hàng xóm cùng xóm trọ lại chia nhau đĩa rau luộc và hỏi han chuyện quê nhà.",
        "Your cramped tin-roofed rental room baked under noon heat, yet evenings brought shared plates of greens and hometown stories with corridor neighbors.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_vn_mekong_flood", [10, 65], 1.9, 16, (c) => c && (c.id === "VNM" || c.id === "KHM"), () => {
      safeEff({ h: 2, money: Math.round(safeInc(0.05)) });
      return evText(
        "Mùa nước nổi tràn đồng mang theo phù sa, cá linh và bông điên điển vàng rực; lũ trẻ chèo xuồng ba lá giăng lưới dọc bờ kênh đầy tiếng cười.",
        "Seasonal floodwaters covered the delta with silt, small river fish, and golden sesbania blossoms as wooden skiffs glided down the canals.",
        "Chế độ lũ hiền hòa theo mùa đóng vai trò cốt lõi trong nuôi trồng thủy sản và bổ sung phù sa cho châu thổ Cửu Long (FAO).",
        "Seasonal river pulses nourish fisheries and replenish soil fertility across the lower Mekong delta (FAO).",
        "warm"
      );
    }),
    ev("ext_ev_vn_central_typhoon", [10, 72], 1.8, 16, (c) => SEA_SET.has(c && c.id) && (c.id === "VNM" || c.id === "PHL"), () => {
      safeEff({ hl: -2, h: -3, so: 5 });
      EXT.spawnBond && EXT.spawnBond("benefactor", { trust: 2, vi: "Hàng xóm cùng bạn dỡ ngói, chèo ghe cứu người đêm bão đổ bộ.", en: "Neighbor who climbed rooftops and paddled through floodwaters with you during a typhoon." });
      EXT.addScar && EXT.addScar("storm_survivor", "Trải qua trận bão lũ lịch sử", "Weathered a severe coastal typhoon");
      return evText(
        "Bão lớn đổ bộ lúc nửa đêm cuốn bay mái tôn; bạn cùng hàng xóm cột dây thừng dìu người già qua dòng nước xiết, rồi chia nhau từng gói mì sống đợi trời sáng.",
        "A midnight typhoon tore off tin roofs; neighbors roped themselves together to guide elders above rising floodwaters and shared dry noodles until dawn.",
        "Việt Nam và Philippines nằm trong nhóm các quốc gia chịu tần suất bão nhiệt đới cao nhất thế giới (World Bank).",
        "Vietnam and the Philippines sit along one of the world's most active tropical-cyclone corridors (World Bank).",
        "bad"
      );
    }),
    ev("ext_ev_vn_tet_bus", [18, 65], 1.7, 15, (c) => SEA_SET.has(c && c.id), () => {
      safeEff({ h: 4, so: 3 });
      return evText(
        "Chiều 29 tháng Chạp, bạn chen chân lên chuyến xe khách đường dài chật kín hành lý và cành đào, mắt háo hức mong về kịp bữa cơm tất niên sum họp.",
        "On the eve of Lunar New Year, you squeezed onto an overnight intercity coach packed with gifts and peach blossoms, eager for family dinner.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_vn_sidewalk_cafe", [19, 75], 1.5, 14, (c) => c && c.id === "VNM", () => {
      safeEff({ h: 2, so: 2 });
      return evText(
        "Buổi sáng bên ly cà phê phin nhỏ giọt chậm rãi ngoài vỉa hè, đọc lướt tin thời sự và nghe mấy bác lớn tuổi bàn rôm rả đủ chuyện thời cuộc.",
        "Morning began with slow drip coffee on low sidewalk stools, watching motorbikes weave past while elders debated local news.",
        "Văn hóa cà phê phin vỉa hè là không gian giao tiếp cộng đồng đặc trưng tại các đô thị Việt Nam.",
        "Sidewalk phin-coffee stalls act as informal neighborhood gathering squares across Vietnamese cities."
      );
    }),
    ev("ext_ev_vn_xkld_night_class", [19, 36], 1.8, 18, (c, y) => SEA_SET.has(c && c.id) && y >= 2005 && S.cur === S.born, () => {
      safeEff({ sm: 3, money: -120 });
      return evText(
        "Sau ca làm tối, bạn chạy vội tới lớp ngoại ngữ cơ bản; trên bảng đầy ghi chú từ vựng công trường và câu chào hỏi của những người nuôi giấc mơ đi làm ăn xa.",
        "After work shifts, you hurried to an evening foreign-language class crowded with workers memorizing safety terms and greetings for overseas contracts.",
        "Lao động hợp đồng có thời hạn giúp nhiều hộ gia đình tích lũy vốn vượt chuẩn nghèo ban đầu (IOM).",
        "Contract labor migration provides many families with capital to clear debt and build small businesses (IOM)."
      );
    }),
    ev("ext_ev_vn_land_fever", [22, 62], 1.6, 18, (c, y) => SEA_SET.has(c && c.id) && y >= 2006, () => {
      const hasHouse = (S.house || 0) > 0;
      if (hasHouse) S.house += Math.round(safeInc(0.35));
      safeEff({ h: hasHouse ? 3 : -3 });
      return evText(
        hasHouse
          ? "Tin mở đường mới khiến cò đất tấp nập về đầu ngõ hỏi giá mỗi ngày; giá trị ngôi nhà bạn tăng vọt dù bạn vẫn giữ chốn đi về."
          : "Cơn sốt đất vùng ven thổi giá thuê trọ và nền đất tăng chóng mặt; người làm công ăn lương nhìn bảng giá mà giật mình ngao ngán.",
        hasHouse
          ? "Speculators swarmed the lane after road rumors broke; your property's paper valuation jumped overnight even though you stayed put."
          : "Peri-urban land speculation pushed rents and lot prices out of reach, leaving wage earners watching from the sidelines.",
        null, null, hasHouse ? "ev" : "bad"
      );
    }),
    ev("ext_ev_vn_alley_wedding", [16, 75], 1.4, 16, (c) => SEA_SET.has(c && c.id), () => {
      safeEff({ so: 3, h: 2, money: -45 });
      return evText(
        "Rạp cưới dựng ngay trong con hẻm nhỏ, loa kẹo kéo vang từ sáng; cả xóm phụ nhau bê mâm cổ, nâng ly chúc phúc rộn ràng như ngày hội chung.",
        "A festive canopy went up right inside the narrow lane; neighbors helped carry trays and toasted the newlyweds until dusk.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_vn_covid_lockdown", [10, 88], 2.2, 40, (c, y) => y >= 2020 && y <= 2022, () => {
      safeEff({ hl: -2, h: -4, so: 3 });
      return evText(
        "Những tháng giãn cách nghiêm ngặt, phố xá im ắng lạ thường chỉ nghe tiếng còi xe cứu thương và loa phường; túi rau tiếp tế treo trước cổng trở thành nghĩa tình khó quên.",
        "During strict lockdowns, empty streets echoed only with sirens and neighborhood loudspeakers, while bags of shared vegetables hung on gates became lifelines.",
        "Đại dịch toàn cầu đã gây đứt gãy chuỗi cung ứng và làm hàng trăm triệu lao động phi chính thức sụt giảm thu nhập nghiêm trọng (ILO).",
        "The pandemic severely disrupted urban livelihoods and pushed informal workers into acute income vulnerability (ILO).",
        "bad"
      );
    }),
    ev("ext_ev_vn_midautumn", [4, 16], 1.8, 12, (c) => c && (c.id === "VNM" || c.id === "CHN" || c.id === "TWN"), () => {
      safeEff({ h: 4, so: 2 });
      return evText(
        "Đêm Rằm tháng Tám trăng tròn vành vạnh, bạn cùng lũ bạn rước đèn ông sao giấy bóng kính đỏ đi dọc đầu làng theo nhịp trống múa lân tùng cắc.",
        "Under the full Mid-Autumn moon, you paraded handmade star lanterns down the street behind booming lion-dance drums.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_vn_app_rider_rain", [19, 45], 1.6, 14, (c, y) => SEA_SET.has(c && c.id) && y >= 2016 && S.urban, () => {
      safeEff({ money: Math.round(safeInc(0.05)), hl: -1 });
      return evText(
        "Cơn mưa giông bất chợt giữa giờ tan tầm khiến phố ngập nửa bánh xe; khoác áo mưa chạy nốt cuốc hàng cuối ngày, bạn thấm thía từng đồng mồ hôi phố thị.",
        "A sudden rush-hour downpour flooded curb lanes; wrapped in a thin poncho on the final evening run, you felt every ounce of urban hustle.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_vn_ev_green_shift", [16, 72], 1.7, 20, (c, y) => SEA_SET.has(c && c.id) && y >= 2027, () => {
      safeEff({ hl: 2, h: 2 });
      return evText(
        "Xe buýt điện và xe máy dùng pin dần thay thế tiếng nổ ồn ào ở các đại lộ Đông Nam Á; bầu không khí buổi sáng bớt khói bụi hơn hẳn thập niên trước.",
        "Quiet electric buses and two-wheelers steadily replaced smoky exhaust on Southeast Asian boulevards, noticeably clearing the morning air.",
        "Điện khí hóa giao thông hai bánh và công cộng là giải pháp giảm phát thải đô thị hiệu quả nhất tại châu Á (IEA).",
        "Electrifying two-wheelers and public buses ranks among Asia's highest-impact urban clean-air transitions (IEA).",
        "ev"
      );
    }),
    ev("ext_ev_sea_monsoon_market", [12, 70], 1.5, 14, (c) => SEA_SET.has(c && c.id), () => {
      safeEff({ h: 2, so: 2 });
      return evText(
        "Chợ sớm sau trận mưa đêm ngào ngạt mùi sả gừng và trái cây theo mùa; các bà các chị thoăn thoắt cân hàng dưới ánh đèn vàng ấm áp.",
        "After night rain, the wet market smelled of fresh lemongrass, ginger, and seasonal fruit beneath warm bare bulbs.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_sea_digital_stall", [20, 62], 1.6, 15, (c, y) => SEA_SET.has(c && c.id) && y >= 2022 && (c.net || 0) >= 55, () => {
      safeEff({ money: Math.round(safeInc(0.08)), sm: 1 });
      return evText(
        "Ngay cả gánh hàng ăn quen đầu ngõ cũng dán mã QR chuyển khoản gọn nhẹ; việc ghi sổ thu chi hằng ngày trở nên nhanh nhạy hơn hẳn.",
        "Even your favorite corner noodle cart posted a scannable QR payment card, bringing cashless bookkeeping right to neighborhood alleys.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_sea_hometown_grave", [16, 85], 1.5, 16, (c) => c && (c.id === "VNM" || c.id === "CHN" || c.id === "TWN" || c.id === "SGP"), () => {
      safeEff({ so: 3, h: 1 });
      return evText(
        "Dịp Thanh Minh cả đại gia đình tề tựu dọn cỏ, thắp hương viếng mộ tổ tiên trên triền đồi rồi ngồi kể lại cho lớp trẻ nghe gia phong dòng họ.",
        "At Tomb-Sweeping season, extended kin gathered on the hillside to tend ancestral graves and pass down stories of earlier generations.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_sea_tutoring_race", [11, 18], 1.7, 12, (c) => (SEA_SET.has(c && c.id) || EA_METRO.has(c && c.id)) && S.school, () => {
      safeEff({ sm: 3, h: -2 });
      return evText(
        "Lịch học chính khóa nối tiếp các ca học thêm buổi tối khiến ba lô lúc nào cũng trĩu nặng sách bài tập, đổi lại điểm số tiến bộ từng tháng.",
        "Back-to-back school days and evening tutoring kept your satchel heavy with workbooks while steadily pushing test scores up.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_vn_rice_harvest_coop", [15, 70], 1.6, 18, (c) => c && c.id === "VNM" && !S.urban, () => {
      safeEff({ money: Math.round(safeInc(0.09)), so: 3 });
      return evText(
        "Vụ gặt lúa chín vàng trải dài tít tắp, máy gặt đập liên hợp gầm vang ngoài đồng thay dần liềm hái thủ công, cả xóm đổi công phơi thóc đầy sân hợp tác xã.",
        "Golden rice stretched to the horizon as combine harvesters replaced hand sickles and neighbors traded labor drying grain across the courtyard.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_sea_flooded_commute", [18, 60], 1.6, 16, (c) => SEA_SET.has(c && c.id) && S.urban, () => {
      safeEff({ hl: -1, h: -2 });
      return evText(
        "Triều cường dâng đúng giờ tan sở biến đại lộ thành sông; hàng dài xe cộ bì bõm dắt bộ qua đoạn nước ngập đen kịt.",
        "A high tidal surge at rush hour turned city boulevards into canals, forcing rows of commuters to wade slowly beside stalled bikes.",
        "Sụt lún nền đất kết hợp triều cường làm gia tăng rủi ro ngập úng đô thị tại nhiều siêu đô thị ven biển châu Á (IPCC).",
        "Land subsidence paired with king tides increasingly disrupts daily commutes across coastal Asian cities (IPCC).",
        "bad"
      );
    })
  ];

  // === GROUP 2 (25 EVENTS): LIVELIHOOD, MACRO-ECONOMY & CAREERS ===
  const LIVELIHOOD_MACRO_EVENTS = [
    ev("ext_ev_liv_first_paycheck", [16, 28], 2.4, 25, () => isWorking() && !flagsSafe().gotFirstPayEv, () => {
      flagsSafe().gotFirstPayEv = true;
      safeEff({ h: 6, so: 4, money: Math.round(safeInc(0.10)) });
      return evText(
        "Tháng lương tự tay làm ra đầu tiên được nhận đủ; bạn trích ngay một phần mua biếu người thân món quà nhỏ, cảm giác trưởng thành dâng lên trọn vẹn.",
        "Your very first self-earned paycheck arrived; setting aside part of it for a modest gift home brought a lasting pride of independence.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_liv_master_artisan", [18, 36], 1.9, 24, () => isWorking() && !EXT.getBond("mentor"), () => {
      safeEff({ sm: 4, h: 3 });
      const b = EXT.spawnBond && EXT.spawnBond("mentor", { trust: 2, vi: "Người thợ cả tận tình truyền thụ bí quyết nghề nghiệp.", en: "Veteran craft master who shared hard-earned trade secrets." });
      return evText(
        `Người thợ cả ${b ? b.name + " " : ""}từng giữ kẽ nay thấy bạn chịu khó thức khuya sửa lỗi nên đã mở lòng chỉ trọn bí quyết nghề mà sách vở không dạy.`,
        `Veteran supervisor ${b ? b.name + ", " : ""}seeing your quiet persistence after hours, finally taught you the unwritten trade techniques books never mention.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_macro_grocery_spike", [20, 82], 2.2, 10, (c) => c && ((c._extInflation || 0) >= 0.085 || c._extShockCode === 4), (c) => {
      const loss = Math.round(safeInc(0.11));
      safeEff({ money: -loss, h: -3 });
      return evText(
        `Bão giá ập tới khi lạm phát ở ${cName(c.id)} leo lên mức cao (~${Math.round((c._extInflation || 0.09) * 100)}%/năm): bó rau, lít dầu ăn và tiền điện đều nhích lên từng tuần.`,
        `Inflation hit ~${Math.round((c._extInflation || 0.09) * 100)}% in ${cName(c.id)}: cooking oil, produce, and utility bills climbed visibly from week to week.`,
        "Lạm phát lương thực và năng lượng tác động nặng nề nhất lên các hộ có tỷ trọng chi tiêu thiết yếu cao (World Bank).",
        "Food and energy inflation disproportionately squeezes households spending most income on daily necessities (World Bank).",
        "bad"
      );
    }),
    ev("ext_ev_macro_hiring_freeze", [22, 60], 2.0, 14, (c) => c && ((c._extJobCycle || 0) <= -0.35 || c._extShockCode === 5) && isWorking(), () => {
      safeEff({ h: -3, money: -Math.round(safeInc(0.06)) });
      return evText(
        "Làn sóng cắt giảm nhân sự lan khắp khu vực: doanh nghiệp thắt chặt thưởng, giảm ca và không tuyển mới khiến ai đi làm cũng nơm nớp giữ việc.",
        "A regional hiring freeze swept employers: bonuses vanished, shifts shortened, and coworkers held tightly onto whatever steady hours remained.",
        null, null, "bad"
      );
    }),
    ev("ext_ev_macro_export_boom", [20, 62], 1.9, 14, (c) => c && ((c._extJobCycle || 0) >= 0.35 || c._extShockCode === 1 || c._extShockCode === 6), () => {
      safeEff({ money: Math.round(safeInc(0.18)), h: 4 });
      return evText(
        "Nền kinh tế địa phương vào chu kỳ tăng trưởng nóng: các nhà máy và dịch vụ tranh nhau tuyển người, lương thưởng cuối năm nhích lên đáng kể.",
        "The local economy entered an expansion cycle: factories and service shops competed for staff, lifting wages and year-end bonuses.",
        null, null, "big"
      );
    }),
    ev("ext_ev_liv_biz_partner", [23, 52], 1.6, 25, () => isWorking() && !EXT.getBond("partner_biz"), () => {
      const b = EXT.spawnBond && EXT.spawnBond("partner_biz", { trust: 1, vi: "Người quen đáng tin rủ hùn vốn làm ăn chung.", en: "Dependable colleague who floated a small side-venture together." });
      safeEff({ so: 3, sm: 2 });
      return evText(
        `Bạn quen được ${b ? b.name : "một người cộng sự ăn ý"} trong lúc giao nhận hàng; hai người ngồi lại tính toán sổ sách và hứa có dịp sẽ hùn vốn mở mối làm ăn riêng.`,
        `While coordinating deliveries you clicked with ${b ? b.name : "a sharp colleague"}; over ledger notes you both sketched plans to team up one day.`,
        null, null, "ev"
      );
    }),
    ev("ext_ev_liv_protege_mentor", [34, 66], 1.8, 22, () => isWorking() && !EXT.getBond("protege"), () => {
      const b = EXT.spawnBond && EXT.spawnBond("protege", { trust: 2, vi: "Người em mới vào nghề được bạn che chở lúc chập chững.", en: "Rookie newcomer you shielded during their anxious first month on the job." });
      safeEff({ h: 4, so: 3 });
      return evText(
        `Một nhân viên trẻ (${b ? b.name : "mới ra trường"}) suýt bị đuổi việc vì lỗi ngây ngô đầu tuần; bạn đứng ra nhận lỗi cùng hướng dẫn lại từng khâu để em có cơ hội ở lại.`,
        `A nervous newcomer (${b ? b.name : "fresh hire"}) nearly lost their job over a rookie mistake; you stepped in to vouch for them and walk them through every step.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_liv_near_miss_accident", [18, 60], 1.7, 18, () => isWorking(), () => {
      safeEff({ hl: -3, h: -2 });
      return evText(
        "Một kiện hàng nặng suýt trượt giàn giáo ngay sát vai bạn giữa ca chiều; cú thoát hiểm trong gang tấc nhắc nhở rõ cái giá của an toàn lao động.",
        "A heavy pallet slipped past your shoulder on the afternoon shift—a hair's-breadth miss that underscored how thin workplace safety margins can be.",
        "Tai nạn lao động có thể phòng tránh gây thiệt hại nặng nề về sức khỏe và thu nhập hộ gia đình mỗi năm (ILO).",
        "Preventable workplace injuries remain a major shock to household health and earnings worldwide (ILO).",
        "bad"
      );
    }),
    ev("ext_ev_liv_debt_cleared", [22, 68], 2.0, 20, () => (S.money || 0) > 1200 && S.debt > 0, () => {
      S.debt = Math.max(0, Math.round(S.debt * 0.5));
      safeEff({ h: 6 });
      return evText(
        "Cầm tờ giấy xác nhận đã tất toán phần lớn khoản nợ cũ, bạn thở phào nhẹ nhõm — tối nay giấc ngủ không còn bị ám ảnh bởi ngày đáo hạn.",
        "Holding the receipt showing most of your old debt settled, you exhaled a weight held for years and finally slept without due-date anxiety.",
        null, null, "big"
      );
    }),
    ev("ext_ev_liv_harvest_slump", [16, 68], 1.7, 16, (c) => (S.job === "farmer" || (!S.urban && (c && c.agr >= 20))), () => {
      safeEff({ money: -Math.round(safeInc(0.14)), h: -3 });
      return evText(
        "Nông sản năm nay được mùa rộ nhưng thương lái ép giá xuống sát sàn; nhiều hộ thà hái bán rẻ ven quốc lộ còn hơn để thối rữa ngoài vườn.",
        "Crops yielded heavily this season, yet middlemen slashed buying prices to the floor, forcing growers to sell baskets cheap along the roadside.",
        null, null, "bad"
      );
    }),
    ev("ext_ev_liv_night_shift_dadmom", [26, 52], 1.7, 16, () => isWorking() && S.fam && Array.isArray(S.fam.kids) && S.fam.kids.length > 0, () => {
      safeEff({ hl: -2, money: Math.round(safeInc(0.08)), so: -1 });
      return evText(
        "Bạn nhận thêm ca đêm cuối tuần suốt cả quý để đủ tiền đóng học phí cho con; sáng về nhà chỉ kịp hôn trán con trước khi kịp chợp mắt vài tiếng.",
        "You picked up weekend night shifts all quarter to cover school fees, arriving home just in time to kiss the kids awake before catching a few hours of sleep.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_liv_blackout_workshop", [20, 65], 1.5, 16, (c) => c && c.ppp < 16000 && isWorking(), () => {
      safeEff({ money: -Math.round(safeInc(0.06)), h: -2 });
      return evText(
        "Lưới điện quá tải cắt luân phiên giữa tuần buộc cả xưởng phải dừng máy giữa chừng hoặc tốn thêm tiền dầu chạy máy phát cầm chừng.",
        "Rolling grid blackouts mid-week stalled workshop tools, forcing costly generator fuel runs just to meet delivery deadlines.",
        null, null, "bad"
      );
    }),
    ev("ext_ev_liv_skill_cert", [20, 48], 1.8, 20, () => isWorking(), () => {
      safeEff({ sm: 4, money: -160, h: 2 });
      return evText(
        "Bạn bỏ tiền túi học lấy chứng chỉ tay nghề mới sau giờ làm; tấm bằng tuy giản dị nhưng giúp hồ sơ xin việc có trọng lượng hơn hẳn.",
        "Out of pocket, you earned an evening technical credential after shifts—giving your resume concrete weight for the next pay review.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_liv_medical_bill", [24, 78], 1.7, 18, (c) => c && (c.oop || 20) >= 28 && (S.money || 0) > 400, () => {
      safeEff({ money: -Math.round(safeInc(0.18)), hl: -2, h: -3 });
      return evText(
        "Đợt ốm bất ngờ buộc phải nhập viện điều trị nội trú; hóa đơn tự chi trả ngoài bảo hiểm ngốn bay một mảng tiền tiết kiệm khó nhọc mới gom được.",
        "A sudden hospital stay brought out-of-pocket medical bills that carved deep into savings you had spent years assembling.",
        "Chi phí y tế tự chi trả cao là một trong những nguyên nhân hàng đầu đẩy hộ gia đình trung bình rơi vào túng quẫn (WHO).",
        "High out-of-pocket medical expenses remain a leading driver of household financial distress globally (WHO).",
        "bad"
      );
    }),
    ev("ext_ev_liv_union_small_win", [21, 60], 1.5, 20, () => isWorking() && S.formal, () => {
      safeEff({ h: 3, so: 3, money: Math.round(safeInc(0.06)) });
      return evText(
        "Tập thể lao động thương lượng thành công chế độ ăn ca tốt hơn và phụ cấp độc hại; tinh thần anh chị em trong tổ phấn chấn hẳn lên.",
        "Co-workers successfully negotiated improved meal stipends and hazard pay, lifting morale across the entire floor.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_liv_street_vendor_rain", [16, 70], 1.5, 16, () => !S.formal && isWorking(), () => {
      safeEff({ h: 1, money: Math.round(safeInc(0.04)) });
      return evText(
        "Ngày buôn bán tự do tuy bấp bênh nhưng không gò bó; gặp khách quen ghé mua hết mẻ hàng sớm là niềm vui nhỏ đủ ấm lòng cả ngày.",
        "Informal trade kept schedules unpredictable, yet a steady crowd clearing out your stock early made the whole day brighter.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_liv_pension_review", [58, 72], 1.8, 25, () => S.retired || S.age >= 60, () => {
      safeEff({ h: 2, so: 1 });
      return evText(
        "Bạn rà soát lại sổ hưu, thẻ bảo hiểm và các khoản dự phòng tuổi xế chiều; tính toán kỹ từng đồng giúp tinh thần chủ động hơn khi sức khỏe không còn như xưa.",
        "You audited your pension slips, insurance coverage, and elder savings—careful planning eased worries about leaning too heavily on family.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_liv_mentor_reunion_job", [32, 62], 1.6, 25, () => !!EXT.getBond("mentor") && isWorking(), () => {
      const b = EXT.getBond("mentor");
      if (b) EXT.adjustBond(b.id, 1, "Người thầy cũ giới thiệu mối việc tốt.", "Former mentor referred a prime opportunity.");
      const bName = (b && b.name) || EXT.t("người thầy cũ", "your former mentor");
      safeEff({ money: Math.round(safeInc(0.16)), so: 3, h: 4 });
      return evText(
        `Người thầy cũ ${bName} bất ngờ gọi điện giới thiệu một hợp đồng uy tín đúng chuyên môn của bạn; chữ tín giữ suốt nhiều năm nay đã trổ quả ngọt.`,
        `Your former mentor ${bName} called unexpectedly to refer a prestigious client contract—repaying years of quiet reliability.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_liv_rival_promotion", [24, 56], 1.5, 20, () => isWorking(), () => {
      if (!EXT.getBond("rival")) {
        EXT.spawnBond && EXT.spawnBond("rival", { trust: -1, vi: "Va chạm gay gắt vì cạnh tranh vị trí và quyền lợi tại chỗ làm.", en: "Clashed sharply over promotion and credit at work." });
      }
      safeEff({ h: -3, sm: 2 });
      return evText(
        "Một đồng nghiệp khéo ăn nói hơn nhận phần công lao từ sáng kiến mà bạn đã cặm cụi thức khuya hoàn thành; cơn ấm ức giúp bạn học cách tự bảo vệ thành quả của mình.",
        "A louder colleague took the spotlight for an improvement you had drafted late at night—stinging enough to teach you how to document credit carefully.",
        null, null, "bad"
      );
    }),
    ev("ext_ev_liv_remit_thank", [22, 65], 1.6, 18, () => S.cur !== S.born, () => {
      safeEff({ h: 4, so: 4 });
      return evText(
        `Gọi điện về ${cName(S.born)}, nghe người nhà khoe mái tôn mới lợp lại hoặc tiền thuốc men tháng này đã dư dả nhờ khoản bạn gửi về khiến nỗi nhớ quê dịu lại.`,
        `Calling home to ${cName(S.born)}, hearing how your last remittance repaired the roof and paid clinic bills turned homesickness into quiet pride.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_liv_microcredit_cycle", [22, 58], 1.5, 18, (c) => c && c.ppp <= 14000, () => {
      safeEff({ so: 3, money: Math.round(safeInc(0.08)) });
      return evText(
        "Nhóm phụ nữ và hàng xóm cùng góp hụi tương trợ không lãi giúp bạn xoay vòng được vốn nhập hàng hoặc đóng tiền giống kịp mùa.",
        "Joining a neighborhood rotating-savings circle gave you zero-interest working capital right when seasonal stock ran tight.",
        "Các tổ nhóm tiết kiệm cộng đồng (ROSCA) đóng vai trò kênh tín dụng vi mô sống còn tại các nước đang phát triển (World Bank).",
        "Informal rotating savings groups serve as a vital micro-credit lifeline across developing communities (World Bank).",
        "ev"
      );
    }),
    ev("ext_ev_liv_commute_upgrade", [21, 55], 1.5, 22, () => isWorking() && S.urban, () => {
      safeEff({ h: 2, hl: 1 });
      return evText(
        "Tuyến xe buýt nhanh hoặc metro mới thông xe ngang qua phường giúp bạn rút ngắn nửa tiếng kẹt xe mỗi sáng, thêm thời gian ăn bữa sáng đàng hoàng.",
        "A new rapid transit line cut thirty minutes off your morning commute, returning time for a unhurried breakfast.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_liv_client_scam", [20, 62], 1.5, 20, () => isWorking() && (S.money || 0) > 600, () => {
      safeEff({ money: -Math.round(safeInc(0.10)), h: -3, sm: 2 });
      return evText(
        "Một vị khách khất lần mãi rồi tắt máy bùng luôn khoản công cuối đợt; mất tiền xót ruột nhưng cho bạn bài học xương máu về hợp đồng và tiền cọc.",
        "A smooth-talking client kept delaying final payment before vanishing; the unpaid invoice stung, teaching you never to skip written deposits.",
        null, null, "bad"
      );
    }),
    ev("ext_ev_liv_tool_upgrade", [22, 58], 1.4, 20, () => isWorking() && (S.money || 0) > 800, () => {
      safeEff({ money: -Math.round(safeInc(0.09)), sm: 3, h: 2 });
      return evText(
        "Bạn quyết định đầu tư bộ dụng cụ và thiết bị mới thay thế đồ cũ hay hỏng vặt; năng suất công việc tăng hẳn lên và tay nghề thêm mượt mà.",
        "Investing in reliable new tools replaced constant breakdowns, noticeably lifting daily output and craft precision.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_liv_career_pride", [38, 66], 1.5, 24, () => isWorking(), () => {
      safeEff({ h: 5, so: 3 });
      return evText(
        "Khách hàng cũ tìm tận nơi bắt tay cảm ơn vì công việc bạn làm chỉn chu cách đây nhiều năm vẫn bền đẹp; giây phút ấy khiến mọi nhọc nhằn như tan biến.",
        "A long-ago client returned to thank you personally because work you finished years earlier still held strong—validating every careful hour.",
        null, null, "warm"
      );
    })
  ];

  // === GROUP 3 (25 EVENTS): CHILDHOOD, FAMILY, BONDS & ELDER YEARS ===
  const FAMILY_BOND_EVENTS = [
    ev("ext_ev_fam_kite_field", [5, 13], 2.0, 12, () => true, () => {
      const b = EXT.spawnBond && EXT.spawnBond("childhood_friend", { trust: 2, vi: "Cùng nhau thả diều ngoài bãi cỏ thuở nhỏ.", en: "Flew handmade kites together on open fields as kids." });
      safeEff({ h: 5, hl: 2, so: 4 });
      return evText(
        `Chiều gió lộng, bạn và cậu bạn cùng xóm ${b ? b.name : ""} chạy chân trần thả chiếc diều tự dán dọc triền đê cho đến khi mặt trời lặn đỏ rực.`,
        `On a breezy afternoon, you and neighborhood pal ${b ? b.name : ""} ran barefoot flying a homemade kite along the embankment until sunset.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_share_bread", [8, 16], 1.8, 14, () => S.school, () => {
      const b = EXT.spawnBond && EXT.spawnBond("childhood_friend", { trust: 2, vi: "Nhường nửa phần ăn trưa cho bạn cùng lớp lúc túng thiếu.", en: "Shared your school lunch when your classmate went hungry." });
      safeEff({ h: 3, so: 4 });
      return evText(
        `Thấy bạn cùng lớp ${b ? "(" + b.name + ") " : ""}lúc ra chơi lặng lẽ uống nước cầm hơi vì nhà hết gạo, bạn lặng lẽ bẻ đôi phần ăn sáng đặt vào ngăn bàn bạn.`,
        `Noticing classmate ${b ? b.name + " " : ""}quietly skipping lunch out of empty pockets, you broke your bread in half and slipped it into their desk.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_tuition_night", [13, 21], 1.8, 14, () => S.school && S.fam && S.fam.mom && S.fam.mom.alive, () => {
      safeEff({ so: 3, sm: 2 });
      return evText(
        "Đêm khuya đi ngang cửa phòng thấy cha mẹ lúi húi đếm lại từng tờ tiền lẻ lo khoản đóng học kỳ mới, bạn lặng lẽ quay về bàn đèn học khuya thêm chút nữa.",
        "Walking past the kitchen late at night, you saw your parents quietly counting crumpled bills for school fees—and sat back down at your desk to study harder.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_fam_grandpa_story", [6, 17], 1.6, 16, () => true, () => {
      safeEff({ h: 3, sm: 2, so: 2 });
      return evText(
        "Ngồi trên chõng tre nghe ông bà kể lại những mùa mất mùa và chuyến tản cư thời trẻ, lịch sử gia đình bỗng hiện lên sống động hơn mọi trang sách.",
        "Sitting beside an elder listening to stories of wartime journeys and lean harvests brought family history alive far beyond any textbook.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_sick_corridor", [18, 68], 1.8, 16, () => S.fam && ((S.fam.mom && S.fam.mom.alive) || (S.fam.dad && S.fam.dad.alive)), () => {
      safeEff({ hl: -2, h: -4, so: 4 });
      return evText(
        "Đêm thức trắng ngoài hành lang bệnh viện trực nước biển cho đấng sinh thành nằm điều trị, bạn mới thấy rõ thời gian ở bên gia đình ngắn ngủi nhường nào.",
        "Keeping watch overnight in a chilly hospital corridor beside an ill parent made every quiet ordinary dinner feel suddenly precious.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_fam_empty_chair", [28, 82], 1.5, 22, () => S.fam && ((S.fam.mom && !S.fam.mom.alive) || (S.fam.dad && !S.fam.dad.alive)), () => {
      safeEff({ h: -3, so: 2 });
      return evText(
        "Bữa cơm ngày giỗ quen thuộc bỗng lặng đi vài giây khi bạn vô thức so thêm một đôi đũa cho người đã đi xa về cõi vĩnh hằng.",
        "Setting the family table for a holiday, your hand instinctively reached for one extra bowl before remembering the chair would remain empty.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_bond_friend_call_15y", [28, 75], 1.9, 24, () => {
      const b = EXT.getBond("childhood_friend");
      return b && (S.age - b.metAge) >= 12;
    }, () => {
      const b = EXT.getBond("childhood_friend");
      if (b) EXT.adjustBond(b.id, 1, "Liên lạc lại thân thiết sau hơn một thập kỷ xa cách.", "Reconnected warmly after over a decade apart.");
      const bName = (b && b.name) || EXT.t("người bạn cũ", "an old friend");
      safeEff({ h: 6, so: 5 });
      return evText(
        `Sau hơn chục năm bặt tin vì mưu sinh tứ phương, ${bName} bất ngờ nhắn tin hỏi thăm; hai đứa hàn huyên suốt hai tiếng đồng hồ như vừa rời cổng trường hôm qua.`,
        `After more than a decade apart chasing livelihoods, ${bName} tracked down your number and talked for two hours as if no years had passed.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_sibling_split_bill", [25, 65], 1.5, 18, () => S.fam && ((S.fam.older || 0) + (S.fam.younger || 0)) > 0, () => {
      safeEff({ so: 2, money: -Math.round(safeInc(0.05)) });
      return evText(
        "Anh chị em trong nhà họp mặt chia nhau phần đóng góp sửa lại mái nhà cũ ở quê; tuy mỗi người một hoàn cảnh nhưng vẫn cố đồng lòng gìn giữ tổ ấm.",
        "Siblings pooled what each could afford to fix the aging roof back home—setting aside differences to preserve the family hearth.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_fam_kids_leave_nest", [45, 70], 1.9, 25, () => S.fam && Array.isArray(S.fam.kids) && S.fam.kids.some((k) => k.alive && (k.a || k.age || 0) >= 18), () => {
      safeEff({ h: 2, so: -2 });
      return evText(
        "Xách hành lý tiễn đứa con trưởng lên tàu đi học/làm ăn xa, căn nhà tối nay bỗng rộng thênh thang và yên ắng đến lạ.",
        "Seeing your eldest off at the station with packed suitcases left the house feeling oddly wide and quiet that evening.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_fam_teach_heritage_dish", [48, 88], 1.7, 18, () => S.fam && Array.isArray(S.fam.kids) && S.fam.kids.length > 0, () => {
      safeEff({ h: 5, so: 4 });
      return evText(
        `Chủ nhật rảnh rỗi, bạn kiên nhẫn chỉ cho thế hệ trẻ cách nêm nếm món ${dishOf(S.born)} sao cho giữ trọn hương vị truyền thống gia đình.`,
        `Over a slow Sunday afternoon, you taught the younger generation how to season ${dishOf(S.born)} just the way your elders once made it.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_wedding_toast", [22, 60], 1.5, 18, () => S.fam && S.fam.married && S.fam.partner && S.fam.partner.alive, () => {
      safeEff({ h: 4, so: 3 });
      return evText(
        "Một buổi tối bình dị kỷ niệm ngày chung đôi bằng mâm cơm tự nấu; nhìn hai mái đầu đồng cam cộng khổ qua bao bận túng thiếu, lòng chợt nhẹ tênh.",
        "Marking another quiet anniversary over a simple home-cooked meal, you looked at your partner and felt deep gratitude for every storm weathered side by side.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_neighborhood_watch", [26, 75], 1.5, 18, () => true, () => {
      safeEff({ so: 4, h: 2 });
      return evText(
        "Hôm nhà có việc gấp phải đi xa cả tuần, bác hàng xóm tốt bụng chủ động trông giùm sân nhà, tưới chậu cây và nhận giúp bưu phẩm.",
        "While you rushed out of town for a family emergency, a kind neighbor watered your porch plants and kept watch over the gate.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_old_photo_album", [55, 95], 1.6, 16, () => true, () => {
      safeEff({ h: 4 });
      return evText(
        "Chiều mưa rả rích, bạn mở lại cuốn album ảnh cũ đã ố vàng góc giấy; những gương mặt trẻ trung thuở hai mươi hiện ra như một thước phim quay chậm.",
        "On a drizzly afternoon, you opened a fading photo album—twenty-something faces staring back like frames from an old film reel.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_first_bicycle", [6, 13], 1.8, 16, () => true, () => {
      safeEff({ hl: 2, h: 5 });
      return evText(
        "Ngày đầu bỏ hai bánh phụ giữ thăng bằng được trên chiếc xe đạp nhỏ, vết trầy đầu gối chẳng thấm vào đâu so với cảm giác tự do lướt gió đầu ngõ.",
        "The day you balanced on two wheels down the lane without training wheels, skinned knees mattered nothing beside pure windborne freedom.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_youth_book_club", [13, 24], 1.5, 16, () => S.school || (S.st && S.st.sm >= 55), () => {
      safeEff({ sm: 3, so: 3, h: 2 });
      return evText(
        "Bạn cùng mấy người bạn chung đam mê chuyền tay nhau đọc nát mấy cuốn tiểu thuyết mượn từ thư viện cũ, say sưa tranh luận suốt giờ ra chơi.",
        "Passing dog-eared library novels between friends sparked breathless debates through every school break.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_fam_care_exhaustion", [34, 62], 1.6, 18, () => flagsSafe().arcs && flagsSafe().arcs.care, () => {
      safeEff({ hl: -2, h: -3, so: 2 });
      return evText(
        "Vừa lo thuốc thang bữa ăn cho người lớn tuổi ốm yếu vừa giải quyết việc cơ quan và chuyện học hành của con khiến vai bạn trĩu nặng mỗi tối.",
        "Juggling elder prescriptions, office deadlines, and children's homework left your shoulders aching by bedtime every single night.",
        null, null, "bad"
      );
    }),
    ev("ext_ev_fam_stranger_return_wallet", [18, 80], 1.4, 20, () => true, () => {
      safeEff({ h: 5, so: 3 });
      return evText(
        "Làm rơi chiếc ví giấy tờ tùy thân giữa bến xe đông đúc, tưởng chừng mất trắng thì tối hôm đó có người chạy xe tận nơi gõ cửa trả lại nguyên vẹn.",
        "After dropping your ID wallet at a crowded terminal, a stranger rode all the way to your doorstep that night to return every single paper intact.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_elder_park_chess", [62, 95], 1.7, 14, () => true, () => {
      safeEff({ so: 4, h: 4, hl: 1 });
      return evText(
        "Sáng nào ra góc công viên cũng gặp hội bạn già đánh ván cờ, tập vài động tác dưỡng sinh rồi kể chuyện con cháu cho vơi nỗi cô quạnh.",
        "Most mornings at the park bench brought gentle stretching, a spirited board game, and easy camaraderie among fellow retirees.",
        "Hoạt động giao lưu xã hội thường xuyên ở tuổi cao niên giúp giảm đáng kể nguy cơ sa sút trí tuệ và trầm cảm (WHO).",
        "Regular community social engagement in later life markedly lowers isolation and cognitive decline (WHO).",
        "warm"
      );
    }),
    ev("ext_ev_fam_foster_news", [38, 80], 1.6, 20, () => !!EXT.getBond("foster_child"), () => {
      const b = EXT.getBond("foster_child");
      if (b) EXT.adjustBond(b.id, 1, "Người con nuôi trưởng thành vững vàng báo tin vui về nhà.", "Adopted youth shared proud adult milestones.");
      const bName = (b && b.name) || EXT.t("Người con nuôi", "Your foster child");
      safeEff({ h: 6, so: 4 });
      return evText(
        `${bName} — đứa trẻ cơ nhỡ bạn từng cưu mang năm nào — nay tự lập khôn lớn, gửi thư và món quà đầu tay về biếu bạn đầy hiếu thảo.`,
        `${bName}, the orphaned child you once sheltered, sent home proud news of standing on their own feet—along with a thoughtful first gift.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_letter_apology", [40, 82], 1.4, 24, () => !!EXT.getBond("rival"), () => {
      const b = EXT.getBond("rival");
      const bName = (b && b.name) || EXT.t("người quen cũ", "an old rival");
      safeEff({ h: 3 });
      return evText(
        `Tình cờ nghe tin ${bName} — người từng bất hòa gay gắt với bạn năm xưa — vừa trải qua biến cố sức khỏe, lòng bạn chợt dịu xuống sau bao năm nặng nề.`,
        `Hearing secondhand that your longtime rival ${bName} had faced a serious health scare softened old resentment into quiet reflection.`,
        null, null, "ev"
      );
    }),
    ev("ext_ev_fam_clinic_volunteer", [22, 74], 1.4, 20, () => (S.st && S.st.so >= 55), () => {
      safeEff({ so: 4, h: 4 });
      return evText(
        "Cuối tuần bạn tham gia phụ đoàn y tế thiện nguyện phát thuốc và dọn vệ sinh khu phố; nụ cười của những cụ già neo đơn làm lòng nhẹ bẫng.",
        "You spent a weekend volunteering with a neighborhood mobile clinic; grateful smiles from elderly residents lingered for days.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_midnight_bus_stop", [17, 45], 1.3, 18, () => S.urban, () => {
      safeEff({ sm: 1, h: 1 });
      return evText(
        "Lỡ chuyến xe cuối đành ngồi đợi dưới mái trạm đèn vàng vọt giữa đêm khuya vắng vẻ; khoảnh khắc tĩnh lặng hiếm hoi khiến bạn tự hỏi mình thật sự muốn gì trong 5 năm tới.",
        "Missing the last night bus left you waiting under a lonely yellow shelter light—a rare quiet pause to wonder what you truly wanted five years ahead.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_fam_music_lesson", [8, 22], 1.4, 16, () => (S.money || 0) >= 300 || S.q >= 3, () => {
      safeEff({ h: 4, sm: 2 });
      return evText(
        "Lần đầu tự đánh trọn một giai điệu mộc mạc trên cây đàn cũ mượn được khiến buổi chiều sau giờ học bỗng bay bổng khác thường.",
        "Plucking a full folk melody for the first time on a borrowed instrument made the long afternoon after school glow.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_hospital_bill_help", [25, 75], 1.5, 22, () => {
      const b = EXT.getBond("benefactor") || EXT.getBond("childhood_friend");
      return b && b.trust >= 2 && (S.money || 0) < 900;
    }, () => {
      const b = EXT.getBond("benefactor") || EXT.getBond("childhood_friend");
      const bName = (b && b.name) || EXT.t("một người bạn tốt", "a true friend");
      const gift = Math.round(safeInc(0.14));
      safeEff({ money: gift, h: 5, so: 4 });
      return evText(
        `Giữa lúc túi tiền cạn kiệt nhất, ${bName} âm thầm dúi vào tay bạn một phong bì tiền mặt kèm lời dặn ngắn gọn: “Cầm lấy mà xoay xở, lúc nào thong thả tính sau.”`,
        `Right when your pockets hit bottom, ${bName} pressed an envelope quietly into your hand: 'Cover today's bills first—we'll sort it out whenever things ease.'`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_fam_golden_sunset", [72, 102], 1.7, 16, () => true, () => {
      safeEff({ h: 5 });
      return evText(
        "Ngồi sưởi nắng chiều trên chiếc ghế mây ngoài hiên nhà nghe tiếng chim gù trên ngọn cây, mọi bon chen tuổi trẻ giờ lắng lại thành bình yên.",
        "Basking in amber afternoon sun on a wicker porch chair, every fierce scramble of youth settled into gentle quietude.",
        null, null, "warm"
      );
    })
  ];

  // === GROUP 4 (25 EVENTS): DISASTERS, CLIMATE & 210 WORLD CULTURES ===
  const WORLD_CLIMATE_EVENTS = [
    ev("ext_ev_wld_dzud_winter", [12, 72], 2.0, 16, (c) => STEPPE_SET.has(c && c.id), () => {
      safeEff({ hl: -2, money: -Math.round(safeInc(0.08)), h: -2 });
      return evText(
        "Đợt khắc nghiệt 'dzud' quét qua thảo nguyên với bão tuyết âm ba mươi độ đóng băng đồng cỏ; cả gia đình quây quanh bếp than trong lều tròn sưởi ấm cho bầy gia súc.",
        "A brutal steppe 'dzud' freeze locked pastures beneath deep ice; your family tended stove embers inside the felt yurt trying to pull livestock through winter.",
        "Hiện tượng thời tiết cực đoan 'dzud' kết hợp hạn hè và băng tuyết mùa đông đe dọa trực tiếp sinh kế du mục Trung Á (FAO).",
        "Severe 'dzud' winter freezes following summer droughts periodically devastate Central Asian herding livelihoods (FAO).",
        "bad"
      );
    }),
    ev("ext_ev_wld_mining_shift", [18, 56], 1.7, 18, (c) => MINE_SET.has(c && c.id) && isWorking(), () => {
      safeEff({ money: Math.round(safeInc(0.14)), hl: -2 });
      return evText(
        "Khu thị trấn mỏ vùng cao rền tiếng xe tải hạng nặng suốt ngày đêm; công việc nặng nhọc nhưng trả lương khá hơn hẳn mặt bằng chung trong tỉnh.",
        "Heavy ore haulers rumbled around the clock across the mining town; harsh work paid noticeably better than most surrounding trades.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_wld_polar_dark", [10, 78], 1.9, 16, (c) => ARCTIC_SET.has(c && c.id), () => {
      safeEff({ h: 2, so: 3, hl: 1 });
      return evText(
        "Giữa mùa đông Bắc Cực chỉ có hai tiếng chạng vạng mờ sáng mỗi ngày, người dân thắp nến ấm áp khắp cửa sổ và quây quần ở bể bơi suối nước nóng địa nhiệt.",
        "During high-latitude winter weeks with barely two hours of twilight, candlelit windows and steaming geothermal pools anchored neighborhood spirits.",
        "Các quốc gia Bắc Âu và Greenland tận dụng năng lượng địa nhiệt và không gian cộng đồng 'koselig/hygge' để vượt mùa đông cực đêm.",
        "Nordic and Arctic communities pair geothermal warmth with candlelit social rituals to thrive through polar nights."
      );
    }),
    ev("ext_ev_wld_micro_border", [16, 75], 1.9, 16, (c) => MICRO_SET.has(c && c.id), () => {
      safeEff({ so: 2, h: 2 });
      return evText(
        `Ở tiểu quốc ${cName(getC().id)}, chỉ cần đi bộ mười lăm phút hay bắt chuyến tàu ngắn là đã bước qua biên giới nước láng giềng đi chợ chiều rồi quay về trước bữa tối.`,
        `In tiny ${cName(getC().id)}, a fifteen-minute stroll or regional train easily crossed an international border for groceries and returned before supper.`,
        "Tại châu Âu và Đông Nam Á, lao động và sinh hoạt xuyên biên giới hằng ngày định hình bản sắc độc đáo của các tiểu quốc.",
        "Cross-border daily errands and commuting define everyday civic life across sovereign microstates."
      );
    }),
    ev("ext_ev_wld_atoll_supply_boat", [8, 72], 2.0, 16, (c) => ATOLL_SET.has(c && c.id), () => {
      safeEff({ so: 4, h: 3 });
      return evText(
        "Còi tàu tiếp tế vang lên ngoài phá san hô; cả làng ùa ra cầu cảng nhỏ hớn hở đón chuyến hàng bột mì, thư từ và thiết bị pin mặt trời mới cập đảo.",
        "A supply ship's horn echoed across the lagoon; villagers crowded the small jetty to greet sacks of flour, mailbags, and fresh solar hardware.",
        "Hậu cần hàng hải quyết định an ninh lương thực và giá cả hàng hóa tại hàng chục quốc đảo san hô xa đất liền (UN-OHRLLS).",
        "Maritime shipping schedules directly govern food security and staple prices across remote atoll nations (UN-OHRLLS)."
      );
    }),
    ev("ext_ev_wld_eastasia_midnight", [20, 48], 1.8, 16, (c) => EA_METRO.has(c && c.id) && S.urban && isWorking(), () => {
      safeEff({ hl: -2, h: -3, money: Math.round(safeInc(0.11)) });
      return evText(
        "Chuyến tàu điện cuối đêm trong siêu đô thị Đông Á kín người mặc vest mệt nhoài gà gật; nhịp cạnh tranh khốc liệt bào mòn sức khỏe nhưng lương cuối tháng vẫn níu chân.",
        "The midnight metro car in the East Asian metropolis hummed quietly with drowsy commuters; relentless hours frayed nerves yet paid steady salaries.",
        "Số giờ làm việc kéo dài tại các siêu đô thị Đông Á từng là trọng tâm cải cách luật lao động và văn hóa công sở (OECD).",
        "Long corporate overtime cultures in East Asian hubs sparked major labor-hour reforms over recent decades (OECD).",
        "bad"
      );
    }),
    ev("ext_ev_wld_west_rent_crush", [20, 42], 1.8, 16, (c) => c && c.ppp >= 42000 && S.urban && !S.house, (c) => {
      safeEff({ money: -Math.round(safeInc(0.15)), h: -3 });
      return evText(
        `Chủ nhà ở đô thị ${cName(c.id)} lại gửi thư tăng giá thuê căn hộ nhỏ thêm một nấc; hơn bốn mươi phần trăm thu nhập tháng bay biến trước khi kịp để dành.`,
        `Your landlord in ${cName(c.id)} raised rent on the studio again; over forty percent of monthly take-home pay vanished before savings even started.`,
        "Chi phí nhà ở vượt quá 30–40% thu nhập đang đẩy tỷ lệ sở hữu nhà của người trẻ ở các nền kinh tế phát triển xuống mức thấp kỷ lục (OECD).",
        "Housing costs exceeding 40% of income are squeezing young renters across high-income cities (OECD).",
        "bad"
      );
    }),
    ev("ext_ev_wld_quake_night", [8, 82], 1.8, 22, (c) => c && String(c.haz || "").includes("E"), () => {
      safeEff({ hl: -1, h: -3, so: 4 });
      EXT.addScar && EXT.addScar("quake_survivor", "Thoát nạn trong trận động đất đêm", "Survived a nighttime earthquake");
      return evText(
        "Tiếng gầm trầm dưới lòng đất đánh thức cả khu phố lúc ba giờ sáng: khung cửa rung bần bật, mọi người ôm áo khoác chạy ùa ra sân bóng trống đợi dư chấn qua đi.",
        "A deep subterranean rumble woke the district at 3 a.m.; doorframes rattled violently as neighbors spilled out into the open square awaiting aftershocks.",
        "Quy chuẩn xây dựng kháng chấn và diễn tập cộng đồng quyết định phần lớn tỷ lệ sống sót khi động đất mạnh xảy ra (UNDRR).",
        "Seismic building codes and neighborhood preparedness drills decisively cut casualties during major quakes (UNDRR).",
        "bad"
      );
    }),
    ev("ext_ev_wld_drought_cracked", [12, 76], 1.8, 18, (c) => c && (String(c.haz || "").includes("D") || c.p === "mena" || c.p === "ssa"), () => {
      safeEff({ hl: -2, money: -Math.round(safeInc(0.08)), h: -2 });
      return evText(
        "Mùa khô kéo dài khiến lòng giếng cạn trơ đáy nứt nẻ; cả xóm phải xếp can nhựa đợi xe bồn cấp nước ngọt hai ngày một chuyến.",
        "An extended dry spell cracked well beds dry, forcing households to line up plastic jerrycans every other day for municipal water tankers.",
        "Căng thẳng nguồn nước ngọt ảnh hưởng trực tiếp tới hàng tỷ người ở các vùng bán khô hạn và Sahel (UN-Water).",
        "Seasonal freshwater stress threatens harvests and household health across arid and semi-arid basins (UN-Water).",
        "bad"
      );
    }),
    ev("ext_ev_wld_urban_heatwave", [10, 88], 1.9, 15, (c, y) => y >= 2028 && c && c.urb >= 40, () => {
      safeEff({ hl: -2, h: -2 });
      return evText(
        "Sóng nhiệt đô thị vượt 43°C suốt một tuần liền khiến nhựa đường mềm ra và các trung tâm cộng đồng phải mở cửa máy lạnh 24/24 đón người cao tuổi tránh nóng.",
        "A week-long 43°C urban heat dome softened asphalt streets and prompted public cooling halls to stay open overnight for elderly neighbors.",
        "Hiện tượng đảo nhiệt đô thị làm nhiệt độ ban đêm tại thành phố lớn cao hơn vùng nông thôn lân cận từ 3–5°C (WMO).",
        "Urban heat islands amplify overnight heat stress across dense concrete districts compared to rural surroundings (WMO).",
        "bad"
      );
    }),
    ev("ext_ev_wld_diaspora_fest", [16, 85], 1.7, 16, () => S.cur !== S.born, () => {
      safeEff({ h: 6, so: 5 });
      return evText(
        `Giữa lòng ${cName(S.cur)}, cộng đồng người đồng hương tổ chức dịp ${festOf(S.born)}; mùi thơm món ${dishOf(S.born)} và giọng nói quê hương khiến mắt cay xè xúc động.`,
        `Far from home in ${cName(S.cur)}, the diaspora hall hosted ${festOf(S.born)}; tasting ${dishOf(S.born)} and hearing homeland accents brought sudden tears.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_wld_solar_village", [12, 78], 1.7, 20, (c, y) => y >= 2018 && c && c.ppp <= 12000 && !S.urban, () => {
      safeEff({ sm: 2, h: 4 });
      return evText(
        "Dàn pin mặt trời cộng đồng dựng bên mái nhà văn hóa lần đầu thắp sáng con đường đất buổi tối và giúp tủ lạnh trạm y tế xã trữ vắc-xin an toàn.",
        "A new community solar microgrid lit village paths after dusk and powered vaccine refrigeration at the rural clinic for the first time.",
        "Điện mặt trời phân tán đang là con đường nhanh nhất đưa điện sạch đến các vùng sâu vùng xa không nối lưới (IRENA).",
        "Decentralized solar microgrids provide the fastest pathway to clean electricity in off-grid rural settlements (IRENA).",
        "big"
      );
    }),
    ev("ext_ev_wld_med_diaspora_cafe", [20, 72], 1.4, 20, (c) => c && (c.p === "mena" || c.p === "eca"), () => {
      safeEff({ h: 2, so: 3 });
      return evText(
        "Quán trà buổi chiều dưới tán ô-liu hoặc cây bồ đề rộn ràng tiếng quân cờ thục và những cuộc trò chuyện kéo dài bất tận giữa các thế hệ trong khu phố.",
        "Late-afternoon teahouses beneath shade trees clattered with backgammon tiles and unhurried conversation spanning three generations.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_wld_latam_carnival", [10, 70], 1.5, 18, (c) => c && c.p === "lac", () => {
      safeEff({ h: 5, so: 4 });
      return evText(
        "Cả khu phố chung tay may trang phục, tập trống rước diễu hành suốt cả tháng trước mùa hội; sắc màu rực rỡ xua tan những ngày mưu sinh mệt nhọc.",
        "Neighborhood workshops spent weeks sewing bright costumes and tuning samba/brass drums, sweeping everyday exhaustion into street celebration.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_wld_monsoon_cricket_match", [10, 45], 1.5, 16, (c) => c && (c.p === "sa" || c.id === "GBR" || c.id === "AUS" || c.id === "ZAF"), () => {
      safeEff({ h: 4, so: 4, hl: 1 });
      return evText(
        "Bãi đất trống góc phố biến thành sân bóng đá/cricket dã chiến suốt chiều cuối tuần; mấy chiếc dép xếp làm cột gôn mà không khí sôi động chẳng kém sân vận động.",
        "A dusty vacant lot transformed into an intense neighborhood pitch every weekend, using stacked bricks as wickets amid roaring cheers.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_wld_flood_sandbag", [16, 70], 1.6, 18, (c) => c && String(c.haz || "").includes("F"), () => {
      safeEff({ so: 5, h: 1, hl: -1 });
      return evText(
        "Nước sông dâng sát mép đê lúc nửa đêm; cả trăm người dân đứng thành hàng dài chuyền tay từng bao cát suốt bốn tiếng đồng hồ giữ vững con đê trước khi nước rút.",
        "River water lapped the dike crest at midnight; residents stood shoulder-to-shoulder passing sandbags for four hours until the surge finally crested.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_wld_night_train_story", [18, 68], 1.4, 20, (c) => c && c.ppp >= 5000, () => {
      safeEff({ h: 3, so: 2 });
      return evText(
        "Trên chuyến tàu đêm đường dài xuyên qua những thị trấn lấp lánh ánh đèn, một hành khách lạ chia sẻ bình trà nóng và câu chuyện cuộc đời đáng nhớ.",
        "Aboard a swaying overnight train past flickering provincial towns, a stranger across the seat shared hot tea and an unforgettable life story.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_wld_mobile_money", [18, 65], 1.6, 20, (c, y) => y >= 2015 && c && (c.p === "ssa" || c.p === "sa"), () => {
      safeEff({ money: Math.round(safeInc(0.06)), sm: 1 });
      return evText(
        "Chỉ với chiếc điện thoại phổ thông và ví di động qua tin nhắn, bạn gửi gọn tiền hàng và viện phí về cho người thân tận vùng sâu chỉ trong vài giây.",
        "Using simple SMS mobile-money transfers at a corner kiosk, you sent school fees and emergency cash straight to rural kin in seconds.",
        "Thanh toán di động (Mobile Money) đã giúp hàng trăm triệu người chưa có tài khoản ngân hàng tiếp cận tài chính chính thức (GSMA).",
        "Mobile money platforms unlocked instant remittances and savings for hundreds of millions of unbanked adults (GSMA).",
        "ev"
      );
    }),
    ev("ext_ev_wld_coral_reef_nursery", [18, 68], 1.6, 22, (c, y) => y >= 2024 && ATOLL_SET.has(c && c.id), () => {
      safeEff({ h: 3, so: 3, hl: 1 });
      return evText(
        "Ngư dân trong vùng hợp tác với đoàn khoa học biển lặn xuống cấy những khung san hô chịu nhiệt mới quanh rạn đầm phá để giữ nguồn cá mai sau.",
        "Local divers teamed up with marine biologists to anchor heat-resilient coral frames along the lagoon reef, safeguarding future fish stocks.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_wld_heritage_festival_flag", [12, 85], 1.5, 16, () => !!getC(), (c) => {
      safeEff({ h: 4, so: 3 });
      return evText(
        `Không khí mùa ${festOf(c.id)} lan tràn khắp các con phố tại ${cName(c.id)}, đưa mọi người tạm gác âu lo thường nhật để hòa chung niềm tự hào bản sắc.`,
        `Preparations for ${festOf(c.id)} filled every street of ${cName(c.id)}, pausing everyday worries in a wave of shared cultural pride.`,
        null, null, "warm"
      );
    }),
    ev("ext_ev_wld_urban_pocket_farm", [22, 78], 1.4, 18, () => S.urban, () => {
      safeEff({ h: 3, hl: 1, so: 2 });
      return evText(
        "Cùng mấy hộ cùng khu chung cư lập vườn rau xanh trên sân thượng bỏ không, chiều nào lên tưới cây cũng trao đổi nhau vài quả cà chua, mớ rau sạch.",
        "Residents turned an unused apartment rooftop into wooden planter beds, swapping fresh tomatoes and greens each evening at watering hour.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_wld_power_clean_air", [16, 85], 1.5, 22, (c, y) => y >= 2032 && c && (c.ppp >= 15000 || (c._extDeltaPppPct || 0) >= 15), () => {
      safeEff({ hl: 2, h: 2 });
      return evText(
        "Sau khi nhà máy nhiệt điện cũ đóng cửa nhường chỗ cho trạm điện gió và pin lưu trữ, chỉ số bụi mịn ngoài trời giảm hẳn — bầu trời xanh trong thấy tận đường chân trời.",
        "With the last coal boiler retired in favor of grid-scale batteries and wind turbines, haze lifted across the valley into crisp blue horizons.",
        null, null, "big"
      );
    }),
    ev("ext_ev_wld_ai_translation_bridge", [18, 75], 1.6, 20, (c, y) => y >= 2029 && (c && c.net >= 65), () => {
      safeEff({ sm: 2, so: 3 });
      return evText(
        "Tai nghe dịch thuật thời gian thực giúp bạn dễ dàng trò chuyện, trao đổi công việc trôi chảy với một người thợ lành nghề đến từ tận bên kia bán cầu.",
        "Real-time voice translation earpieces let you swap technical tips and jokes smoothly with a visiting craftsperson from across the globe.",
        null, null, "ev"
      );
    }),
    ev("ext_ev_wld_telehealth_rural", [18, 90], 1.6, 18, (c, y) => y >= 2026 && !S.urban && (c && c.net >= 45), () => {
      safeEff({ hl: 3, h: 2 });
      return evText(
        "Thay vì phải đi đò rồi đón xe đò sáu tiếng lên tuyến trên, bệnh xá xã nay kết nối khám bệnh trực tiếp từ xa với bác sĩ chuyên khoa đầu ngành.",
        "Instead of a six-hour bus ride to the capital hospital, the village clinic connected you by high-definition telehealth directly to a senior specialist.",
        null, null, "warm"
      );
    }),
    ev("ext_ev_wld_century_dawn", [40, 99], 1.5, 35, (c, y) => y >= 2045 && (S.age >= 50), () => {
      safeEff({ h: 4 });
      return evText(
        `Đứng nhìn thành phố đổi thay gần như hoàn toàn so với ký ức tuổi thơ nửa thế kỷ trước ở ${cName(S.born)}, bạn mỉm cười trước sức sống bền bỉ của con người.`,
        `Watching streets shift almost beyond recognition compared to childhood memories in ${cName(S.born)}, you marveled at how much a single lifetime witnesses.`,
        null, null, "hist"
      );
    })
  ];

  function flagsSafe() {
    if (typeof S === "undefined" || !S) return {};
    S.flags = S.flags || {};
    S.flags.ext = S.flags.ext || {};
    return S.flags.ext;
  }

  EXT.FEED_EVENTS = [
    ...VN_SEA_EVENTS,
    ...LIVELIHOOD_MACRO_EVENTS,
    ...FAMILY_BOND_EVENTS,
    ...WORLD_CLIMATE_EVENTS
  ];

  // Utility for dense pacing mode to queue 1 extra eligible expanded feed event if available
  EXT.pickExtraDenseFeedEvent = function () {
    if (!okFeed() || !EXT.FEED_EVENTS || !EXT.FEED_EVENTS.length) return null;
    const yr = getYr();
    const eligible = [];
    for (const fe of EXT.FEED_EVENTS) {
      if (S.age >= fe.a[0] && S.age <= fe.a[1]) {
        const lastAge = S.flags && S.flags["ev_" + fe.id];
        if (lastAge != null && (S.age - lastAge) < (fe.gap || 12)) continue;
        if (fe.c && fe.c()) eligible.push(fe);
      }
    }
    if (!eligible.length) return null;
    const pickIdx = Math.floor((typeof rnd === "function" ? rnd() : Math.random()) * eligible.length);
    return eligible[pickIdx] ? eligible[pickIdx].id : null;
  };
})();
