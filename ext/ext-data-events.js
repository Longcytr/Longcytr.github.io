/* 1in8b Expanded Edition — New Careers, Multi-Year Story Arcs, 2027-2100 Future Events, and Regional Decisions */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  // 5 New Specialized Careers (verified absent from vanilla 83 JOBS keys)
  EXT.NEW_JOBS = {
    ext_paramedic: {
      def: { n: () => EXT.t("nhân viên cấp cứu tiền viện", "paramedic"), s: "srv", e: 2, lo: .44, hi: .76, u: 0 },
      label: () => EXT.t("Cấp cứu tiền viện (Paramedic)", "Paramedic")
    },
    ext_archaeologist: {
      def: { n: () => EXT.t("nhà khảo cổ và bảo tồn di sản", "archaeologist & heritage conservator"), s: "srv", e: 3, lo: .40, hi: .78, u: 0 },
      label: () => EXT.t("Khảo cổ & Bảo tồn di sản", "Archaeologist")
    },
    ext_oceanographer: {
      def: { n: () => EXT.t("nhà hải dương học và khí hậu", "oceanographer & climate scientist"), s: "srv", e: 3, lo: .48, hi: .84, u: 0 },
      label: () => EXT.t("Hải dương & Băng hà học", "Oceanographer")
    },
    ext_solar_tech: {
      def: { n: () => EXT.t("kỹ thuật viên điện mặt trời và lưới sạch", "solar & clean-grid technician"), s: "ind", e: 1, lo: .42, hi: .78, u: 0 },
      label: () => EXT.t("Kỹ thuật viên Năng lượng Sạch", "Solar Grid Technician")
    },
    ext_gig_courier: {
      def: { n: () => EXT.t("tài xế giao vận nền tảng", "gig-economy courier"), s: "srv", e: 0, lo: .18, hi: .48, u: 1 },
      label: () => EXT.t("Giao vận Nền tảng (Gig)", "Gig Courier")
    }
  };

  const DELTA_COUNTRIES = new Set(["VNM", "BGD", "EGY", "NLD", "MMR", "KHM", "IND", "PAK", "IDN", "NGA"]);
  const ATOLL_COUNTRIES = new Set(["TUV", "KIR", "MHL", "MDV", "NRU", "FSM", "PLW", "FJI", "WSM", "TON", "VUT", "SLB", "BHS", "ATG", "SYC", "PYF", "NCL", "GUM", "BMU"]);
  const MICRO_BORDER = new Set(["MCO", "AND", "LIE", "SMR", "VAT", "LUX", "CHE", "SGP", "BRN"]);
  const GEO_COUNTRIES = new Set(["ISL", "GRL", "FRO", "NZL", "KEN", "PHL", "IDN", "CRI", "SLV", "DMA", "ITA", "JPN", "CHL"]);
  const HERITAGE_COUNTRIES = new Set(["EGY", "PER", "GRC", "ITA", "KHM", "TUR", "MEX", "IND", "CHN", "VNM", "JOR", "IRN", "IRQ", "MAR", "ETH", "GTM", "BOL", "LKA", "VAT", "SMR"]);

  function getYr() {
    return typeof calYr === "function" ? calYr() : 2026;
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
        return Math.round(incomeAt(C(), frac || 0.5));
      }
    } catch (_) {}
    return 1500;
  }

  function getCountryName(iso) {
    try {
      if (typeof COUNTRY_T !== "undefined" && COUNTRY_T[iso]) return COUNTRY_T[iso];
      if (typeof CBY !== "undefined" && CBY[iso]) return CBY[iso].ko || iso;
    } catch (_) {}
    return iso;
  }

  function flags() {
    if (!S) return {};
    if (!S.flags) S.flags = {};
    if (!S.flags.ext) S.flags.ext = {};
    return S.flags.ext;
  }

  // === FUTURE ERA EVENTS (2027 - 2100) — completely absent in vanilla ===
  EXT.FUTURE_EVENTS = [
    {
      id: "ext_fut_2028_solar",
      y: 2028,
      ok: () => true,
      text: () => EXT.t(
        "Giá tấm pin mặt trời và pin lưu trữ giảm kỷ lục; nhiều khu dân cư bắt đầu tự lắp điện mái nhà để bớt phụ thuộc lưới điện cũ.",
        "Solar panels and home storage batteries hit record lows; neighborhoods began installing rooftop arrays to cut reliance on aging grids."
      ),
      fact: () => EXT.t("Theo IEA, điện mặt trời là nguồn điện tăng trưởng nhanh nhất lịch sử nhân loại trong thập niên 2020.", "Solar PV became the fastest-growing power source in history during the 2020s (IEA).")
    },
    {
      id: "ext_fut_2031_aiwork",
      y: 2031,
      ok: (c) => c.net >= 50,
      text: () => EXT.t(
        "Làn sóng tự động hóa bằng trí tuệ nhân tạo tái cấu trúc mạnh các công việc văn phòng và dịch vụ; nhiều trường nghề mở lớp chuyển đổi kỹ năng cấp tốc.",
        "AI automation reshaped office and service jobs; vocational centers opened rapid retraining tracks for displaced workers."
      ),
      fact: () => EXT.t("IMF ước tính khoảng 40% việc làm toàn cầu chịu tác động từ AI, tăng lên 60% ở các nền kinh tế phát triển.", "The IMF estimated ~40% of global employment is exposed to AI, rising to 60% in advanced economies.")
    },
    {
      id: "ext_fut_2035_coral",
      y: 2035,
      ok: (c) => ATOLL_COUNTRIES.has(c.id) || c.id === "AUS" || c.id === "BLZ" || c.id === "IDN" || c.id === "PHL",
      text: () => EXT.t(
        "Đợt sóng nhiệt đại dương kéo dài gây tẩy trắng san hô diện rộng; ngư dân ven bờ cùng các nhà hải dương học thử nghiệm vườn ươm san hô chịu nhiệt.",
        "A prolonged marine heatwave bleached coastal reefs; local fishers joined oceanographers to plant heat-tolerant coral nurseries."
      ),
      fact: () => EXT.t("IPCC cảnh báo 70–90% rạn san hô nhiệt đới có nguy cơ suy giảm nghiêm trọng khi Trái Đất ấm thêm 1,5°C.", "The IPCC warned that 70–90% of warm-water coral reefs face severe decline at +1.5°C warming.")
    },
    {
      id: "ext_fut_2039_aging",
      y: 2039,
      ok: (c) => c.le >= 78 || c.tfr <= 1.6,
      text: () => EXT.t(
        "Tỷ lệ người cao tuổi vượt mức lịch sử khiến dịch vụ chăm sóc lão khoa thiếu nhân lực trầm trọng; robot hỗ trợ sinh hoạt bắt đầu xuất hiện ở viện dưỡng lão.",
        "Record aging populations strained eldercare staffing; assistive care robots began appearing in community clinics and nursing homes."
      ),
      fact: () => EXT.t("Liên Hợp Quốc dự báo số người từ 65 tuổi trở lên toàn cầu sẽ tăng gấp đôi vào giữa thế kỷ XXI (UN WPP).", "The UN projects the global 65+ population will double by mid-century (UN WPP).")
    },
    {
      id: "ext_fut_2044_salinity",
      y: 2044,
      ok: (c) => DELTA_COUNTRIES.has(c.id),
      text: () => EXT.t(
        "Mùa khô năm nay nước mặn lấn sâu kỷ lục vào vùng đồng bằng châu thổ; nhiều hộ nông dân chuyển hẳn sang giống lúa chịu mặn hoặc nuôi trồng thủy sản lợ.",
        "Dry-season saltwater pushed record distances inland across the river delta; farms shifted toward salt-tolerant crops and brackish aquaculture."
      ),
      fact: () => EXT.t("Hơn 500 triệu người trên thế giới sinh sống tại các đồng bằng châu thổ nhạy cảm với nước biển dâng và xâm nhập mặn.", "Over 500 million people live in river deltas vulnerable to sea-level rise and saltwater intrusion.")
    },
    {
      id: "ext_fut_2050_compact",
      y: 2050,
      ok: (c) => ATOLL_COUNTRIES.has(c.id),
      text: () => EXT.t(
        "Hiệp ước Di cư Khí hậu khu vực mở rộng hạn mức tái định cư tự nguyện; cả cộng đồng tranh luận giữa ở lại tôn nền đảo hay gửi thế hệ trẻ sang đất liền.",
        "Regional climate-mobility compacts expanded voluntary resettlement pathways; island communities weighed elevating villages against sending youth abroad."
      ),
      fact: () => EXT.t("Các đảo quốc thấp Thái Bình Dương và Ấn Độ Dương đang tiên phong mô hình công nhận chủ quyền số và di cư có phẩm giá.", "Low-lying Pacific and Indian Ocean states pioneered digital statehood and dignified climate-mobility treaties.")
    },
    {
      id: "ext_fut_2058_water",
      y: 2058,
      ok: (c) => c.p === "mena" || c.p === "sa" || c.p === "ssa" || c.haz.includes("D"),
      text: () => EXT.t(
        "Các nhà máy khử mặn chạy bằng năng lượng mặt trời và hệ thống tái chế nước đô thị giúp nhiều thành phố khô hạn tránh được cuộc khủng hoảng thiếu nước sạch.",
        "Solar-powered desalination plants and closed-loop city water recycling helped arid cities avert severe freshwater shortages."
      ),
      fact: () => EXT.t("Nhu cầu nước sạch toàn cầu dự kiến vượt nguồn cung tự nhiên ở nhiều lưu vực lớn vào giữa thế kỷ XXI (UN-Water).", "Freshwater demand is projected to outstrip natural supply in major basins by mid-century (UN-Water).")
    },
    {
      id: "ext_fut_2067_longevity",
      y: 2067,
      ok: (c) => c.ppp >= 20000,
      text: () => EXT.t(
        "Liệu pháp tầm soát sinh học cá nhân hóa phổ biến hơn tại bệnh viện công, kéo dài những năm sống khỏe mạnh ở tuổi bảy mươi và tám mươi.",
        "Personalized preventive diagnostics became routine in public hospitals, extending healthy active years well into people's seventies and eighties."
      ),
      fact: () => EXT.t("UN WPP 2024 dự báo tuổi thọ trung bình toàn cầu vượt ngưỡng 77 tuổi vào nửa sau thế kỷ XXI.", "UN WPP 2024 projects global life expectancy surpassing 77 years in the second half of the 21st century.")
    },
    {
      id: "ext_fut_2080_fusion",
      y: 2080,
      ok: () => true,
      text: () => EXT.t(
        "Những tổ máy điện sạch thế hệ mới hòa lưới thương mại giúp giảm mạnh chi phí khử carbon công nghiệp và sưởi ấm mùa đông trên toàn cầu.",
        "Next-generation clean baseload power plants came online, sharply cutting the cost of industrial decarbonization and winter heating."
      ),
      fact: () => EXT.t("Chuyển dịch năng lượng sạch là động lực hạ tầng lớn nhất thế kỷ XXI theo các kịch bản khí hậu dài hạn.", "Clean energy infrastructure represents the largest long-term industrial transition of the 21st century.")
    }
  ];

  // === NEW INTERACTIVE DECISIONS (DEC["ext_*"]) ===
  EXT.NEW_DECISIONS = {
    // 1. Youth Time Capsule — Chapter 1 (Seal)
    ext_capsule_seal: {
      ok: () => S && S.age >= 18 && S.age <= 25 && !flags().capsule,
      build: () => ({
        title: EXT.t("Hộp Thời gian Tuổi trẻ", "Youth Time Capsule"),
        body: EXT.t(
          "Ở tuổi đôi mươi, bạn chuẩn bị một chiếc hộp nhỏ cất bức thư gửi cho chính mình 40 năm sau. Điều quan trọng nhất bạn muốn dặn bản thân là gì?",
          "In your early twenties, you seal a small box with a letter to yourself 40 years from now. What vow do you place inside?"
        ),
        fact: EXT.t("Các nghiên cứu tâm lý dọc cho thấy ưu tiên sống ở tuổi 20 thường dịch chuyển mạnh khi bước qua tuổi 50.", "Longitudinal psychology studies show life priorities at age 20 often shift dramatically by age 50."),
        choices: [
          { k: "family", label: EXT.t("Giữ gia đình và người thân luôn là ưu tiên số một", "Keep family and loved ones above everything"), sub: EXT.t("Ghi nhớ mục tiêu Gắn kết", "Record Family vow") },
          { k: "wealth", label: EXT.t("Vươn lên thoát nghèo, tạo dựng nền tảng tài chính vững", "Build financial security and rise above where I started"), sub: EXT.t("Ghi nhớ mục tiêu Sự nghiệp", "Record Prosperity vow") },
          { k: "travel", label: EXT.t("Đi thật xa, nhìn ngắm thế giới rộng lớn hơn quê nhà", "See the wider world beyond the town I was born in"), sub: EXT.t("Ghi nhớ mục tiêu Khám phá", "Record Exploration vow") },
          { k: "craft", label: EXT.t("Sống tử tế và để lại một công việc có ích cho cộng đồng", "Master a craft and leave something useful for neighbors"), sub: EXT.t("Ghi nhớ mục tiêu Cống hiến", "Record Craft vow") }
        ]
      }),
      apply: (k) => {
        const f = flags();
        f.capsule = { goal: k, sealedAge: S.age, sealedYr: getYr(), opened: false };
        safeEff({ h: 3, sm: 1 });
        EXT.unlockBadge && EXT.unlockBadge("time_keeper");
        return EXT.t(
          "Bạn gấp lá thư bỏ vào hộp thiếc và cất sâu dưới đáy tủ, hẹn ngày mở lại khi mái tóc đã điểm bạc.",
          "You folded the letter into a tin box at the bottom of the closet, promising to open it when your hair turned silver."
        );
      }
    },

    // 1b. Youth Time Capsule — Chapter 2 (Unseal at age 58-65)
    ext_capsule_open: {
      ok: () => S && S.age >= 58 && flags().capsule && !flags().capsule.opened,
      build: () => {
        const cap = flags().capsule;
        const goalTxt = {
          family: EXT.t("giữ gia đình là ưu tiên số một", "keeping family above all"),
          wealth: EXT.t("vươn lên vững vàng về tài chính", "building financial security"),
          travel: EXT.t("đi ra thế giới rộng lớn", "seeing the wider world"),
          craft: EXT.t("để lại một nghề có ích cho cộng đồng", "leaving useful work for neighbors")
        }[cap.goal] || "";
        return {
          title: EXT.t("Mở lại Hộp Thời gian sau 40 năm", "Opening the 40-Year Time Capsule"),
          body: EXT.fmt(
            "Dọn lại tủ cũ, bạn tìm thấy chiếc hộp thiếc niêm phong từ năm {0} (tuổi {1}). Ngày ấy bạn đã viết lời hứa về việc {2}. Nhìn lại quãng đời đã qua, bạn mỉm cười thế nào?",
            "Cleaning an old shelf, you find the tin box sealed in {0} (age {1}). Back then you wrote a vow about {2}. Looking back at the life you actually lived, how do you answer your younger self?",
            cap.sealedYr, cap.sealedAge, goalTxt
          ),
          choices: [
            { k: "peace", label: EXT.t("Mỉm cười chấp nhận — cuộc đời rẽ khác nhưng đáng sống", "Smile in peace — life took its own turns and was worth living"), sub: EXT.t("Hạnh phúc +8", "Happiness +8") },
            { k: "pass", label: EXT.t("Viết thêm một trang mới truyền lại hộp cho thế hệ sau", "Add a new page and pass the box to the next generation"), sub: EXT.t("Gắn kết +7, Hạnh phúc +5", "Social +7, Happiness +5") }
          ]
        };
      },
      apply: (k) => {
        flags().capsule.opened = true;
        if (k === "pass") {
          safeEff({ so: 7, h: 5 });
          return EXT.t(
            "Bạn đặt thêm bức ảnh mới vào hộp thời gian để truyền lại cho con cháu như một mảnh ký ức gia đình.",
            "You tucked a recent photo into the time capsule to hand down as a family keepsake."
          );
        }
        safeEff({ h: 8 });
        return EXT.t(
          "Đọc lại nét chữ ngây ngô tuổi hai mươi, lòng bạn dịu lại trước bao đổi thay không ai đoán trước được của một đời người.",
          "Reading your twenty-year-old handwriting, you felt a quiet warmth for all the unforeseeable turns a single life takes."
        );
      }
    },

    // 2. Cross-Border Pen-Pal — Chapter 1 (Start)
    ext_penpal_start: {
      ok: () => S && S.age >= 13 && S.age <= 26 && !flags().penpal,
      build: (p) => {
        const partnerIso = (p && p.iso) || "ISL";
        const partnerName = getCountryName(partnerIso);
        return {
          title: EXT.t("Người bạn qua thư Xuyên biên giới", "A Pen-Pal Across Borders"),
          body: EXT.fmt(
            "Qua câu lạc bộ trường học hoặc diễn đàn trao đổi ngoại ngữ, một bạn bằng tuổi sống tận {0} gửi lời mời kết bạn trao đổi thư từ dài lâu.",
            "Through a school club or language exchange board, someone your exact age living in {0} invites you to become long-term pen-pals.",
            partnerName
          ),
          choices: [
            { k: "yes", label: EXT.t("Nhận lời và gửi lá thư đầu tiên kể về quê hương mình", "Accept and write your first letter about home"), sub: EXT.t("Mở tuyến Bạn qua thư xuyên nhiều thập kỷ", "Starts multi-decade Pen-Pal arc") },
            { k: "no", label: EXT.t("Bận rộn nên lịch sự từ chối", "Too busy right now; decline politely"), sub: "" }
          ]
        };
      },
      apply: (k, p) => {
        if (k === "no") {
          flags().penpal = { declined: true };
          return EXT.t("Bạn định viết trả lời rồi lại quên bẵng giữa bài vở và công việc thường ngày.", "You meant to write back, but daily routines got in the way.");
        }
        const partnerIso = (p && p.iso) || "ISL";
        flags().penpal = { iso: partnerIso, startAge: S.age, letters: 1, met: false };
        safeEff({ h: 4, so: 4, sm: 2 });
        EXT.unlockBadge && EXT.unlockBadge("penpal_bridge");
        EXT.recordPassportVisit && EXT.recordPassportVisit(partnerIso, "penpal");
        return EXT.fmt(
          "Bạn gửi lá thư đầu tiên tới người bạn mới ở {0}, mở ra một tình bạn vượt qua cả múi giờ lẫn biên giới.",
          "You sent your first letter to your new friend in {0}, starting a friendship across borders and time zones.",
          getCountryName(partnerIso)
        );
      }
    },

    // 2b. Cross-Border Pen-Pal — Chapter 2 (Reunion in Midlife / Elder)
    ext_penpal_reunion: {
      ok: () => S && S.age >= 42 && flags().penpal && !flags().penpal.declined && !flags().penpal.met,
      build: () => {
        const pp = flags().penpal;
        const pName = getCountryName(pp.iso);
        const cost = Math.round(safeIncome(0.35));
        return {
          title: EXT.t("Lời hẹn Gặp mặt Người bạn Qua thư", "Meeting Your Lifelong Pen-Pal"),
          body: EXT.fmt(
            "Sau hàng chục năm trao đổi thư từ và bưu thiếp với người bạn ở {0}, hai bạn bàn chuyện gặp mặt ngoài đời thật lần đầu tiên.",
            "After decades of letters and postcards with your friend in {0}, the two of you talk about finally meeting face to face.",
            pName
          ),
          choices: [
            { k: "visit", label: EXT.fmt("Dành dụm mua vé sang thăm {0}", "Save up for a ticket to visit {0}", pName), sub: EXT.t("Tốn chi phí nhưng kỷ niệm để đời", "Costs savings, lifelong memory") },
            { k: "call", label: EXT.t("Gọi video dài hàng tiếng và gửi gói đặc sản quê nhà", "Have a long video call and mail a parcel of local treats"), sub: EXT.t("Tiết kiệm, Gắn kết +5", "Affordable, Social +5") }
          ]
        };
      },
      apply: (k) => {
        const pp = flags().penpal;
        pp.met = true;
        const pName = getCountryName(pp.iso);
        if (k === "visit") {
          const cost = Math.round(safeIncome(0.35));
          safeEff({ money: -cost, h: 12, so: 10, sm: 3 });
          EXT.recordPassportVisit && EXT.recordPassportVisit(pp.iso, "visited");
          return EXT.fmt(
            "Giây phút nhận ra nhau ở sân bay tại {0} sau hàng chục năm chỉ biết qua nét chữ trở thành một trong những ký ức đẹp nhất đời bạn.",
            "Recognizing each other at the airport in {0} after decades of letters became one of the warmest memories of your life.",
            pName
          );
        }
        safeEff({ h: 6, so: 5 });
        return EXT.fmt(
          "Dù chưa thể bay sang {0}, hai bạn vẫn cười vang suốt buổi tối khi mở gói đặc sản và ôn lại từng bức thư cũ.",
          "Even without flying to {0}, you laughed for hours unboxing local parcels and rereading old letters.",
          pName
        );
      }
    },

    // 3. Multi-Year Arc: Union Organizing & Labor Strike
    ext_arc_union: {
      ok: () => S && S.age >= 22 && S.age <= 58 && S.job && !["student", "retired", "prison", "homemaker", "seeking", "owner"].includes(S.job) && !flags().unionDone,
      build: () => ({
        title: EXT.t("Thương lượng Lao động & Đình công", "Union Bargaining & Strike Vote"),
        body: EXT.t(
          "Nơi làm việc của bạn cắt phụ cấp làm thêm và tăng định mức ca làm. Đồng nghiệp đang vận động lập công đoàn cơ sở để yêu cầu thương lượng tập thể hoặc đình công.",
          "Your workplace cut overtime pay while raising shift quotas. Coworkers are organizing a union drive for collective bargaining or a strike."
        ),
        fact: EXT.t("Theo ILO, thương lượng tập thể giúp thu hẹp khoảng cách lương và cải thiện an toàn lao động nhưng rủi ro mất việc cao hơn ở nơi luật yếu.", "According to the ILO, collective bargaining narrows wage gaps and improves safety, though retaliation risks rise where protections are weak."),
        choices: [
          { k: "lead", label: EXT.t("Đứng ra đại diện đồng nghiệp thương lượng & đình công", "Join the strike committee and bargain openly"), sub: EXT.t("Rủi ro cao — thành công tăng lương mạnh", "High risk — big raise if successful") },
          { k: "support", label: EXT.t("Ký đơn ủng hộ thầm lặng và giữ công việc ổn định", "Sign quietly in solidarity while keeping low profile"), sub: EXT.t("Rủi ro thấp, Gắn kết +4", "Low risk, Social +4") },
          { k: "leave", label: EXT.t("Không tham gia, chủ động tìm nơi làm mới tốt hơn", "Stay out and look for a better employer"), sub: EXT.t("An toàn nhưng xa cách đồng nghiệp", "Safe, Social -3") }
        ]
      }),
      apply: (k) => {
        flags().unionDone = true;
        const c = typeof C === "function" ? C() : { ppp: 15000 };
        const winP = c.ppp >= 25000 ? 0.65 : 0.45;
        EXT.recordOdd && EXT.recordOdd("union_strike", EXT.t("Thương lượng công đoàn", "Union bargaining"), winP, k);
        if (k === "lead") {
          const won = (typeof chance === "function" ? chance(winP) : Math.random() < winP);
          if (won) {
            safeEff({ money: Math.round(safeIncome(0.25)), h: 8, so: 9 });
            EXT.unlockBadge && EXT.unlockBadge("solidarity");
            return EXT.t(
              "Sau nhiều ngày đình công ôn hòa, ban giám đốc đồng ý ký thỏa ước tăng lương và giảm giờ tăng ca cho toàn bộ xưởng.",
              "After days on the picket line, management signed a collective agreement raising wages and capping overtime for everyone."
            );
          }
          safeEff({ money: -Math.round(safeIncome(0.2)), h: -7, so: 5 });
          return EXT.t(
            "Cuộc đình công bị giải tán sớm và bạn bị điều chuyển sang vị trí kém hơn, nhưng đồng nghiệp vẫn nể trọng tinh thần dám lên tiếng của bạn.",
            "The strike broke early and you were demoted, yet coworkers respected your courage for speaking up."
          );
        }
        if (k === "support") {
          safeEff({ so: 4, h: 2 });
          return EXT.t("Bạn âm thầm góp quỹ hỗ trợ đồng nghiệp trong những ngày thương lượng căng thẳng.", "You quietly contributed to the solidarity fund during tense negotiations.");
        }
        safeEff({ so: -3, money: Math.round(safeIncome(0.08)) });
        return EXT.t("Bạn lặng lẽ rút lui để tránh rủi ro cho gia đình và chuyển hướng tìm cơ hội khác.", "You stepped back to protect your household income and looked elsewhere.");
      }
    },

    // 4. Multi-Year Arc: Rooftop Solar Panel Cooperative
    ext_arc_solar: {
      ok: () => S && S.age >= 25 && S.age <= 65 && getYr() >= 2016 && !flags().solarDone,
      build: () => {
        const cost = Math.round(safeIncome(0.30));
        return {
          title: EXT.t("Hợp tác xã Điện Mặt trời Mái nhà", "Rooftop Solar Panel Cooperative"),
          body: EXT.t(
            "Hóa đơn điện tăng cao kèm các đợt cắt điện mùa nóng. Một nhóm hộ dân trong khu phố rủ nhau vay vốn chung lắp hệ thống pin mặt trời mái nhà nối lưới mini.",
            "Power bills climbed alongside summer blackouts. Neighbors propose pooling a micro-loan to install rooftop solar panels and a shared battery."
          ),
          fact: EXT.t("Chi phí điện mặt trời mái nhà đã giảm hơn 80% so với năm 2010 (IRENA).", "Rooftop solar costs fell by over 80% since 2010 (IRENA)."),
          choices: [
            { k: "install", label: EXT.t("Tham gia lắp pin mặt trời mái nhà", "Join and install rooftop solar panels"), sub: EXT.t("Đầu tư ban đầu, tiết kiệm lâu dài & tăng hạnh phúc", "Upfront cost, recurring savings") },
            { k: "skip", label: EXT.t("Chưa đủ vốn, chờ giá rẻ hơn", "Skip for now — wait until prices drop further"), sub: "" }
          ]
        };
      },
      apply: (k) => {
        flags().solarDone = true;
        if (k === "install") {
          flags().hasSolar = true;
          safeEff({ money: -Math.round(safeIncome(0.22)), h: 6, so: 5, sm: 2 });
          EXT.unlockBadge && EXT.unlockBadge("clean_grid");
          return EXT.t(
            "Từ ngày lắp dàn pin mặt trời trên mái, những trưa cắt điện luân phiên nhà bạn vẫn chạy quạt mát và chia sẻ sạc điện cho hàng xóm.",
            "Once the rooftop solar panels went live, your home kept fans running through blackouts and became a charging hub for neighbors."
          );
        }
        return EXT.t("Bạn chọn giữ tiền mặt phòng thân và tiếp tục dùng lưới điện truyền thống.", "You kept your savings liquid and stayed on the municipal grid.");
      }
    },

    // 5. International Olympiad (Students 14-18)
    ext_olympiad: {
      ok: () => S && S.age >= 14 && S.age <= 18 && S.school && !flags().olympDone,
      build: () => ({
        title: EXT.t("Đội tuyển Olympic Khoa học / Tay nghề Quốc tế", "International Academic & Skills Olympiad"),
        body: EXT.t(
          "Thầy cô đề cử bạn tham gia vòng tuyển chọn đội tuyển Olympic quốc gia (Toán, Tin học, Sinh học hoặc Tay nghề trẻ). Lịch ôn luyện sẽ chiếm trọn cả mùa hè.",
          "Teachers nominate you for the national Olympiad selection team (Math, Informatics, Biology, or WorldSkills). Training will consume your entire summer."
        ),
        choices: [
          { k: "compete", label: EXT.t("Dồn toàn lực ôn luyện dự thi Olympic", "Commit fully to Olympiad training"), sub: EXT.t("Tri thức tăng mạnh, có cơ hội giành huy chương", "Big Knowledge boost, medal chance") },
          { k: "balance", label: EXT.t("Tham gia cho biết, ưu tiên thời gian bên bạn bè", "Join lightly and keep your summer balanced"), sub: EXT.t("Hạnh phúc +3, Tri thức +2", "Happiness +3, Knowledge +2") }
        ]
      }),
      apply: (k) => {
        flags().olympDone = true;
        if (k === "compete") {
          const pWin = clamp((S.st && S.st.sm || 40) / 140, 0.18, 0.72);
          EXT.recordOdd && EXT.recordOdd("olympiad", EXT.t("Huy chương Olympic", "Olympiad medal"), pWin, k);
          const won = (typeof chance === "function" ? chance(pWin) : Math.random() < pWin);
          if (won) {
            safeEff({ sm: 10, h: 9, so: 3, money: Math.round(safeIncome(0.15)) });
            EXT.unlockBadge && EXT.unlockBadge("olympian_mind");
            return EXT.t(
              "Bạn xuất sắc giành huy chương tại kỳ thi Olympic quốc tế, mở rộng cánh cửa học bổng và niềm tự hào cho cả trường!",
              "You won a medal at the International Olympiad, opening scholarship doors and filling your school with pride!"
            );
          }
          safeEff({ sm: 7, h: -2 });
          return EXT.t(
            "Dù dừng bước sát vòng chung kết Olympic, quãng thời gian ôn luyện cường độ cao giúp tư duy của bạn sắc bén hơn hẳn.",
            "Though you fell just short of the final podium, the intense Olympiad preparation sharpened your mind for years to come."
          );
        }
        safeEff({ sm: 2, h: 3, so: 3 });
        return EXT.t("Bạn giữ mùa hè nhẹ nhàng bên bạn bè và xem kỳ thi như một trải nghiệm thú vị.", "You kept a balanced summer with friends and enjoyed the contest without pressure.");
      }
    },

    // 6. Sister-City / Student & Artisan Exchange (Age 16-24)
    ext_exchange: {
      ok: () => S && S.age >= 16 && S.age <= 24 && !flags().exchangeDone,
      build: (p) => {
        const hostIso = (p && p.iso) || "JPN";
        const hostName = getCountryName(hostIso);
        return {
          title: EXT.t("Chương trình Trao đổi Thành phố Kết nghĩa", "Sister-City Exchange Semester"),
          body: EXT.fmt(
            "Địa phương bạn có suất trao đổi 6 tháng dành cho học sinh và thợ trẻ tới thành phố kết nghĩa tại {0}, ở cùng gia đình bản xứ.",
            "Your town offers a 6-month exchange scholarship for students and young artisans to live with a host family in a sister city in {0}.",
            hostName
          ),
          choices: [
            { k: "go", label: EXT.fmt("Đăng ký đi trao đổi 6 tháng tại {0}", "Go on the 6-month exchange to {0}", hostName), sub: EXT.t("Mở rộng tầm nhìn & thêm nước vào Hộ chiếu", "Broadens horizons + adds to Passport") },
            { k: "stay", label: EXT.t("Ở nhà phụ giúp gia đình", "Stay home to help family"), sub: EXT.t("Gắn kết +4", "Social +4") }
          ]
        };
      },
      apply: (k, p) => {
        flags().exchangeDone = true;
        const hostIso = (p && p.iso) || "JPN";
        const hostName = getCountryName(hostIso);
        if (k === "go") {
          safeEff({ sm: 6, h: 7, so: 6, money: -Math.round(safeIncome(0.1)) });
          EXT.recordPassportVisit && EXT.recordPassportVisit(hostIso, "visited");
          EXT.unlockBadge && EXT.unlockBadge("exchange_alumni");
          return EXT.fmt(
            "Sáu tháng sống cùng gia đình bản xứ tại {0} thay đổi hoàn toàn cách bạn nhìn về thế giới, ẩm thực và ngôn ngữ.",
            "Six months with a host family in {0} permanently widened how you saw languages, food, and the wider world.",
            hostName
          );
        }
        safeEff({ so: 4, h: 2 });
        return EXT.t("Bạn ở lại quê nhà đồng hành cùng gia đình trong giai đoạn bận rộn.", "You stayed home to support your family through a busy season.");
      }
    },

    // 7. Gig Economy & Remote FX Freelance Crossroads
    ext_gig_crossroads: {
      ok: () => S && S.age >= 19 && S.age <= 50 && getYr() >= 2015 && !flags().gigDone,
      build: () => {
        const c = typeof C === "function" ? C() : { net: 50 };
        const canRemote = c.net >= 45 && (S.st && S.st.sm >= 45);
        const ch = [
          { k: "gig", label: EXT.t("Chạy giao vận / việc tự do qua app kiếm tiền ngay", "Take app-based gig courier work for immediate cash"), sub: EXT.t("Thu nhập nhanh nhưng không bảo hiểm, mệt mỏi", "Fast cash, no benefits, health strain") }
        ];
        if (canRemote) {
          ch.unshift({ k: "remote", label: EXT.t("Nhận hợp đồng freelance từ xa hưởng lương ngoại tệ", "Take a remote freelance contract paid in foreign currency"), sub: EXT.t("Yêu cầu tri thức & mạng tốt, thu nhập cao", "High upside if skilled & connected") });
        }
        ch.push({ k: "steady", label: EXT.t("Giữ lộ trình công việc truyền thống ổn định", "Stick to conventional local employment"), sub: EXT.t("Ổn định hơn", "Steadier path") });
        return {
          title: EXT.t("Làn sóng Kinh tế Tự do & Việc làm Từ xa", "Gig Economy & Remote Work Crossroads"),
          body: EXT.t(
            "Các ứng dụng giao vận và sàn việc làm trực tuyến xuyên biên giới bùng nổ, mở ra cách kiếm thu nhập mới ngoài khung giờ hành chính truyền thống.",
            "Delivery apps and cross-border freelance platforms boomed, opening new ways to earn outside traditional payroll jobs."
          ),
          choices: ch
        };
      },
      apply: (k) => {
        flags().gigDone = true;
        if (k === "remote") {
          safeEff({ money: Math.round(safeIncome(0.45)), sm: 4, h: 5 });
          EXT.unlockBadge && EXT.unlockBadge("remote_pioneer");
          return EXT.t(
            "Bạn hoàn thành dự án freelance xuyên biên giới đầu tiên, nhận thu nhập bằng ngoại tệ ngay tại bàn làm việc ở nhà.",
            "You landed your first cross-border remote freelance contract, earning foreign currency from your desk at home."
          );
        }
        if (k === "gig") {
          if (typeof takeJob === "function" && typeof JOBS !== "undefined" && JOBS.ext_gig_courier && S.job === "seeking") {
            takeJob({ id: "ext_gig_courier", formal: false, pct: 0.35 });
          }
          safeEff({ money: Math.round(safeIncome(0.22)), hl: -3, h: -2 });
          return EXT.t(
            "Bạn chạy đơn giao hàng qua app xuyên nắng mưa để xoay xở chi tiêu; tiền về hằng tuần nhưng áp lực đánh giá sao và giao thông khiến bạn rã rời.",
            "You rode app delivery shifts through rain and heat to stay afloat; weekly payouts helped, though traffic and ratings wore you down."
          );
        }
        safeEff({ hl: 2, so: 2 });
        return EXT.t("Bạn chọn giữ nhịp làm việc truyền thống có bảo hiểm và đồng nghiệp quen thuộc.", "You stayed with conventional local work for steadier protection.");
      }
    },

    // 8. Regional Climate Decisions: Delta Salinity / Island King Tide / Geothermal / Microstate Commute
    ext_salinity_adapt: {
      ok: () => S && S.age >= 20 && DELTA_COUNTRIES.has(S.cur) && getYr() >= 2015 && !flags().salDone,
      build: () => ({
        title: EXT.t("Xâm nhập Mặn vùng Châu thổ", "Delta Saltwater Intrusion"),
        body: EXT.t(
          "Nước mặn từ cửa biển theo triều cường dâng sâu vào kênh rạch, làm cháy lúa và khan hiếm nước ngọt tưới tiêu suốt nhiều tháng liền.",
          "Tidal saltwater pushed deep up the delta canals, scorching paddies and leaving freshwater wells brackish for months."
        ),
        choices: [
          { k: "adapt", label: EXT.t("Chuyển sang nuôi tôm/cá nước lợ và giống chịu mặn", "Shift to brackish aquaculture and salt-tolerant varieties"), sub: EXT.t("Thích nghi dài hạn tại quê", "Long-term local adaptation") },
          { k: "city", label: EXT.t("Lên thành phố lớn tìm việc mới", "Move inland to the city for wage work"), sub: EXT.t("Thu nhập ổn định hơn nhưng xa quê", "Steadier wages, away from home") }
        ]
      }),
      apply: (k) => {
        flags().salDone = true;
        if (k === "adapt") {
          safeEff({ money: Math.round(safeIncome(0.20)), sm: 3, h: 3 });
          EXT.unlockBadge && EXT.unlockBadge("climate_adapter");
          return EXT.t(
            "Cả xóm chung nhau nạo vét cống ngăn mặn và thử nghiệm mô hình lúa–tôm thuận thiên, giúp vụ mùa đứng vững trước biến đổi khí hậu.",
            "Neighbors rebuilt sluice gates and adopted a rice-shrimp brackish model, keeping livelihoods resilient."
          );
        }
        safeEff({ money: Math.round(safeIncome(0.15)), so: -3, h: -2 });
        return EXT.t("Bạn rời vùng cửa sông ngập mặn lên đô thị làm thuê, gửi tiền về phụ gia đình mua nước ngọt mùa khô.", "You left the salted estuary for city wages, sending money home during dry months.");
      }
    },

    ext_king_tide: {
      ok: () => S && S.age >= 18 && ATOLL_COUNTRIES.has(S.cur) && getYr() >= 2010 && !flags().tideDone,
      build: () => ({
        title: EXT.t("Triều cường King Tide & Nước biển Dâng", "King Tide & Rising Sea Level"),
        body: EXT.t(
          "Đợt triều cường lớn nhất thập kỷ tràn qua đê chắn sóng, làm ngập sân nhà và nhiễm mặn giếng nước ngọt của cộng đồng đảo.",
          "The highest King Tide of the decade surged over the coral seawall, flooding courtyards and salting the island's freshwater lens."
        ),
        choices: [
          { k: "elevate", label: EXT.t("Cùng cộng đồng tôn nền nhà sàn và trồng rừng ngập mặn", "Raise stilt foundations and plant coastal mangroves"), sub: EXT.t("Giữ đất tổ, Gắn kết +7", "Defend home, Social +7") },
          { k: "seasonal", label: EXT.t("Đăng ký đi làm thời vụ ở đất liền gửi tiền về gia cố đảo", "Join overseas seasonal work to fund home reinforcement"), sub: EXT.t("Tăng thu nhập, xa nhà tạm thời", "Higher income, temporary separation") }
        ]
      }),
      apply: (k) => {
        flags().tideDone = true;
        if (k === "elevate") {
          safeEff({ money: -Math.round(safeIncome(0.15)), so: 7, h: 4 });
          EXT.unlockBadge && EXT.unlockBadge("climate_adapter");
          return EXT.t(
            "Hàng trăm cây đước non được trồng dọc bờ cát cùng nền nhà tôn cao giúp ngôi làng trụ vững qua những mùa triều cường kế tiếp.",
            "Hundreds of mangrove saplings and elevated foundations helped the village withstand the next king tides."
          );
        }
        safeEff({ money: Math.round(safeIncome(0.40)), so: -2, h: 2 });
        return EXT.t("Chuyến làm thời vụ xa đảo mang về khoản tiền quý giá giúp gia đình dựng bể trữ nước mưa và sửa lại mái nhà.", "Seasonal work abroad funded rainwater tanks and a reinforced roof back on the atoll.");
      }
    },

    // 9. New Career Opportunity Card (offers one of the 5 new careers when eligible)
    ext_new_career: {
      ok: () => S && S.age >= 20 && S.age <= 40 && !flags().extCareerOffered && S.job !== "prison",
      build: () => {
        const c = typeof C === "function" ? C() : { id: "VNM", ppp: 15000 };
        const opts = [];
        if (HERITAGE_COUNTRIES.has(c.id)) {
          opts.push({ k: "ext_archaeologist", label: EXT.t("Theo ngành Khảo cổ & Bảo tồn Di sản", "Train as an Archaeologist & Heritage Conservator"), sub: EXT.t("Nghề mới — gắn với di sản quốc gia", "New career — heritage field work") });
        }
        if (ATOLL_COUNTRIES.has(c.id) || GEO_COUNTRIES.has(c.id) || c.id === "NOR" || c.id === "CAN") {
          opts.push({ k: "ext_oceanographer", label: EXT.t("Theo ngành Hải dương & Băng hà học", "Train as an Oceanographer & Climate Scientist"), sub: EXT.t("Nghề mới — nghiên cứu biển & khí hậu", "New career — marine & climate science") });
        }
        opts.push({ k: "ext_paramedic", label: EXT.t("Gia nhập đội Cấp cứu Tiền viện (Paramedic)", "Join Emergency Paramedic Services"), sub: EXT.t("Nghề mới — tuyến đầu cứu người", "New career — frontline rescue") });
        if (getYr() >= 2012) {
          opts.push({ k: "ext_solar_tech", label: EXT.t("Học nghề Kỹ thuật viên Điện Mặt trời & Lưới sạch", "Certify as a Solar & Clean-Grid Technician"), sub: EXT.t("Nghề mới — tăng trưởng mạnh 2020–2100", "New career — booming green sector") });
        }
        opts.push({ k: "skip", label: EXT.t("Tiếp tục con đường hiện tại", "Stay on my current path"), sub: "" });
        return {
          title: EXT.t("Cơ hội Chuyển hướng Nghề Chuyên sâu", "Specialized Career Opening"),
          body: EXT.t(
            "Một chương trình đào tạo chuyên ngành tại địa phương đang tuyển học viên cho những lĩnh vực mới đầy triển vọng. Bạn có muốn rẽ sang hướng này không?",
            "A local training program is recruiting for specialized professions vital to your region. Would you like to pivot into one of these careers?"
          ),
          choices: opts.slice(0, 4)
        };
      },
      apply: (k) => {
        flags().extCareerOffered = true;
        if (k === "skip" || !EXT.NEW_JOBS[k]) {
          return EXT.t("Bạn quyết định giữ vững công việc quen thuộc hiện tại.", "You decided to stay with your current vocation.");
        }
        if (typeof takeJob === "function" && typeof JOBS !== "undefined" && JOBS[k]) {
          takeJob({ id: k, formal: true, pct: 0.58 });
        }
        safeEff({ h: 7, sm: 5 });
        EXT.unlockBadge && EXT.unlockBadge("specialist");
        return EXT.fmt(
          "Bạn hoàn thành khóa đào tạo và chính thức trở thành {0}!",
          "You completed certification and began working as a {0}!",
          EXT.NEW_JOBS[k].label()
        );
      }
    }
  };

  /**
   * Called once every simulated year (via HOOK.year wrapper) to schedule
   * future events, story arcs, pen-pal postcards, solar dividends, and regional decisions.
   */
  EXT.onExpandedYear = function () {
    if (!S || S.deathAt || S.replay || S.isComp) return;
    const yr = getYr();
    const f = flags();
    const c = typeof C === "function" ? C() : null;
    if (!c) return;

    // 1. Track passport automatically
    if (EXT.recordPassportVisit) {
      EXT.recordPassportVisit(S.cur, S.cur === S.born ? "born" : "lived");
    }

    // 2. Recurring passive benefit if player built rooftop solar
    if (f.hasSolar && S.age % 5 === 0) {
      safeEff({ money: Math.round(safeIncome(0.06)), h: 1 });
    }

    // 3. Pen-pal periodic postcard across decades
    if (f.penpal && !f.penpal.declined && S.age > f.penpal.startAge && (S.age - f.penpal.startAge) % 8 === 0 && (f.penpal.letters || 0) < 5) {
      f.penpal.letters = (f.penpal.letters || 0) + 1;
      const pName = getCountryName(f.penpal.iso);
      safeEff({ h: 3, so: 2 });
      safeLog(
        EXT.fmt(
          "Nhận được bưu thiếp từ người bạn qua thư ở {0}, kể về những đổi thay của phố phường và mùa lễ năm {1}.",
          "A postcard arrived from your pen-pal in {0}, sharing news of their hometown and the changes of {1}.",
          pName, yr
        ),
        "warm"
      );
    }

    // 4. Future Era Events (2027 - 2100)
    if (yr >= 2027) {
      f.futSeen = f.futSeen || [];
      for (const fe of EXT.FUTURE_EVENTS) {
        if (yr === fe.y && !f.futSeen.includes(fe.id) && fe.ok(c)) {
          f.futSeen.push(fe.id);
          safeLog(fe.text(), "hist", fe.fact());
          EXT.unlockBadge && EXT.unlockBadge("future_witness");
        }
      }
    }

    // 5. Yearly multi-year arc ticks (conflict scarcity, craft dividends, context-aware events)
    if (EXT.onExpandedArcsYear) {
      EXT.onExpandedArcsYear();
    }

    // 6. Schedule at most 1 expanded interactive decision per year (arc continuations prioritized)
    const arcQueued = EXT.pickArcDecision ? EXT.pickArcDecision() : false;
    if (!arcQueued && typeof queue === "function" && typeof DEC !== "undefined" && S._extDecYr !== yr) {
      const pickForeign = () => {
        const pool = ["ISL", "JPN", "BRA", "KEN", "TUV", "MCO", "BRN", "PER", "NLD", "MAR", "NZL", "VNM", "CAN", "GRC", "SYC"];
        const filtered = pool.filter((x) => x !== S.cur && typeof CBY !== "undefined" && CBY[x]);
        return filtered[Math.floor((typeof rnd === "function" ? rnd() : Math.random()) * filtered.length)] || "ISL";
      };
      const roll = (p) => (typeof chance === "function" ? chance(p) : Math.random() < p);

      let queuedId = null, queuedDelay = 0.5, queuedData = {};
      if (DEC.ext_capsule_open && DEC.ext_capsule_open.ok()) {
        queuedId = "ext_capsule_open"; queuedDelay = 0.45;
      } else if (DEC.ext_capsule_seal && DEC.ext_capsule_seal.ok() && roll(0.32)) {
        queuedId = "ext_capsule_seal"; queuedDelay = 0.55;
      } else if (DEC.ext_olympiad && DEC.ext_olympiad.ok() && roll(0.28)) {
        queuedId = "ext_olympiad"; queuedDelay = 0.40;
      } else if (DEC.ext_penpal_start && DEC.ext_penpal_start.ok() && roll(0.20)) {
        queuedId = "ext_penpal_start"; queuedDelay = 0.50; queuedData = { iso: pickForeign() };
      } else if (DEC.ext_exchange && DEC.ext_exchange.ok() && roll(0.18)) {
        queuedId = "ext_exchange"; queuedDelay = 0.60; queuedData = { iso: pickForeign() };
      } else if (DEC.ext_new_career && DEC.ext_new_career.ok() && roll(0.16)) {
        queuedId = "ext_new_career"; queuedDelay = 0.35;
      } else if (DEC.ext_king_tide && DEC.ext_king_tide.ok() && roll(0.24)) {
        queuedId = "ext_king_tide"; queuedDelay = 0.52;
      } else if (DEC.ext_salinity_adapt && DEC.ext_salinity_adapt.ok() && roll(0.22)) {
        queuedId = "ext_salinity_adapt"; queuedDelay = 0.52;
      } else if (DEC.ext_arc_solar && DEC.ext_arc_solar.ok() && roll(0.16)) {
        queuedId = "ext_arc_solar"; queuedDelay = 0.62;
      } else if (DEC.ext_gig_crossroads && DEC.ext_gig_crossroads.ok() && roll(0.18)) {
        queuedId = "ext_gig_crossroads"; queuedDelay = 0.48;
      } else if (DEC.ext_arc_union && DEC.ext_arc_union.ok() && roll(0.14)) {
        queuedId = "ext_arc_union"; queuedDelay = 0.58;
      } else if (DEC.ext_penpal_reunion && DEC.ext_penpal_reunion.ok() && roll(0.22)) {
        queuedId = "ext_penpal_reunion"; queuedDelay = 0.65;
      }
      if (queuedId) {
        queue(queuedDelay, "dec", queuedId, queuedData);
        S._extDecYr = yr;
      }
    }
  };
})();
