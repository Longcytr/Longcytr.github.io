/* 1in8b Expanded Edition — Localization & Display Helper (21 languages) */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  const ISO3_TO_ISO2 = {
    AND: "AD", ATG: "AG", BHS: "BS", BLZ: "BZ", BRB: "BB", BRN: "BN",
    DMA: "DM", FSM: "FM", GRD: "GD", ISL: "IS", KIR: "KI", KNA: "KN",
    LCA: "LC", LIE: "LI", MCO: "MC", MHL: "MH", NRU: "NR", PLW: "PW",
    SMR: "SM", STP: "ST", SYC: "SC", TON: "TO", TUV: "TV", VCT: "VC",
    VUT: "VU", WSM: "WS", VAT: "VA", GRL: "GL", FRO: "FO", PYF: "PF",
    NCL: "NC", GUM: "GU", BMU: "BM"
  };

  EXT.ISO3_TO_ISO2 = ISO3_TO_ISO2;

  EXT.lang = function () {
    return (typeof window.LANG === "string" && window.LANG) || "en";
  };

  EXT.isVi = function () {
    return EXT.lang() === "vi";
  };

  /** Pick Vietnamese when LANG==="vi", else English fallback (clean across all 21 languages). */
  EXT.t = function (vi, en) {
    return EXT.isVi() ? vi : en;
  };

  /** Format with {0}, {1}... placeholders */
  EXT.fmt = function (vi, en, ...args) {
    let s = EXT.t(vi, en);
    for (let i = 0; i < args.length; i++) {
      s = s.replaceAll("{" + i + "}", String(args[i]));
    }
    return s;
  };

  let _dnCache = null;
  let _dnLang = null;

  /** Automatically localize any ISO-3 country name into the active UI language (21 langs). */
  EXT.regionName = function (iso3, viFallback, enFallback) {
    if (EXT.isVi() && viFallback) return viFallback;
    const lang = EXT.lang();
    const iso2 = ISO3_TO_ISO2[iso3];
    if (iso2 && typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function") {
      try {
        if (_dnLang !== lang) {
          _dnLang = lang;
          _dnCache = new Intl.DisplayNames([lang, "en"], { type: "region" });
        }
        const name = _dnCache.of(iso2);
        if (name && name !== iso2) return name;
      } catch (_) {}
    }
    return enFallback || viFallback || iso3;
  };

  EXT.REGION_LABELS = {
    hi: () => EXT.t("Thu nhập cao / Châu Âu & Bắc Mỹ", "High-Income / Europe & N. America"),
    eca: () => EXT.t("Châu Âu & Trung Á", "Europe & Central Asia"),
    eap: () => EXT.t("Đông Á & Thái Bình Dương", "East Asia & Pacific"),
    lac: () => EXT.t("Mỹ Latinh & Caribe", "Latin America & Caribbean"),
    mena: () => EXT.t("Trung Đông & Bắc Phi", "Middle East & North Africa"),
    sa: () => EXT.t("Nam Á", "South Asia"),
    ssa: () => EXT.t("Châu Phi Hạ Sahara", "Sub-Saharan Africa")
  };
})();
