/* 1in8b Expanded Edition — 33 Missing UN States & Special Territories (177 -> 210) */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  /**
   * All 26 missing UN Member States + Vatican City (VAT) + 6 distinct territories
   * (GRL, FRO, PYF, NCL, GUM, BMU) = 33 additions -> 210 total simulated countries & territories.
   * Parameters follow UN WPP 2024 / World Bank PPP / WHO / ITU conventions matching era.js & COUNTRIES.
   */
  EXT.NEW_COUNTRIES = [
    // === EUROPE & NORTH ATLANTIC (8) ===
    {
      c: { id: "ISL", ko: "아이슬란드", p: "hi", nm: "nd", rel: "C72,N24,O4", sp: "football,handball", b: 4350, pop: 393, le: 82.8, gap: 3.1, u5: 2.3, im: 1.9, ppp: 77500, gi: .26, tfr: 1.59, mmr: 3, urb: 94, agr: 4, hiv: .1, hom: .5, road: 2.1, mal: 0, net: 100, ter: 76, eys: 19.2, sm: 12, sf: 10, oop: 15, cm: .3, wh: 7.53, cs: null, war: 0, mig: "DNK,NOR,SWE,GBR", haz: "QS" },
      vi: "Iceland", en: "Iceland", cities: "Reykjavík,Kópavogur,Hafnarfjörður,Akureyri", lang: "is",
      dish: ["súp thịt cừu kjötsúpa", "kjötsúpa lamb soup"],
      fest: ["lễ hội giữa đông Þorrablót", "Þorrablót midwinter feast"],
      days: [
        { id: "ext_isl_geo", a: [6, 85], t: () => EXT.t("Giữa trời tuyết trắng, bạn ngâm mình trong bể nước nóng địa nhiệt công cộng và trò chuyện với hàng xóm.", "In the falling snow, you soaked in the neighborhood geothermal pool and chatted with neighbors.") },
        { id: "ext_isl_glac", a: [10, 75], t: () => EXT.t("Trên đường ven biển, tấm biển đo sông băng cho thấy mép băng đã lùi xa hơn nhiều so với ảnh năm xưa.", "Along the coastal road, the glacier marker showed how far the ice edge had retreated since old photographs.") },
        { id: "ext_isl_sun", a: [8, 80], t: () => EXT.t("Đêm hạ chí mặt trời chỉ chạm đường chân trời rồi lại lên, cả thị trấn vẫn sáng trưng lúc nửa đêm.", "On the midsummer night, the sun barely touched the horizon before rising again, leaving the whole town bright at midnight.") }
      ]
    },
    {
      c: { id: "MCO", ko: "모나코", p: "hi", nm: "fr:88,ar:12", rel: "C82,N14,O4", sp: "football,cycling", b: 320, pop: 39, le: 86.4, gap: 4.1, u5: 2.6, im: 2.2, ppp: 185000, gi: .35, tfr: 1.52, mmr: 4, urb: 100, agr: 0, hiv: .2, hom: .3, road: 2.0, mal: 0, net: 99, ter: 72, eys: 16.5, sm: 22, sf: 19, oop: 12, cm: .2, wh: 7.1, cs: null, war: 0, mig: "FRA,ITA,CHE", haz: "" },
      vi: "Monaco", en: "Monaco", cities: "Monte-Carlo,La Condamine,Fontvieille,Monaco-Ville", lang: "fr",
      dish: ["bánh barbajuan nhân rau bina", "barbajuan savory pastries"],
      fest: ["ngày Quốc khánh Monaco (Fête du Prince)", "Monaco National Day"],
      days: [
        { id: "ext_mco_port", a: [12, 80], t: () => EXT.t("Sáng sớm trên bến cảng Hercule, dòng người đi làm bằng tàu từ Pháp và Ý đổ về kín các bậc thang dốc.", "Early at Port Hercule, commuters arriving by train from France and Italy filled the steep hillside stairs.") },
        { id: "ext_mco_track", a: [8, 75], t: () => EXT.t("Hàng rào đường đua dựng dọc phố chính khiến đường đi làm mỗi sáng vòng vèo hơn hẳn trong suốt tháng Năm.", "Race barriers along the main avenue turned your May morning walk into a winding detour.") },
        { id: "ext_mco_sea", a: [15, 85], t: () => EXT.t("Ngồi trên tường đá nhìn ra Địa Trung Hải xanh thẫm, bạn nghe đủ ba thứ tiếng Pháp, Ý và Anh quanh mình.", "Sitting on the stone wall overlooking the Mediterranean, you heard French, Italian, and English blending around you.") }
      ]
    },
    {
      c: { id: "AND", ko: "안도라", p: "hi", nm: "es", rel: "C88,N9,O3", sp: "ski,football", b: 560, pop: 81, le: 84.0, gap: 3.9, u5: 2.9, im: 2.5, ppp: 68200, gi: .31, tfr: 1.13, mmr: 5, urb: 88, agr: 1, hiv: .1, hom: .4, road: 3.2, mal: 0, net: 96, ter: 52, eys: 14.5, sm: 24, sf: 20, oop: 16, cm: .3, wh: 6.9, cs: null, war: 0, mig: "ESP,FRA,PRT", haz: "S" },
      vi: "Andorra", en: "Andorra", cities: "Andorra la Vella,Escaldes-Engordany,Encamp,Sant Julià de Lòria", lang: "ca,es,fr",
      dish: ["món hầm escudella vùng Pyrenees", "Pyrenean escudella stew"],
      fest: ["lễ Đức Mẹ Meritxell", "Our Lady of Meritxell Day"],
      days: [
        { id: "ext_and_pass", a: [14, 75], t: () => EXT.t("Tuyết đầu mùa phủ trắng đèo Envalira; xe tải chở hàng từ Tây Ban Nha và Pháp nối đuôi nhau chậm rãi qua thung lũng.", "First snow blanketed the Envalira pass; supply trucks from Spain and France crept slowly through the valley.") },
        { id: "ext_and_ski", a: [16, 65], t: () => EXT.t("Vào mùa trượt tuyết, thị trấn nhỏ đông gấp nhiều lần dân số thật, quán xá sáng đèn tới tận khuya.", "During ski season, the small mountain town swelled to several times its population, shops lit late into the night.") },
        { id: "ext_and_val", a: [7, 80], t: () => EXT.t("Cuối tuần bạn đi bộ theo lối đá cổ lên hồ băng trên núi, nơi không còn tiếng còi xe từ thung lũng.", "On the weekend you hiked an old stone trail up to a glacial tarn, far above the valley traffic.") }
      ]
    },
    {
      c: { id: "LIE", ko: "리히텐슈타인", p: "hi", nm: "de", rel: "C81,N12,M5,O2", sp: "ski,football", b: 360, pop: 40, le: 83.6, gap: 3.8, u5: 2.4, im: 2.0, ppp: 155000, gi: .30, tfr: 1.45, mmr: 4, urb: 15, agr: 1, hiv: .1, hom: .4, road: 2.5, mal: 0, net: 99, ter: 48, eys: 15.5, sm: 19, sf: 15, oop: 18, cm: .2, wh: 7.2, cs: null, war: 0, mig: "CHE,AUT,DEU", haz: "F" },
      vi: "Liechtenstein", en: "Liechtenstein", cities: "Vaduz,Schaan,Triesen,Balzers", lang: "de",
      dish: ["mì phô mai Käsknöpfle", "Käsknöpfle cheese noodles"],
      fest: ["Quốc khánh 15 tháng 8 tại Lâu đài Vaduz", "August 15 National Day at Vaduz Castle"],
      days: [
        { id: "ext_lie_rhine", a: [15, 75], t: () => EXT.t("Mỗi sáng dòng người từ Thụy Sĩ và Áo vượt cầu sông Rhine sang công quốc làm việc rồi trở về khi chiều xuống.", "Every morning commuters crossed the Rhine bridges from Switzerland and Austria into the principality and returned at dusk.") },
        { id: "ext_lie_vine", a: [10, 80], t: () => EXT.t("Mùa thu hoạch nho sườn đồi Vaduz, cả xóm cùng ra vườn cắt những chùm nho chín mọng nắng núi.", "During the Vaduz hillside grape harvest, neighbors gathered to clip ripe clusters warmed by the Alpine sun.") },
        { id: "ext_lie_alp", a: [8, 70], t: () => EXT.t("Đàn bò đeo chuông đồng được lùa từ đồng cỏ mùa hè trên núi cao xuống thung lũng trong ngày hội cuối thu.", "Cows wearing bronze bells descended from the high Alpine pastures back to the valley floor.") }
      ]
    },
    {
      c: { id: "SMR", ko: "산마리노", p: "hi", nm: "it", rel: "C91,N7,O2", sp: "football,cycling", b: 220, pop: 34, le: 85.7, gap: 3.6, u5: 2.1, im: 1.8, ppp: 72500, gi: .29, tfr: 1.15, mmr: 4, urb: 97, agr: 1, hiv: .1, hom: .3, road: 2.9, mal: 0, net: 91, ter: 58, eys: 15.2, sm: 21, sf: 17, oop: 17, cm: .3, wh: 6.9, cs: null, war: 0, mig: "ITA,CHE,DEU", haz: "Q" },
      vi: "San Marino", en: "San Marino", cities: "San Marino,Serravalle,Borgo Maggiore,Domagnano", lang: "it",
      dish: ["bánh mì dẹt piadina và bánh Torta Tre Monti", "piadina flatbread and Torta Tre Monti"],
      fest: ["lễ thành lập Cộng hòa ngày 3 tháng 9", "Feast of San Marino (September 3)"],
      days: [
        { id: "ext_smr_titano", a: [8, 85], t: () => EXT.t("Từ sườn núi Titano, bạn nhìn xuống biển mây phủ kín vùng đồng bằng Ý phía dưới vào sáng sớm.", "From the slopes of Mount Titano, you watched morning clouds blanket the Italian plains below.") },
        { id: "ext_smr_cap", a: [14, 80], t: () => EXT.t("Cứ mỗi sáu tháng, lễ nhậm chức của hai vị Chấp chính lại diễn ra trang trọng trên quảng trường đá cổ.", "Every six months, the investiture of the two Captains Regent unfolded across the ancient stone square.") },
        { id: "ext_smr_cable", a: [10, 75], t: () => EXT.t("Bạn đi cáp treo từ Borgo Maggiore lên phố cổ mua bánh mì mới ra lò rồi ngắm bờ biển Adriatic xa tít.", "You rode the cable car from Borgo Maggiore up to the old town for fresh bread and a distant glimpse of the Adriatic.") }
      ]
    },
    {
      c: { id: "VAT", ko: "바티칸 시국", p: "hi", nm: "it", rel: "C100", sp: "football", b: 12, pop: 1, le: 84.5, gap: 3.5, u5: 2.0, im: 1.7, ppp: 65000, gi: .28, tfr: 1.2, mmr: 4, urb: 100, agr: 0, hiv: .1, hom: 0, road: 1.0, mal: 0, net: 95, ter: 80, eys: 16.5, sm: 14, sf: 10, oop: 10, cm: .1, wh: 6.8, cs: null, war: 0, mig: "ITA,CHE,FRA", haz: "" },
      vi: "Vatican", en: "Vatican City", cities: "Thành Vatican", lang: "it,la",
      dish: ["mì pasta kiểu La Mã", "Roman pasta"],
      fest: ["lễ Thánh Phêrô và Phaolô", "Feast of Saints Peter and Paul"],
      days: [
        { id: "ext_vat_sq", a: [8, 85], t: () => EXT.t("Sáng Chủ nhật, tiếng chuông vương cung thánh đường vang rền trên quảng trường chật kín người hành hương từ khắp năm châu.", "On Sunday morning, basilica bells echoed across the square packed with pilgrims from every continent.") },
        { id: "ext_vat_arch", a: [18, 80], t: () => EXT.t("Sau giờ đóng cửa bảo tàng, dãy hành lang tranh cổ trở nên yên ắng đến mức nghe rõ từng bước chân trên sàn cẩm thạch.", "After museum closing hours, the painted galleries fell so quiet every footstep echoed on the marble floor.") },
        { id: "ext_vat_post", a: [10, 80], t: () => EXT.t("Bạn ghé bưu điện nhỏ trong thành gửi tấm bưu thiếp có dấu tem riêng đi nửa vòng Trái Đất.", "You stopped by the tiny post office inside the walls to mail a postcard bearing its own stamps halfway around the world.") }
      ]
    },
    {
      c: { id: "GRL", ko: "그린란드", p: "hi", nm: "nd", rel: "C95,N4,O1", sp: "football,handball", b: 810, pop: 57, le: 71.8, gap: 4.5, u5: 13.5, im: 11.2, ppp: 58000, gi: .34, tfr: 1.82, mmr: 12, urb: 88, agr: 6, hiv: .1, hom: 5.2, road: 4.5, mal: 0, net: 92, ter: 28, eys: 13.8, sm: 52, sf: 48, oop: 11, cm: 1, wh: 6.3, cs: null, war: 0, mig: "DNK,ISL,NOR", haz: "S" },
      vi: "Greenland", en: "Greenland", cities: "Nuuk,Sisimiut,Ilulissat,Qaqortoq", lang: "kl,da",
      dish: ["súp hải sản và thịt tuần lộc suaasat", "suaasat traditional soup"],
      fest: ["Ngày Quốc khánh Greenland 21 tháng 6", "Ullortuneq (Greenland National Day, June 21)"],
      days: [
        { id: "ext_grl_ice", a: [8, 80], t: () => EXT.t("Ngoài vịnh hẹp Ilulissat, những tảng băng khổng lồ trôi lặng lẽ dưới ánh nắng thấp ngang chân trời.", "Out in the Ilulissat fjord, towering icebergs drifted quietly beneath a low Arctic sun.") },
        { id: "ext_grl_boat", a: [12, 75], t: () => EXT.t("Không có đường bộ nối giữa các thị trấn; chuyến thăm họ hàng của bạn phải đi bằng tàu ven biển hoặc trực thăng.", "With no roads connecting towns, visiting relatives meant traveling by coastal ferry or helicopter.") },
        { id: "ext_grl_sun", a: [6, 85], t: () => EXT.t("Sau nhiều tuần đêm cực, cả thị trấn rủ nhau lên sườn đồi đón tia nắng đầu tiên của năm mới.", "After weeks of polar night, the whole town climbed the ridge to greet the first sunrise of the year.") }
      ]
    },
    {
      c: { id: "FRO", ko: "페로 제도", p: "hi", nm: "nd", rel: "C88,N10,O2", sp: "football,handball", b: 640, pop: 55, le: 83.4, gap: 4.0, u5: 2.8, im: 2.4, ppp: 68000, gi: .25, tfr: 2.02, mmr: 4, urb: 43, agr: 9, hiv: .1, hom: .3, road: 2.8, mal: 0, net: 98, ter: 52, eys: 16.0, sm: 22, sf: 19, oop: 12, cm: .3, wh: 7.2, cs: null, war: 0, mig: "DNK,NOR,ISL", haz: "S" },
      vi: "Quần đảo Faroe", en: "Faroe Islands", cities: "Tórshavn,Klaksvík,Runavík,Tvøroyri", lang: "fo,da",
      dish: ["thịt cừu phơi gió ræst", "wind-dried ræst lamb"],
      fest: ["lễ hội Ólavsøka cuối tháng 7", "Ólavsøka national festival"],
      days: [
        { id: "ext_fro_tun", a: [14, 80], t: () => EXT.t("Chuyến xe chạy xuyên đường hầm dưới đáy biển nối hai hòn đảo, nơi trước kia phải chờ phà giữa sóng dữ.", "You drove through the undersea tunnel linking two islands where ferries once waited out Atlantic gales.") },
        { id: "ext_fro_sheep", a: [7, 80], t: () => EXT.t("Sương mù Đại Tây Dương tràn qua mái nhà phủ cỏ xanh; trên triền dốc có nhiều cừu hơn cả người.", "Atlantic fog rolled over turf-roofed houses; on the green cliffs, sheep outnumbered people.") },
        { id: "ext_fro_row", a: [10, 70], t: () => EXT.t("Ngày hội Ólavsøka, cả bến cảng hò reo theo những chiếc thuyền gỗ chèo tay rẽ sóng về đích.", "At Ólavsøka, the whole harbor cheered as traditional wooden rowing boats surged toward the finish line.") }
      ]
    },

    // === SOUTHEAST ASIA & INDIAN OCEAN (3) ===
    {
      c: { id: "BRN", ko: "브루나이", p: "hi", nm: "ms:64,zh:24,hi:12", rel: "M81,B7,C7,O5", sp: "football,badminton", b: 6250, pop: 459, le: 75.4, gap: 4.3, u5: 10.8, im: 9.2, ppp: 86400, gi: .35, tfr: 1.74, mmr: 44, urb: 79, agr: 2, hiv: .1, hom: .5, road: 7.2, mal: 0, net: 98, ter: 32, eys: 14.0, sm: 31, sf: 3, oop: 6, cm: 2, wh: 6.4, cs: null, war: 0, mig: "MYS,SGP,GBR,AUS", haz: "F" },
      vi: "Brunei", en: "Brunei", cities: "Bandar Seri Begawan,Kuala Belait,Seria,Tutong", lang: "ms,en",
      dish: ["món bột cọ ambuyat chấm mắm cacah", "ambuyat sago with cacah dip"],
      fest: ["lễ Hari Raya Aidilfitri mở cửa nhà", "Hari Raya open-house celebrations"],
      days: [
        { id: "ext_brn_kampong", a: [6, 85], t: () => EXT.t("Bạn bước lên xuồng gỗ từ bến cầu ván làng nổi Kampong Ayer sang bờ bên kia giữa tiếng nước vỗ nhẹ.", "You hopped onto a wooden water taxi from the stilts of Kampong Ayer across the river.") },
        { id: "ext_brn_med", a: [15, 80], t: () => EXT.t("Khám bệnh ở bệnh viện công chỉ tốn một khoản tượng trưng nhờ nguồn ngân sách dầu khí của vương quốc.", "A public hospital visit cost only a symbolic fee, backed by the sultanate's oil-funded healthcare.") },
        { id: "ext_brn_rain", a: [8, 75], t: () => EXT.t("Chiều mưa rào rừng mưa nhiệt đới Borneo đổ xuống rào rào, khu chợ đêm Gadong vẫn thơm lừng mùi cá nướng.", "A Borneo downpour drummed on the roofs while the Gadong night market still smelled of grilled fish.") }
      ]
    },
    {
      c: { id: "SYC", ko: "세이셸", p: "ssa", nm: "re:85,fr:10,km:5", rel: "C89,H5,M2,O4", sp: "football,volleyball", b: 1620, pop: 130, le: 73.9, gap: 7.5, u5: 13.8, im: 11.9, ppp: 32800, gi: .32, tfr: 2.02, mmr: 35, urb: 59, agr: 4, hiv: .8, hom: 4.5, road: 10.5, mal: 0, net: 87, ter: 20, eys: 13.9, sm: 33, sf: 9, oop: 11, cm: 4, wh: 6.1, cs: null, war: 0, mig: "GBR,FRA,AUS", haz: "SF" },
      vi: "Seychelles", en: "Seychelles", cities: "Victoria,Anse Boileau,Beau Vallon,Takamaka", lang: "crs,en,fr",
      dish: ["cà ri cá dừa kiểu Creole", "Creole coconut fish curry"],
      fest: ["lễ hội Văn hóa Creole (Festival Kreol)", "Festival Kreol"],
      days: [
        { id: "ext_syc_reef", a: [10, 75], t: () => EXT.t("Cả cộng đồng ven biển tham gia ngày làm sạch bãi đẻ của rùa biển và kiểm tra khu bảo tồn rạn san hô.", "Neighbors joined the coastal clean-up to protect sea-turtle nesting beaches and the coral sanctuary.") },
        { id: "ext_syc_mkt", a: [8, 80], t: () => EXT.t("Sáng thứ Bảy ở chợ Victoria, tiếng Creole rộn ràng bên sạp cá ngừ tươi và quế hồi thơm nồng.", "Saturday morning at Victoria Market buzzed with Seychellois Creole over fresh tuna and cinnamon stalls.") },
        { id: "ext_syc_coco", a: [12, 75], t: () => EXT.t("Con đường quanh đảo uốn lượn giữa những tảng đá hoa cương khổng lồ và rừng dừa biển xanh rì.", "The island road wound between giant granite boulders and deep green sea-coconut groves.") }
      ]
    },
    {
      c: { id: "STP", ko: "상투메 프린시페", p: "ssa", nm: "pt", rel: "C82,N13,O5", sp: "football", b: 6400, pop: 235, le: 69.5, gap: 4.8, u5: 15.6, im: 12.2, ppp: 5850, gi: .40, tfr: 3.65, mmr: 146, urb: 77, agr: 20, hiv: .5, hom: 3.3, road: 14.0, mal: 12, net: 57, ter: 15, eys: 12.7, sm: 10, sf: 2, oop: 16, cm: 27, wh: 5.0, cs: null, war: 0, mig: "PRT,AGO,GAB", haz: "F" },
      vi: "São Tomé và Príncipe", en: "São Tomé and Príncipe", cities: "São Tomé,Santo Amaro,Neves,Santo António", lang: "pt",
      dish: ["món hầm cá lá xanh calulu", "calulu fish and greens stew"],
      fest: ["ngày lễ kịch đường phố Tchiloli", "Tchiloli street theatre festival"],
      days: [
        { id: "ext_stp_cocoa", a: [10, 75], t: () => EXT.t("Mùa phơi hạt ca cao trên sân gỗ cũ của đồn điền roça, mùi sô-cô-la lên men quyện trong gió biển vịnh Guinea.", "During cocoa-drying season on the old roça decks, the scent of fermented beans drifted on the Gulf of Guinea breeze.") },
        { id: "ext_stp_tchi", a: [8, 80], t: () => EXT.t("Buổi diễn Tchiloli ngoài sân làng kéo dài hàng giờ, kết hợp sáo, trống và những bộ trang phục rực rỡ.", "A Tchiloli open-air play ran for hours in the village square with flutes, drums, and vivid costumes.") },
        { id: "ext_stp_eq", a: [12, 70], t: () => EXT.t("Nhịp sống ở đảo chậm rãi theo câu cửa miệng 'leve-leve' — không vội vàng giữa cơn mưa xích đạo.", "Island life moved to the rhythm of 'leve-leve' — unhurried beneath the equatorial rain.") }
      ]
    },

    // === CARIBBEAN & CENTRAL AMERICA (9) ===
    {
      c: { id: "BHS", ko: "바하마", p: "hi", nm: "en", rel: "C91,N6,O3", sp: "running,basketball", b: 4650, pop: 401, le: 74.6, gap: 6.4, u5: 12.2, im: 10.4, ppp: 36500, gi: .41, tfr: 1.38, mmr: 77, urb: 84, agr: 3, hiv: 1.4, hom: 26.5, road: 13.5, mal: 0, net: 94, ter: 24, eys: 12.9, sm: 18, sf: 4, oop: 26, cm: 8, wh: 6.0, cs: null, war: 0, mig: "USA,CAN,GBR", haz: "SF" },
      vi: "Bahamas", en: "Bahamas", cities: "Nassau,Freeport,West End,Coopers Town", lang: "en",
      dish: ["salad ốc xà cừ tươi (conch salad)", "fresh conch salad"],
      fest: ["diễu hành Junkanoo rạng sáng", "Junkanoo parade"],
      days: [
        { id: "ext_bhs_junk", a: [7, 80], t: () => EXT.t("Tiếng chuông bò và trống da dê vang dội phố Bay suốt rạng sáng trong đoàn diễu hành Junkanoo rực rỡ.", "Cowbells and goatskin drums thundered down Bay Street before dawn in the Junkanoo parade.") },
        { id: "ext_bhs_storm", a: [12, 80], t: () => EXT.t("Đầu mùa bão Đại Tây Dương, cả nhà kiểm tra ván chống bão, tích nước ngọt và nghe đài dự báo từng giờ.", "At the start of hurricane season, the family checked storm shutters, stored water, and followed hourly radio tracks.") },
        { id: "ext_bhs_quay", a: [15, 75], t: () => EXT.t("Chiều muộn bên cầu cảng, người dân quây quanh quầy ốc xà cừ tươi vừa vớt từ vùng nước xanh ngọc.", "At dusk by the wharf, locals gathered around a stand slicing fresh conch straight from turquoise water.") }
      ]
    },
    {
      c: { id: "BRB", ko: "바베이도스", p: "hi", nm: "en", rel: "C76,N20,O4", sp: "cricket,running", b: 3050, pop: 282, le: 76.2, gap: 4.9, u5: 11.4, im: 10.1, ppp: 20600, gi: .34, tfr: 1.71, mmr: 39, urb: 31, agr: 3, hiv: 1.3, hom: 12.8, road: 8.6, mal: 0, net: 86, ter: 65, eys: 16.5, sm: 14, sf: 3, oop: 38, cm: 7, wh: 6.1, cs: null, war: 0, mig: "GBR,USA,CAN", haz: "SF" },
      vi: "Barbados", en: "Barbados", cities: "Bridgetown,Speightstown,Oistins,Holetown", lang: "en",
      dish: ["bột ngô cou-cou ăn kèm cá chuồn", "cou-cou and flying fish"],
      fest: ["lễ hội mùa mía Crop Over", "Crop Over harvest festival"],
      days: [
        { id: "ext_brb_oistins", a: [10, 80], t: () => EXT.t("Tối thứ Sáu ở làng chài Oistins, khói cá nướng bay nghi ngút xen lẫn tiếng nhạc Calypso và bàn cờ domino.", "Friday night at Oistins Fish Fry filled the air with grilled fish, Calypso music, and clacking dominoes.") },
        { id: "ext_brb_cric", a: [8, 75], t: () => EXT.t("Trên bãi cỏ ven biển, đám trẻ chơi cricket từ chiều tới khi đèn đường bật sáng.", "On the seaside pasture, kids played cricket until the streetlights flickered on.") },
        { id: "ext_brb_crop", a: [14, 75], t: () => EXT.t("Mùa lễ Crop Over kết thúc vụ mía, giai điệu soca và calypso rộn vang khắp ngõ nhỏ Bridgetown.", "Crop Over marked the end of sugar harvest, filling Bridgetown's lanes with soca and calypso.") }
      ]
    },
    {
      c: { id: "BLZ", ko: "벨리즈", p: "lac", nm: "en:58,es:42", rel: "C74,N18,O8", sp: "football,basketball", b: 7400, pop: 417, le: 73.6, gap: 5.5, u5: 10.6, im: 9.1, ppp: 13800, gi: .49, tfr: 2.01, mmr: 49, urb: 47, agr: 16, hiv: 1.3, hom: 25.4, road: 19.2, mal: .05, net: 70, ter: 25, eys: 13.0, sm: 16, sf: 3, oop: 23, cm: 34, wh: 5.9, cs: null, war: 0, mig: "USA,MEX,GTM", haz: "SF" },
      vi: "Belize", en: "Belize", cities: "Belize City,San Ignacio,Belmopan,Orange Walk", lang: "en,es",
      dish: ["cơm đậu đỏ nước cốt dừa (rice and beans)", "Belizean rice and beans"],
      fest: ["Ngày Định cư Garifuna 19 tháng 11", "Garifuna Settlement Day"],
      days: [
        { id: "ext_blz_reef", a: [10, 75], t: () => EXT.t("Ngoài khơi rạn san hô Belize dài thứ hai thế giới, thuyền ngư dân chia nhau khu vực đánh bắt có giới hạn mùa.", "Out along the Belize Barrier Reef, fishing boats respected seasonal sanctuary zones to let conch and lobster recover.") },
        { id: "ext_blz_gar", a: [8, 80], t: () => EXT.t("Ngày 19 tháng 11, tiếng trống Punta của cộng đồng Garifuna vang dọc bãi biển từ lúc mặt trời mọc.", "On November 19, Garifuna Punta drums echoed along the shore from sunrise.") },
        { id: "ext_blz_ruin", a: [10, 70], t: () => EXT.t("Chuyến tham quan trường học đưa bạn qua rừng rậm đến những kim tự tháp đá Maya cổ phủ đầy rêu xanh.", "A school trip carried you through rainforest trails to moss-covered Maya stone temples.") }
      ]
    },
    {
      c: { id: "ATG", ko: "앤티가 바부다", p: "hi", nm: "en", rel: "C82,N12,O6", sp: "cricket,football", b: 1120, pop: 94, le: 77.6, gap: 5.3, u5: 6.2, im: 5.2, ppp: 31200, gi: .40, tfr: 1.58, mmr: 35, urb: 24, agr: 3, hiv: .9, hom: 10.5, road: 8.5, mal: 0, net: 91, ter: 25, eys: 14.5, sm: 12, sf: 3, oop: 29, cm: 6, wh: 6.1, cs: null, war: 0, mig: "USA,GBR,CAN", haz: "SD" },
      vi: "Antigua và Barbuda", en: "Antigua and Barbuda", cities: "St. John's,All Saints,Liberta,Codrington", lang: "en",
      dish: ["bột ngô fungie và canh rau pepperpot", "fungie and pepperpot"],
      fest: ["Tuần lễ Thuyền buồm Antigua & Carnival", "Antigua Sailing Week & Carnival"],
      days: [
        { id: "ext_atg_sail", a: [12, 75], t: () => EXT.t("Bến cảng English Harbour trắng xóa cánh buồm khi thợ đóng tàu và thủy thủ địa phương bận rộn suốt tuần lễ đua thuyền.", "English Harbour filled with white sails as local boatwrights and crews worked through Sailing Week.") },
        { id: "ext_atg_rain", a: [8, 80], t: () => EXT.t("Mùa khô kéo dài trên đảo, cả xóm kiểm tra bể chứa nước mưa và nhà máy khử mặn ven biển.", "During the dry spell, neighbors checked rainwater cisterns and waited on coastal desalination deliveries.") },
        { id: "ext_atg_steel", a: [10, 70], t: () => EXT.t("Tiếng trống thép steelpan tập dượt vang ra từ sân nhà văn hóa suốt những tối mùa hè.", "Steelpan rehearsals rang out from the community yard through warm summer evenings.") }
      ]
    },
    {
      c: { id: "DMA", ko: "도미니카 연방", p: "lac", nm: "en", rel: "C88,N8,O4", sp: "cricket,football", b: 860, pop: 66, le: 71.1, gap: 5.8, u5: 32.5, im: 29.0, ppp: 17600, gi: .38, tfr: 1.48, mmr: 42, urb: 72, agr: 14, hiv: .7, hom: 15.0, road: 11.2, mal: 0, net: 83, ter: 22, eys: 13.5, sm: 13, sf: 3, oop: 28, cm: 7, wh: 5.8, cs: null, war: 0, mig: "USA,GBR,CAN,GLP", haz: "SFQ" },
      vi: "Dominica", en: "Dominica", cities: "Roseau,Portsmouth,Marigot,Berekua", lang: "en,fr",
      dish: ["canh lá callaloo và chuối xanh", "callaloo soup and green fig"],
      fest: ["Lễ hội Âm nhạc Creole Thế giới", "World Creole Music Festival"],
      days: [
        { id: "ext_dma_rain", a: [8, 80], t: () => EXT.t("Hòn đảo rừng núi có hàng trăm con sông nhỏ; mỗi cơn mưa lớn lại làm thác nước sườn núi trắng xóa.", "On the Nature Island of hundreds of rivers, every tropical downpour turned the hillside waterfalls white.") },
        { id: "ext_dma_kal", a: [10, 75], t: () => EXT.t("Bạn ghé vùng Kalinago xem nghệ nhân đan giỏ sợi larouma và đóng thuyền độc mộc gỗ gommier.", "You visited the Kalinago territory to watch artisans weave larouma baskets and carve gommier canoes.") },
        { id: "ext_dma_geo", a: [14, 75], t: () => EXT.t("Hơi nước địa nhiệt bốc lên nghi ngút trong thung lũng núi lửa, nơi cả đảo đang trông chờ nguồn điện sạch ổn định.", "Geothermal steam rose from the volcanic valley where the island looked for resilient clean power.") }
      ]
    },
    {
      c: { id: "GRD", ko: "그레나다", p: "lac", nm: "en", rel: "C89,N7,O4", sp: "cricket,running", b: 1620, pop: 117, le: 75.2, gap: 5.4, u5: 15.8, im: 14.0, ppp: 19800, gi: .43, tfr: 1.49, mmr: 25, urb: 37, agr: 11, hiv: .5, hom: 12.2, road: 9.8, mal: 0, net: 78, ter: 50, eys: 17.5, sm: 15, sf: 3, oop: 45, cm: 7, wh: 5.9, cs: null, war: 0, mig: "USA,GBR,CAN,TTO", haz: "SF" },
      vi: "Grenada", en: "Grenada", cities: "St. George's,Gouyave,Grenville,Victoria", lang: "en",
      dish: ["món hầm nồi đất oil down", "oil down one-pot stew"],
      fest: ["lễ hội Spicemas tháng Tám", "Spicemas Carnival"],
      days: [
        { id: "ext_grd_nut", a: [8, 80], t: () => EXT.t("Khắp thị trấn Gouyave thoang thoảng mùi hạt nhục đậu khấu và quế phơi nắng sau vụ thu hoạch.", "All across Gouyave, the warm scent of sun-dried nutmeg and cinnamon drifted from the spice stations.") },
        { id: "ext_grd_oil", a: [10, 75], t: () => EXT.t("Cả xóm nấu một nồi oil down lớn bằng nước cốt dừa, sa kê và nghệ vàng trên bếp củi bên bờ biển.", "Neighbors cooked a big pot of oil down with breadfruit, coconut milk, and turmeric over a seaside fire.") },
        { id: "ext_grd_run", a: [12, 70], t: () => EXT.t("Cả trường reo hò khi vận động viên chạy 400m của hòn đảo nhỏ giành huy chương trên đấu trường thế giới.", "The whole school cheered as a sprinter from the tiny spice island won a medal on the world stage.") }
      ]
    },
    {
      c: { id: "KNA", ko: "세인트키츠 네비스", p: "hi", nm: "en", rel: "C87,N9,O4", sp: "cricket,running", b: 560, pop: 47, le: 72.1, gap: 6.6, u5: 14.2, im: 12.1, ppp: 34500, gi: .39, tfr: 1.50, mmr: 36, urb: 31, agr: 4, hiv: .8, hom: 28.0, road: 9.5, mal: 0, net: 84, ter: 45, eys: 15.0, sm: 13, sf: 3, oop: 34, cm: 7, wh: 6.0, cs: null, war: 0, mig: "USA,GBR,CAN", haz: "SF" },
      vi: "Saint Kitts và Nevis", en: "Saint Kitts and Nevis", cities: "Basseterre,Charlestown,Sandy Point,Cayon", lang: "en",
      dish: ["cá muối hầm và bánh dừa (stewed saltfish)", "stewed saltfish and coconut dumplings"],
      fest: ["lễ hội Sugar Mas cuối năm", "Sugar Mas Carnival"],
      days: [
        { id: "ext_kna_ferry", a: [10, 80], t: () => EXT.t("Chuyến phà vượt eo biển Narrows nối Saint Kitts sang Nevis chỉ mất chưa đầy một giờ giữa làn gió mậu dịch.", "The ferry across the Narrows between Saint Kitts and Nevis took under an hour in the trade winds.") },
        { id: "ext_kna_rail", a: [8, 75], t: () => EXT.t("Đoàn tàu nhỏ chạy trên đường ray chở mía cũ vòng quanh chân núi lửa phủ xanh rì.", "The little train rolled along the old sugarcane track looping around the green volcanic peak.") },
        { id: "ext_kna_mas", a: [12, 70], t: () => EXT.t("Cuối tháng Mười Hai, những nghệ sĩ đi cà kheo Moko Jumbie nhảy múa cao vút qua quảng trường Basseterre.", "In late December, Moko Jumbie stilt-walkers danced towering above Basseterre's Circus square.") }
      ]
    },
    {
      c: { id: "LCA", ko: "세인트루시아", p: "lac", nm: "en", rel: "C89,N7,O4", sp: "cricket,football", b: 2050, pop: 180, le: 72.7, gap: 6.6, u5: 22.8, im: 20.1, ppp: 24800, gi: .44, tfr: 1.38, mmr: 52, urb: 19, agr: 10, hiv: .7, hom: 34.0, road: 14.5, mal: 0, net: 78, ter: 18, eys: 13.0, sm: 17, sf: 4, oop: 44, cm: 8, wh: 5.9, cs: null, war: 0, mig: "USA,GBR,CAN,MTQ", haz: "SF" },
      vi: "Saint Lucia", en: "Saint Lucia", cities: "Castries,Gros Islet,Vieux Fort,Soufrière", lang: "en,acf",
      dish: ["chuối xanh luộc và cá muối (green fig & saltfish)", "green fig and saltfish"],
      fest: ["Ngày Di sản Creole Jounen Kwéyòl", "Jounen Kwéyòl (Creole Day)"],
      days: [
        { id: "ext_lca_piton", a: [8, 80], t: () => EXT.t("Hai đỉnh núi lửa sinh đôi Pitons hiện rõ trong ánh hoàng hôn cam rực nhìn từ vịnh Soufrière.", "The twin Pitons stood silhouetted against a fiery orange sunset over Soufrière Bay.") },
        { id: "ext_lca_kwey", a: [10, 75], t: () => EXT.t("Ngày Jounen Kwéyòl cuối tháng Mười, người lớn mặc váy kẻ madras kể chuyện dân gian bằng tiếng Kwéyòl.", "On Jounen Kwéyòl in late October, elders in madras plaid told folk stories in Kwéyòl.") },
        { id: "ext_lca_gros", a: [16, 65], t: () => EXT.t("Tối thứ Sáu ở phố Gros Islet, loa thùng mở nhạc reggae và calypso nối dài ra tận bờ biển.", "Friday night in Gros Islet filled the street with reggae and calypso speakers all the way to the sea.") }
      ]
    },
    {
      c: { id: "VCT", ko: "세인트빈센트 그레나딘", p: "lac", nm: "en", rel: "C85,N10,O5", sp: "cricket,netball", b: 1280, pop: 101, le: 71.2, gap: 5.4, u5: 13.9, im: 12.1, ppp: 19400, gi: .40, tfr: 1.77, mmr: 48, urb: 54, agr: 13, hiv: .8, hom: 36.0, road: 10.2, mal: 0, net: 84, ter: 23, eys: 14.5, sm: 16, sf: 3, oop: 26, cm: 8, wh: 5.8, cs: null, war: 0, mig: "USA,GBR,CAN,TTO", haz: "SQF" },
      vi: "Saint Vincent và Grenadines", en: "Saint Vincent and the Grenadines", cities: "Kingstown,Georgetown,Byera,Port Elizabeth", lang: "en",
      dish: ["sa kê nướng ăn kèm cá chiên (roasted breadfruit & jackfish)", "roasted breadfruit and jackfish"],
      fest: ["lễ hội Vincy Mas mùa hè", "Vincy Mas Carnival"],
      days: [
        { id: "ext_vct_ash", a: [8, 80], t: () => EXT.t("Nhìn lên đỉnh La Soufrière mây phủ, người lớn vẫn nhắc nhau cách sơ tán đường biển an toàn khi núi thức giấc.", "Looking up at cloud-wrapped La Soufrière, elders reminded everyone of the coastal evacuation routes.") },
        { id: "ext_vct_gren", a: [12, 75], t: () => EXT.t("Tàu thư và chở hàng lướt qua chuỗi đảo nhỏ Grenadines, mang rau củ từ đảo chính ra các đảo san hô.", "The mail boat hopped across the Grenadines, carrying fresh produce from the main island to the coral cays.") },
        { id: "ext_vct_nine", a: [6, 75], t: () => EXT.t("Chín buổi sáng trước Giáng sinh (Nine Mornings), cả thị trấn thức dậy từ 4 giờ sáng đi bơi biển và nghe nhạc.", "For Nine Mornings before Christmas, the whole town woke at 4 a.m. for sea baths and street music.") }
      ]
    },

    // === OCEANIA / PACIFIC ISLANDS (12: 9 UN + 3 Territories) ===
    {
      c: { id: "WSM", ko: "사모아", p: "eap", nm: "fj", rel: "C98,O2", sp: "rugby,netball", b: 5650, pop: 218, le: 71.7, gap: 3.4, u5: 16.5, im: 14.0, ppp: 6900, gi: .39, tfr: 3.83, mmr: 59, urb: 18, agr: 28, hiv: .1, hom: 3.2, road: 11.8, mal: 0, net: 75, ter: 17, eys: 12.7, sm: 34, sf: 14, oop: 11, cm: 7, wh: 5.6, cs: null, war: 0, mig: "NZL,AUS,USA", haz: "SQF" },
      vi: "Samoa", en: "Samoa", cities: "Apia,Vaitele,Faleasiu,Salelologa", lang: "sm,en",
      dish: ["cá sống trộn nước cốt dừa oka i'a", "oka i'a raw fish in coconut cream"],
      fest: ["lễ hội Teuila đầu tháng Chín", "Teuila Festival"],
      days: [
        { id: "ext_wsm_umu", a: [6, 85], t: () => EXT.t("Sáng Chủ nhật, cả đại gia đình nhóm lò đá nóng umu nướng khoai môn, cá và lá palusami thơm lừng khắp xóm.", "On Sunday morning, the extended family fired the umu earth oven to bake taro, fish, and palusami.") },
        { id: "ext_wsm_fale", a: [8, 80], t: () => EXT.t("Buổi tối gió biển thổi lồng lộng qua ngôi nhà fale không tường, tiếng hát hợp xướng ngân vang từ nhà thờ làng.", "Evening sea breeze swept through the open-sided fale while choir hymns floated from the village church.") },
        { id: "ext_wsm_rse", a: [19, 55], t: () => EXT.t("Một người anh họ chuẩn bị bay sang New Zealand làm nông thời vụ sáu tháng để gửi tiền về sửa mái nhà.", "A cousin packed for six months of seasonal orchard work in New Zealand to send money home for a new roof.") }
      ]
    },
    {
      c: { id: "VUT", ko: "바누아투", p: "eap", nm: "sb", rel: "C93,F4,O3", sp: "football,rugby", b: 9200, pop: 328, le: 71.5, gap: 4.1, u5: 22.8, im: 19.2, ppp: 3450, gi: .32, tfr: 3.60, mmr: 94, urb: 26, agr: 54, hiv: .1, hom: 2.1, road: 14.0, mal: 22, net: 69, ter: 12, eys: 11.8, sm: 32, sf: 5, oop: 9, cm: 21, wh: 5.7, cs: null, war: 0, mig: "AUS,NZL,NCL", haz: "SQF" },
      vi: "Vanuatu", en: "Vanuatu", cities: "Port Vila,Luganville,Norsup,Lenakel", lang: "bi,en,fr",
      dish: ["bánh sắn khoai môn hấp lá laplap", "laplap root-crop pudding"],
      fest: ["lễ hội văn hóa Kastom & nhảy đất Naghol", "Kastom & Naghol cultural season"],
      days: [
        { id: "ext_vut_kava", a: [18, 80], t: () => EXT.t("Hoàng hôn buông xuống, người dân quây quần quanh bát nước rễ kava trong nakamal yên tĩnh để bàn chuyện làng.", "At dusk, villagers gathered around a bowl of kava in the quiet nakamal to talk over community matters.") },
        { id: "ext_vut_sand", a: [7, 75], t: () => EXT.t("Ông già dùng ngón tay vẽ một đường liền nét trên cát mịn kể lại câu chuyện tổ tiên không hề nhấc tay.", "An elder drew a continuous sand-drawing pattern without lifting his finger, narrating an ancestral story.") },
        { id: "ext_vut_cyc", a: [10, 80], t: () => EXT.t("Bão nhiệt đới đi qua làm đổ rạp vườn chuối; ngay sáng hôm sau cả bản đã cùng nhau lợp lại mái trường học.", "A cyclone flattened banana groves; by the next morning the whole village was already re-roofing the school.") }
      ]
    },
    {
      c: { id: "TON", ko: "통가", p: "eap", nm: "fj", rel: "C97,O3", sp: "rugby,netball", b: 2280, pop: 104, le: 72.9, gap: 4.5, u5: 11.4, im: 9.8, ppp: 7200, gi: .27, tfr: 3.12, mmr: 126, urb: 23, agr: 26, hiv: .1, hom: 1.5, road: 13.0, mal: 0, net: 75, ter: 19, eys: 15.8, sm: 44, sf: 16, oop: 11, cm: 6, wh: 5.7, cs: null, war: 0, mig: "NZL,AUS,USA", haz: "SQF" },
      vi: "Tonga", en: "Tonga", cities: "Nukuʻalofa,Neiafu,Haveluloto,Pangai", lang: "to,en",
      dish: ["thịt bò lá khoai môn lu pulu", "lu pulu taro-leaf bake"],
      fest: ["lễ hội Heilala tháng Bảy", "Heilala Festival"],
      days: [
        { id: "ext_ton_sun", a: [6, 85], t: () => EXT.t("Ngày Chủ nhật ở Tonga hoàn toàn yên tĩnh — mọi cửa hàng đóng cửa, chỉ còn tiếng chuông nhà thờ và bữa cơm gia đình.", "Sunday in Tonga was completely still — every shop closed, leaving only church bells and family feasts.") },
        { id: "ext_ton_tapa", a: [10, 80], t: () => EXT.t("Tiếng chày gỗ đập vỏ cây dâu tằm làm vải tapa vang đều khắp sân trong buổi tụ họp của phụ nữ trong làng.", "Wooden mallets beat mulberry bark into tapa cloth in steady rhythm across the village courtyard.") },
        { id: "ext_ton_rug", a: [8, 70], t: () => EXT.t("Khi đội tuyển rugby quốc gia ra sân, cả phố treo cờ đỏ rực và cổ vũ đến khản giọng.", "When the national rugby team took the field, red flags lined every street and cheers echoed into the night.") }
      ]
    },
    {
      c: { id: "KIR", ko: "키리바시", p: "eap", nm: "sb", rel: "C96,O4", sp: "football,volleyball", b: 3650, pop: 135, le: 66.5, gap: 4.1, u5: 44.5, im: 35.8, ppp: 3450, gi: .28, tfr: 3.15, mmr: 76, urb: 58, agr: 24, hiv: .1, hom: 2.0, road: 8.0, mal: 0, net: 54, ter: 10, eys: 11.8, sm: 52, sf: 24, oop: 1, cm: 18, wh: 5.4, cs: null, war: 0, mig: "FJI,NZL,AUS", haz: "FD" },
      vi: "Kiribati", en: "Kiribati", cities: "South Tarawa,Betio,Bikenibeu,Bairiki", lang: "gil,en",
      dish: ["cá nướng và nước dừa tươi te bua", "grilled reef fish and toddy"],
      fest: ["Ngày Độc lập 12 tháng 7 tại nhà cộng đồng Maneaba", "Independence Day at the Maneaba"],
      days: [
        { id: "ext_kir_tide", a: [8, 80], t: () => EXT.t("Triều cường King Tide tràn qua con đê đá san hô trên đảo san hô hẹp, cả xóm lại đắp bao cát bảo vệ giếng nước ngọt.", "A King Tide washed over the coral seawall on the narrow atoll; neighbors stacked sandbags to guard the freshwater lens.") },
        { id: "ext_kir_man", a: [10, 80], t: () => EXT.t("Buổi họp làng diễn ra dưới mái nhà cộng đồng Maneaba rộng lớn, nơi mọi quyết định đều được lắng nghe từ các bô lão.", "Village councils met beneath the wide thatched roof of the Maneaba, where elders guided every consensus.") },
        { id: "ext_kir_reef", a: [12, 75], t: () => EXT.t("Sáng sớm nước ròng, bạn lội ra đầm phá cạn kiểm tra bẫy cá đá cổ và rạn san hô đổi màu vì nước ấm lên.", "At low tide, you waded into the shallow lagoon to inspect ancient stone fish traps and warming coral.") }
      ]
    },
    {
      c: { id: "FSM", ko: "미크로네시아 연방", p: "eap", nm: "sb", rel: "C96,O4", sp: "basketball,baseball", b: 2350, pop: 113, le: 67.2, gap: 6.2, u5: 25.0, im: 20.8, ppp: 4250, gi: .40, tfr: 2.75, mmr: 74, urb: 23, agr: 30, hiv: .1, hom: 1.5, road: 10.0, mal: 0, net: 42, ter: 15, eys: 12.1, sm: 38, sf: 12, oop: 3, cm: 12, wh: 5.5, cs: null, war: 0, mig: "USA,GUM", haz: "SF" },
      vi: "Micronesia", en: "Micronesia", cities: "Palikir,Weno,Kolonia,Tofol", lang: "en,pon",
      dish: ["cá ngừ nướng và khoai môn hấp", "grilled tuna and steamed taro"],
      fest: ["Ngày Văn hóa & Thuyền buồm Micronesia", "Micronesian Cultural Day"],
      days: [
        { id: "ext_fsm_nan", a: [10, 75], t: () => EXT.t("Chèo xuồng qua những kênh nước cổ của phế tích đá bazan Nan Madol, bạn nghe kể về thời các tù trưởng biển xưa.", "Paddling through the basalt canals of ancient Nan Madol, you heard stories of old ocean chiefs.") },
        { id: "ext_fsm_nav", a: [12, 75], t: () => EXT.t("Người lái thuyền lão luyện chỉ cho bạn cách đọc hướng sóng lừng và chòm sao mà không cần la bàn.", "A master navigator showed you how to read ocean swells and rising stars without a compass.") },
        { id: "ext_fsm_us", a: [18, 55], t: () => EXT.t("Nhờ hiệp ước Liên kết Tự do, nhiều thanh niên trên đảo sang Guam hoặc Mỹ học nghề rồi gửi quà về mỗi dịp lễ.", "Under the Compact of Free Association, many young islanders moved to Guam or the US mainland for work and sent parcels home.") }
      ]
    },
    {
      c: { id: "MHL", ko: "마셜 제도", p: "eap", nm: "sb", rel: "C97,O3", sp: "basketball,volleyball", b: 780, pop: 38, le: 66.9, gap: 4.8, u5: 29.0, im: 24.5, ppp: 7600, gi: .35, tfr: 2.92, mmr: 82, urb: 79, agr: 15, hiv: .1, hom: 2.2, road: 8.5, mal: 0, net: 72, ter: 20, eys: 12.2, sm: 36, sf: 8, oop: 9, cm: 13, wh: 5.4, cs: null, war: 0, mig: "USA,GUM", haz: "FD" },
      vi: "Quần đảo Marshall", en: "Marshall Islands", cities: "Majuro,Ebeye,Laura,Jaluit", lang: "mh,en",
      dish: ["sa kê nướng và cá đầm phá", "roasted breadfruit and lagoon fish"],
      fest: ["Ngày Tưởng niệm 1 tháng 3 & Lễ Hiến pháp", "Nuclear Victims Remembrance Day & Constitution Day"],
      days: [
        { id: "ext_mhl_atoll", a: [8, 80], t: () => EXT.t("Con đường duy nhất ở Majuro chạy trên dải san hô mỏng đến nỗi một bên là đại dương sóng lớn, bên kia là đầm phá lặng sóng.", "Majuro's single road ran along a ribbon of coral so thin that ocean surf crashed on one side while the lagoon lay glassy on the other.") },
        { id: "ext_mhl_stick", a: [10, 75], t: () => EXT.t("Trong lớp học văn hóa, bạn học cách đan bản đồ sóng biển bằng nan dừa và vỏ ốc của tổ tiên.", "In culture class, you learned how ancestors wove coconut-frond stick charts to map Pacific swells.") },
        { id: "ext_mhl_tide", a: [12, 80], t: () => EXT.t("Mùa triều cường dâng ngập mép đường ven biển, thanh niên cả đảo bàn chuyện nâng nền nhà và bảo vệ nguồn nước ngọt.", "When king tides flooded the coastal road, young islanders discussed raising foundations and protecting fresh water.") }
      ]
    },
    {
      c: { id: "PLW", ko: "팔라우", p: "eap", nm: "sb", rel: "C76,O24", sp: "baseball,basketball", b: 220, pop: 18, le: 69.3, gap: 6.0, u5: 16.2, im: 13.8, ppp: 17500, gi: .34, tfr: 1.90, mmr: 45, urb: 82, agr: 8, hiv: .1, hom: 3.1, road: 10.5, mal: 0, net: 82, ter: 32, eys: 15.8, sm: 34, sf: 11, oop: 15, cm: 5, wh: 5.9, cs: null, war: 0, mig: "USA,GUM,PHL", haz: "SF" },
      vi: "Palau", en: "Palau", cities: "Ngerulmud,Koror,Airai,Klouklubed", lang: "pau,en",
      dish: ["súp khoai môn và hải sản đầm phá", "taro and lagoon seafood soup"],
      fest: ["Ngày Độc lập 1 tháng 10 & Lời thề Palau", "Palau Independence Day"],
      days: [
        { id: "ext_plw_pledge", a: [8, 80], t: () => EXT.t("Mỗi du khách đặt chân lên đảo đều ký 'Lời thề Palau' bảo vệ rạn san hô và khu bảo tồn biển rộng lớn của đất nước.", "Every visitor signed the Palau Pledge to protect the coral reefs and vast marine sanctuary.") },
        { id: "ext_plw_rock", a: [10, 75], t: () => EXT.t("Thuyền máy len giữa hàng trăm đảo đá vôi phủ rừng xanh ngọc như những chiếc nấm khổng lồ trên mặt biển.", "Boats glided between hundreds of emerald limestone Rock Islands rising like mushrooms from the lagoon.") },
        { id: "ext_plw_bai", a: [12, 80], t: () => EXT.t("Những câu chuyện cổ khắc gỗ sơn màu trên đầu hồi nhà truyền thống Bai vẫn được nhắc lại trong lễ hội làng.", "Carved legends painted across the gable of the traditional Bai meeting house were retold during the village feast.") }
      ]
    },
    {
      c: { id: "NRU", ko: "나우루", p: "eap", nm: "sb", rel: "C94,O6", sp: "aussie,football", b: 330, pop: 12, le: 62.1, gap: 6.8, u5: 27.5, im: 22.8, ppp: 14100, gi: .35, tfr: 3.30, mmr: 72, urb: 100, agr: 2, hiv: .1, hom: 2.0, road: 9.0, mal: 0, net: 84, ter: 10, eys: 11.5, sm: 48, sf: 46, oop: 4, cm: 9, wh: 5.2, cs: null, war: 0, mig: "AUS,FJI,NZL", haz: "D" },
      vi: "Nauru", en: "Nauru", cities: "Yaren,Denigomodu,Meneng,Aiwo", lang: "na,en",
      dish: ["cá dừa nướng kiểu đảo", "coconut-crusted island fish"],
      fest: ["Ngày Angam 26 tháng 10", "Angam Day (October 26)"],
      days: [
        { id: "ext_nru_ring", a: [8, 80], t: () => EXT.t("Con đường vòng quanh đảo dài chưa đầy 20 km; chỉ một vòng xe máy là bạn gặp gần hết người quen trên đảo.", "The island's ring road was under 20 km long; one scooter loop passed almost everyone you knew.") },
        { id: "ext_nru_phos", a: [12, 75], t: () => EXT.t("Ở vùng lõi đảo, những cột đá san hô trơ trọi sau hàng thập kỷ khai thác phốt-phát nhắc nhớ bài học về tài nguyên hữu hạn.", "Inland, jagged coral pinnacles left by decades of phosphate mining stood as a reminder of finite wealth.") },
        { id: "ext_nru_angam", a: [6, 80], t: () => EXT.t("Ngày Angam, cả đảo mừng mốc hồi sinh dân số và tổ chức thi thể thao quanh bờ biển.", "On Angam Day, the whole island celebrated population resilience with coastal games and feasts.") }
      ]
    },
    {
      c: { id: "TUV", ko: "투발루", p: "eap", nm: "fj", rel: "C97,O3", sp: "football,volleyball", b: 240, pop: 10, le: 67.1, gap: 6.5, u5: 19.5, im: 16.5, ppp: 5800, gi: .39, tfr: 3.15, mmr: 68, urb: 66, agr: 18, hiv: .1, hom: 1.5, road: 5.0, mal: 0, net: 72, ter: 14, eys: 12.0, sm: 44, sf: 14, oop: 2, cm: 7, wh: 5.4, cs: null, war: 0, mig: "AUS,NZL,FJI", haz: "FS" },
      vi: "Tuvalu", en: "Tuvalu", cities: "Funafuti,Vaiaku,Alapi,Senala", lang: "tvl,en",
      dish: ["cá ngừ dừa và củ pulaka", "pulaka taro and coconut tuna"],
      fest: ["Ngày Độc lập 1 tháng 10 & Múa Fatele", "Independence Day & Fatele dance"],
      days: [
        { id: "ext_tuv_runway", a: [6, 80], t: () => EXT.t("Khi không có chuyến bay, đường băng sân bay Funafuti biến thành sân bóng đá và nơi cả đảo hóng gió buổi chiều.", "Between flights, Funafuti's airstrip turned into the island's football pitch and evening gathering ground.") },
        { id: "ext_tuv_tide", a: [10, 80], t: () => EXT.t("Nước biển rỉ lên từ nền cát san hô giữa trưa triều cường King Tide; cả nhà phải trồng rau trong bồn nổi tránh muối mặn.", "Seawater bubbled straight up through the coral sand at King Tide; families grew vegetables in raised planters to escape the salt.") },
        { id: "ext_tuv_fat", a: [8, 75], t: () => EXT.t("Điệu múa Fatele tăng dần nhịp trống cho tới khi cả nhà cộng đồng hòa vào một nhịp vỗ tay rộn rã.", "The Fatele dance sped up beat by beat until the entire community hall clapped in unison.") }
      ]
    },
    {
      c: { id: "PYF", ko: "프랑스령 폴리네시아", p: "hi", nm: "fr:88,ar:12", rel: "C91,N6,O3", sp: "surf,football", b: 3650, pop: 282, le: 84.1, gap: 4.5, u5: 6.8, im: 5.8, ppp: 24500, gi: .37, tfr: 1.55, mmr: 16, urb: 62, agr: 8, hiv: .1, hom: 1.8, road: 10.5, mal: 0, net: 78, ter: 25, eys: 14.2, sm: 34, sf: 28, oop: 11, cm: 3, wh: 6.3, cs: null, war: 0, mig: "FRA,NCL,NZL", haz: "SF" },
      vi: "Polynesia thuộc Pháp", en: "French Polynesia", cities: "Papeete,Faaa,Punaauia,Uturoa", lang: "fr,ty",
      dish: ["cá ngừ sống nước cốt dừa poisson cru", "Tahitian poisson cru"],
      fest: ["lễ hội Heiva i Tahiti tháng Bảy", "Heiva i Tahiti festival"],
      days: [
        { id: "ext_pyf_vaa", a: [10, 75], t: () => EXT.t("Sáng sớm mặt đầm phá phẳng lặng, từng đội xuồng độc mộc va'a rẽ nước tập luyện cho giải đua xuyên đảo.", "At dawn across the calm lagoon, outrigger va'a crews paddled in unison for the inter-island race.") },
        { id: "ext_pyf_tiare", a: [8, 80], t: () => EXT.t("Mùi hoa tiare trắng thoang thoảng ở chợ Papeete bên những sạp vani đen và ngọc trai đen.", "White tiare blossoms scented Papeete Market beside stalls of black vanilla and lagoon pearls.") },
        { id: "ext_pyf_heiva", a: [10, 80], t: () => EXT.t("Tháng Bảy về, tiếng trống to'ere vang rền khắp quảng trường trong mùa lễ hội Heiva.", "When July arrived, to'ere drums thundered across the waterfront for Heiva.") }
      ]
    },
    {
      c: { id: "NCL", ko: "누벨칼레도니", p: "hi", nm: "fr:88,ar:12", rel: "C85,N11,O4", sp: "football,rugby", b: 3950, pop: 292, le: 78.8, gap: 5.5, u5: 6.4, im: 5.5, ppp: 35500, gi: .38, tfr: 1.98, mmr: 18, urb: 73, agr: 6, hiv: .1, hom: 3.1, road: 14.5, mal: 0, net: 84, ter: 26, eys: 14.5, sm: 32, sf: 25, oop: 12, cm: 4, wh: 6.2, cs: null, war: 0, mig: "FRA,AUS,NZL", haz: "SF" },
      vi: "New Caledonia", en: "New Caledonia", cities: "Nouméa,Mont-Dore,Dumbéa,Païta", lang: "fr",
      dish: ["món hầm lá chuối bougna kiểu Kanak", "Kanak bougna earth-oven feast"],
      fest: ["lễ hội mùa khoai từ Yam (Fête de l'Igname)", "Festival of the Yam"],
      days: [
        { id: "ext_ncl_lag", a: [8, 80], t: () => EXT.t("Đầm phá san hô bao quanh đảo xanh ngắt đến tận chân trời, cuối tuần cả nhà ra bãi cạn bắt ốc và ngắm cá đuối.", "The vast coral lagoon stretched blue to the horizon; on weekends families waded the flats for shellfish.") },
        { id: "ext_ncl_yam", a: [10, 75], t: () => EXT.t("Mùa thu hoạch khoai từ mới, lễ trao củ đầu mùa đánh dấu nhịp chuyển năm truyền thống của người Kanak.", "At the new yam harvest, presenting the first tubers marked the turning of the Kanak traditional year.") },
        { id: "ext_ncl_nick", a: [16, 70], t: () => EXT.t("Trên sườn đồi đất đỏ giàu niken, xe tải mỏ nối đuôi nhau xuống cảng giữa những cuộc tranh luận về môi trường.", "Along the red nickel-rich hills, ore trucks wound toward the port amid lively debates over conservation.") }
      ]
    },
    {
      c: { id: "GUM", ko: "괌", p: "hi", nm: "en:62,fil:38", rel: "C94,O6", sp: "basketball,baseball", b: 2750, pop: 168, le: 77.2, gap: 6.5, u5: 10.5, im: 9.0, ppp: 38500, gi: .40, tfr: 2.68, mmr: 24, urb: 95, agr: 1, hiv: .1, hom: 4.2, road: 11.0, mal: 0, net: 86, ter: 38, eys: 14.2, sm: 24, sf: 16, oop: 14, cm: 5, wh: 6.2, cs: null, war: 0, mig: "USA,JPN,PHL", haz: "SQF" },
      vi: "Guam", en: "Guam", cities: "Dededo,Yigo,Tamuning,Hagåtña", lang: "en,ch",
      dish: ["cơm đỏ và thịt nướng kelaguen kiểu Chamorro", "Chamorro red rice and kelaguen"],
      fest: ["lễ hội làng Fiesta Chamorro", "Chamorro village Fiesta"],
      days: [
        { id: "ext_gum_fies", a: [7, 80], t: () => EXT.t("Cuối tuần làng mở tiệc Fiesta, bàn dài chất đầy cơm đỏ, gà kelaguen và bánh dừa mời cả khách lạ đi ngang.", "At the village Fiesta, long tables overflowed with red rice and kelaguen, welcoming even passing strangers.") },
        { id: "ext_gum_typ", a: [10, 80], t: () => EXT.t("Khi cảnh báo siêu bão Thái Bình Dương chuyển cấp, cả đảo đóng kín cửa chớp bê tông và chia sẻ máy phát điện.", "When a super typhoon warning escalated, the island bolted concrete shutters and shared backup generators.") },
        { id: "ext_gum_lat", a: [8, 75], t: () => EXT.t("Buổi dã ngoại bên những cột đá cổ Latte nhắc bạn về bốn nghìn năm lịch sử của cư dân Chamorro.", "An outing beside ancient Latte stone pillars recalled four thousand years of Chamorro heritage.") }
      ]
    },

    // === ATLANTIC TERRITORY (1) ===
    {
      c: { id: "BMU", ko: "버뮤다", p: "hi", nm: "en", rel: "C76,N18,O6", sp: "cricket,football", b: 520, pop: 64, le: 82.1, gap: 5.9, u5: 3.8, im: 3.1, ppp: 96500, gi: .42, tfr: 1.40, mmr: 12, urb: 100, agr: 1, hiv: .3, hom: 6.2, road: 8.5, mal: 0, net: 98, ter: 36, eys: 14.5, sm: 16, sf: 10, oop: 14, cm: 2, wh: 6.7, cs: null, war: 0, mig: "GBR,USA,CAN", haz: "S" },
      vi: "Bermuda", en: "Bermuda", cities: "Hamilton,St. George's,Somerset,Flatts", lang: "en",
      dish: ["súp cá Bermuda và bánh cá chiên", "Bermuda fish chowder and codfish cakes"],
      fest: ["Ngày thi đấu Cup Match mùa hè", "Cup Match summer holiday"],
      days: [
        { id: "ext_bmu_roof", a: [8, 85], t: () => EXT.t("Những mái nhà đá vôi trắng xếp bậc thang dẫn từng giọt mưa Đại Tây Dương xuống bể chứa sạch bên dưới.", "Stepped whitewashed limestone roofs funneled every drop of Atlantic rain cleanly into underground cisterns.") },
        { id: "ext_bmu_cup", a: [10, 80], t: () => EXT.t("Hai ngày lễ Cup Match giữa hè, cả hòn đảo chia hai màu áo cổ vũ trận cricket truyền thống sôi động.", "For two midsummer days of Cup Match, the whole island split into rival colors for the annual cricket classic.") },
        { id: "ext_bmu_kite", a: [6, 75], t: () => EXT.t("Thứ Sáu Tuần Thánh, bầu trời bãi biển rực rỡ hàng trăm cánh diều giấy thủ công vo ve trong gió biển.", "On Good Friday, hundreds of handmade humming paper kites filled the coastal sky.") }
      ]
    }
  ];

  /**
   * Build calibrated 1930-2100 ERA.C trajectory curves from a country's 2025/2026 baseline
   * matching exact era.js array lengths and units (m:171, f:171, b:171, t:171,
   * u5:35, im:35, p:35, u:35, g:20, e1:17, e2:17, e3:17).
   */
  EXT.buildEraCurve = function (c) {
    const m = [], f = [], b = [], t = [], u5 = [], im = [], p = [], g = [], u = [], e1 = [], e2 = [], e3 = [];
    const leM25 = c.le - c.gap * 0.51;
    const leF25 = c.le + c.gap * 0.49;
    const isHi = c.p === "hi" || c.ppp > 28000;
    const isLow = c.ppp < 8000;
    const baseTfr = Math.max(0.8, c.tfr || 1.8);
    const baseB = Math.max(10, c.b || 500);
    const basePop = Math.max(1, c.pop || 50);

    // 171 yearly points: 1930..2100
    for (let yr = 1930; yr <= 2100; yr++) {
      let dm, df, bu, tv;
      if (yr <= 2026) {
        const back = (2026 - yr) / 96; // 0..1
        const drop = (isHi ? 22 : isLow ? 34 : 29) * Math.pow(back, 1.35);
        dm = Math.max(24, leM25 - drop);
        df = Math.max(26, leF25 - drop * 0.94);
        bu = Math.max(0.01, Math.round((baseB / 1000) * (1 + (isHi ? 0.32 : 0.60) * Math.sin(back * Math.PI * 0.72)) * 1000) / 1000);
        const histTfr = baseTfr + (isHi ? 1.5 : 3.2) * Math.pow(back, 0.9);
        tv = Math.round(Math.min(7.8, histTfr) * 100);
      } else {
        const fwd = (yr - 2026) / 74; // 0..1
        const gain = (isHi ? 6.8 : isLow ? 11.2 : 8.8) * Math.pow(fwd, 0.85);
        dm = Math.min(93, leM25 + gain);
        df = Math.min(96.5, leF25 + gain * 0.96);
        bu = Math.max(0.01, Math.round((baseB / 1000) * (1 - (isHi ? 0.18 : 0.12) * fwd) * 1000) / 1000);
        const futTfr = Math.max(1.05, baseTfr * (1 - (baseTfr > 2.2 ? 0.30 : 0.10) * fwd));
        tv = Math.round(futTfr * 100);
      }
      m.push(Math.round(dm * 10));
      f.push(Math.round(df * 10));
      b.push(bu);
      t.push(tv);
    }

    // 35 five-year points: 1930..2100
    for (let i = 0; i < 35; i++) {
      const yr = 1930 + i * 5;
      let u5v, imv, pv, uv;
      if (yr <= 2025) {
        const back = (2025 - yr) / 95;
        const mult = Math.pow(1 + (isHi ? 4.2 : 3.4) * back, 1.4);
        u5v = Math.round(Math.min(340, Math.max(1, c.u5) * mult) * 100);
        imv = Math.round(Math.min(240, Math.max(0.8, c.im) * mult) * 100);
        pv = Math.max(1, Math.round(basePop * (isHi ? 0.56 + 0.44 * (1 - back) : 0.28 + 0.72 * Math.pow(1 - back, 0.9))));
        uv = Math.max(40, Math.min(1000, Math.round(c.urb * (0.38 + 0.62 * (1 - back)) * 10)));
      } else {
        const fwd = (yr - 2025) / 75;
        const mult = Math.pow(1 - 0.52 * fwd, 1.2);
        u5v = Math.round(Math.max(1.2, c.u5 * mult) * 100);
        imv = Math.round(Math.max(0.9, c.im * mult) * 100);
        pv = Math.max(1, Math.round(basePop * (1 + (baseTfr > 2.2 ? 0.45 : -0.05) * fwd)));
        uv = Math.max(50, Math.min(1000, Math.round((c.urb + (96 - c.urb) * 0.42 * fwd) * 10)));
      }
      u5.push(u5v);
      im.push(imv);
      p.push(pv);
      u.push(uv);
    }

    // 20 five-year points for g (GDP ratio * 1000, 1930..2025)
    for (let i = 0; i < 20; i++) {
      const frac = i / 19; // 0 (1930) -> 1 (2025)
      const gVal = Math.max(60, Math.round(1000 * (0.14 + 0.86 * Math.pow(frac, 1.55))));
      g.push(gVal);
    }

    // 17 five-year points for e1/e2/e3 (enrolment %, 1930..2010)
    for (let i = 0; i < 17; i++) {
      const frac = i / 16; // 0 (1930) -> 1 (2010)
      e1.push(Math.max(25, Math.min(100, Math.round(96 * (0.42 + 0.58 * Math.pow(frac, 0.7))))));
      e2.push(Math.max(6, Math.min(100, Math.round(Math.min(98, (c.eys || 12) * 5.8) * (0.15 + 0.85 * Math.pow(frac, 1.1))))));
      e3.push(Math.max(1, Math.min(98, Math.round(Math.max(5, (c.ter || 30) / 1.45) * (0.06 + 0.94 * Math.pow(frac, 1.4))))));
    }

    return { m, f, b, t, u5, im, p, g, u, e1, e2, e3 };
  };
})();
