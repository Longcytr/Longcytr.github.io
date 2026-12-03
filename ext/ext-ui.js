/* 1in8b Expanded Edition — Interactive Hub UI (Atlas 210, Dynasty, Seed/What-If, Offline Pulse, Odds, Backup) */
(function () {
  const EXT = (window.ONE8B_EXT = window.ONE8B_EXT || {});

  let activeTab = "atlas";
  let atlasQuery = "";
  let atlasFilter = "all";
  let migPathway = 0;
  let toastTimer = null;

  function countryDisplayByIso(iso) {
    if (typeof COUNTRY_T !== "undefined" && COUNTRY_T[iso]) return COUNTRY_T[iso];
    if (typeof CBY !== "undefined" && CBY[iso]) return CBY[iso].ko || iso;
    return iso || "";
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  EXT.showToast = function (msg) {
    if (typeof document === "undefined") return;
    const el = document.getElementById("ext-toast");
    if (!el) return;
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.style.display = "none"; }, 3400);
  };

  function countryDisplay(c) {
    if (typeof COUNTRY_T !== "undefined" && COUNTRY_T[c.id]) return COUNTRY_T[c.id];
    return c.ko || c.id;
  }

  const NEW_SET = new Set((EXT.NEW_COUNTRIES || []).map((x) => x.c.id));

  function renderAtlasTab() {
    const p = EXT.getPassport();
    const list = (typeof COUNTRIES !== "undefined" ? COUNTRIES : []).slice();
    const visitedCount = Object.keys(p.countries || {}).length;
    const pct = list.length ? Math.round((visitedCount / list.length) * 100) : 0;

    const filtered = list.filter((c) => {
      if (atlasFilter === "new" && !NEW_SET.has(c.id)) return false;
      if (atlasFilter === "visited" && !p.countries[c.id]) return false;
      if (atlasFilter !== "all" && atlasFilter !== "new" && atlasFilter !== "visited" && c.p !== atlasFilter) return false;
      if (atlasQuery) {
        const q = atlasQuery.toLowerCase();
        const nm = countryDisplay(c).toLowerCase();
        return nm.includes(q) || c.id.toLowerCase().includes(q);
      }
      return true;
    }).sort((a, b) => countryDisplay(a).localeCompare(countryDisplay(b)));

    const badgesHtml = Object.entries(EXT.BADGES).map(([id, b]) => {
      const got = (p.badges || []).includes(id);
      return `<span class="ext-tab ${got ? "active" : ""}" style="opacity:${got ? 1 : 0.45};cursor:default">${b.icon} ${esc(EXT.t(b.vi, b.en))}</span>`;
    }).join(" ");

    const cardsHtml = filtered.slice(0, 220).map((c) => {
      const rec = p.countries[c.id];
      const isNew = NEW_SET.has(c.id);
      return `<div class="ext-country-item ${rec ? "visited" : ""}" data-ext-spawn="${c.id}">
        <div style="font-weight:600;font-size:13px">${esc(countryDisplay(c))}${isNew ? '<span class="ext-badge-new">NEW</span>' : ""}</div>
        <div class="ext-muted">${c.id} · LE ${Math.round(c.le)} · $${Math.round(c.ppp).toLocaleString()}</div>
        <div class="ext-muted">${rec ? EXT.t("✓ Đã đặt chân", "✓ Visited") : EXT.t("Chạm để chào đời tại đây", "Tap to be born here")}</div>
      </div>`;
    }).join("");

    const totalBadges = Object.keys(EXT.BADGES || {}).length;
    return `
      <div class="ext-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong>${EXT.t("Hộ chiếu Thế giới", "World Atlas & Passport")}</strong>
          <span><strong>${visitedCount}</strong> / ${list.length} (${pct}%)</span>
        </div>
        <div class="ext-bar"><span style="width:${pct}%"></span></div>
        <div class="ext-muted">${EXT.fmt("Đã mở khóa {0}/{1} huy hiệu · {2} món ăn · {3} lễ hội", "Unlocked {0}/{1} badges · {2} dishes · {3} festivals", (p.badges || []).length, totalBadges, (p.dishes || []).length, (p.fests || []).length)}</div>
        <div class="ext-row" style="margin-top:8px">${badgesHtml}</div>
      </div>
      <div class="ext-card">
        <input id="ext-atlas-q" class="ext-input" placeholder="${EXT.t("Tìm trong 210 quốc gia & vùng lãnh thổ...", "Search all 210 countries & territories...")}" value="${esc(atlasQuery)}"/>
        <div class="ext-row" style="margin-top:8px">
          <button class="ext-tab ${atlasFilter === "all" ? "active" : ""}" data-ext-af="all">${EXT.t("Tất cả (210)", "All (210)")}</button>
          <button class="ext-tab ${atlasFilter === "new" ? "active" : ""}" data-ext-af="new">${EXT.t("33 Nước Mới", "33 New Nations")}</button>
          <button class="ext-tab ${atlasFilter === "visited" ? "active" : ""}" data-ext-af="visited">${EXT.t("Đã sống qua", "Visited")}</button>
        </div>
        <div class="ext-grid">${cardsHtml}</div>
      </div>`;
  }

  function renderDynastyTab() {
    const d = EXT.getDynasty();
    const canHeir = typeof S !== "undefined" && S && !!S.deathAt;
    const treesHtml = (d.trees || []).length
      ? d.trees.map((t) => `
        <div class="ext-card">
          <strong>🌳 ${EXT.fmt("Dòng tộc {0} ({1} đời)", "Lineage {0} ({1} gen)", esc(t.surname), t.gens.length)}</strong>
          ${t.gens.map((g, i) => {
            const leg = g.legacy || {};
            const entSpec = leg.enterprise && EXT.ENTERPRISE_LABELS && EXT.ENTERPRISE_LABELS[leg.enterprise];
            const hrlSpec = leg.heirloom && EXT.HEIRLOOM_LABELS && EXT.HEIRLOOM_LABELS[leg.heirloom];
            const tags = [];
            if (entSpec) tags.push("🏛️ " + esc(EXT.t(entSpec.vi, entSpec.en)));
            if (hrlSpec) tags.push("🪔 " + esc(EXT.t(hrlSpec.vi, hrlSpec.en)));
            if ((leg.homeInheritance || 0) > 0) tags.push("🏠 $" + leg.homeInheritance.toLocaleString());
            if (leg.willPrepared) tags.push("📜 " + EXT.t("Có di chúc", "Will Prepared"));
            if (leg.wasDiaspora) tags.push("🧭 " + EXT.t("Gốc ", "Roots ") + esc(leg.ancestralIso));
            return `
            <div style="padding:6px 0;border-top:1px solid var(--ext-border);margin-top:6px">
              <div><strong>#${i + 1} ${esc(g.name)}</strong> (${g.age} ${EXT.t("tuổi", "yrs")}, ${g.yr})</div>
              <div class="ext-muted">${esc(g.born)} → ${esc(g.diedIn)} · ${g.kids} ${EXT.t("con", "kids")} · $${Math.round(g.money || 0).toLocaleString()} · ${esc(g.cause)}</div>
              ${tags.length ? `<div class="ext-muted" style="margin-top:3px">${tags.join(" · ")}</div>` : ""}
            </div>`;
          }).join("")}
        </div>`).join("")
      : `<div class="ext-card ext-muted">${EXT.t("Chưa có gia phả nào. Khi một cuộc đời khép lại, bạn có thể bấm nút tiếp nối đời con cháu ngay tại đây!", "No dynasties yet. When a life concludes, click below to continue playing as the next generation!")}</div>`;

    return `
      <div class="ext-card">
        <strong>${EXT.t("Chế độ Gia Phả Sống 2.0 (Thừa kế Cơ nghiệp & Kỷ vật)", "Living Dynasty 2.0 (Enterprises, Heirlooms & Roots)")}</strong>
        <p class="ext-muted" style="margin:6px 0">${EXT.t("Khi nhân vật qua đời, bạn có thể chơi tiếp đời con kế thừa 45%–62% tài sản, nhà đất, xưởng nghề/phòng khám/nông trại, kỷ vật ông bà và tìm về quê cha đất tổ.", "Continue as an heir inheriting 45%–62% savings, property equity, family enterprises, heirlooms, and diaspora roots.")}</p>
        <button class="ext-btn accent" id="ext-heir-btn" ${canHeir ? "" : "disabled style='opacity:.5'"}>
          ${canHeir ? EXT.t("🌱 Tiếp nối Gia phả (Chơi đời con cháu)", "🌱 Continue Dynasty (Play Heir)") : EXT.t("Sẽ mở khóa khi cuộc đời hiện tại kết thúc", "Unlocks when current life ends")}
        </button>
      </div>
      ${treesHtml}`;
  }

  function renderBondsTab() {
    const hasLife = typeof S !== "undefined" && S && !S.deathAt;
    const age = hasLife ? S.age || 0 : 0;
    const activeProj = EXT.getActiveProject ? EXT.getActiveProject() : null;
    const projCatalog = Object.values(EXT.LIFE_PROJECTS || {});

    let projHtml = "";
    if (!hasLife) {
      projHtml = `<div class="ext-muted">${EXT.t("Hãy bắt đầu một cuộc đời để theo đuổi Dự án Tâm huyết dài hạn.", "Start an active life to pursue a Long-Term Life Project.")}</div>`;
    } else if (activeProj && !activeProj.done) {
      const sp = EXT.LIFE_PROJECTS[activeProj.id] || { icon: "🧭", vi: activeProj.id, en: activeProj.id, descVi: "", descEn: "" };
      const pct = Math.min(100, Math.round((activeProj.progress / activeProj.duration) * 100));
      projHtml = `
        <div style="margin-top:6px">
          <div><strong>${sp.icon} ${esc(EXT.t(sp.vi, sp.en))}</strong> (${activeProj.progress}/${activeProj.duration} ${EXT.t("năm", "yrs")})</div>
          <div class="ext-bar"><span style="width:${pct}%"></span></div>
          <div class="ext-muted">${esc(EXT.t(sp.descVi, sp.descEn))}</div>
          <button class="ext-btn" id="ext-proj-cancel" style="margin-top:8px">${EXT.t("Tạm gác dự án này", "Pause Current Project")}</button>
        </div>`;
    } else if (age < 19) {
      projHtml = `<div class="ext-muted">${EXT.t("Dự án Tâm huyết sẽ mở khóa khi nhân vật tròn 19 tuổi.", "Long-Term Life Projects unlock at age 19.")}</div>`;
    } else {
      projHtml = (activeProj && activeProj.done
        ? `<div class="ext-muted" style="margin-bottom:6px">✅ ${EXT.t("Đã hoàn thành dự án gần nhất! Bạn có thể khởi động mục tiêu mới:", "Previous project completed! Start a new long-term project:")}</div>`
        : "") +
        projCatalog.map((sp) => `
          <div style="padding:7px 0;border-top:1px solid var(--ext-border);display:flex;justify-content:space-between;align-items:center;gap:8px">
            <div>
              <strong>${sp.icon} ${esc(EXT.t(sp.vi, sp.en))}</strong> (${sp.duration} ${EXT.t("năm", "yrs")})
              <div class="ext-muted">${esc(EXT.t(sp.descVi, sp.descEn))}</div>
            </div>
            <button class="ext-btn accent" data-ext-proj="${sp.id}" style="white-space:nowrap">${EXT.t("Theo đuổi", "Start")}</button>
          </div>`).join("");
    }

    const corridors = hasLife && age >= 18 && EXT.getMigrationCorridors ? EXT.getMigrationCorridors(migPathway) : [];
    const migHtml = hasLife && age >= 18
      ? `
        <div class="ext-row" style="margin-top:8px">
          <button class="ext-tab ${migPathway === 0 ? "active" : ""}" data-ext-migpw="0">👷 ${EXT.t("XKLĐ Chính ngạch", "Labor Contract")}</button>
          <button class="ext-tab ${migPathway === 1 ? "active" : ""}" data-ext-migpw="1">🎓 ${EXT.t("Du học / Tay nghề", "Study / Skilled")}</button>
          <button class="ext-tab ${migPathway === 2 ? "active" : ""}" data-ext-migpw="2">🚧 ${EXT.t("Tiểu ngạch rủi ro", "Informal Route")}</button>
        </div>
        ${corridors.map((m) => `
          <div style="padding:7px 0;border-top:1px solid var(--ext-border);display:flex;justify-content:space-between;align-items:center;gap:8px">
            <div>
              <strong>${esc(m.name)} (${m.iso})</strong> · PPP $${m.ppp.toLocaleString()} (${m.wageRatio}x)
              <div class="ext-muted">${EXT.fmt("Chi phí dự kiến: ${0} · Tỷ lệ đậu: {1}%", "Est. cost: ${0} · Approval odds: {1}%", m.costUsd.toLocaleString(), m.probPct)}</div>
            </div>
            <button class="ext-btn accent" data-ext-migo="${m.iso}">✈️ ${EXT.t("Xuất ngoại", "Apply")}</button>
          </div>`).join("")}`
      : `<div class="ext-muted" style="margin-top:6px">${EXT.t("Hoạch định hành lang di cư 210×210 mở khóa từ tuổi 18 khi đang sống.", "210×210 migration corridor planning unlocks at age 18.")}</div>`;

    const bonds = EXT.getActiveBonds ? EXT.getActiveBonds() : [];
    const scars = (typeof S !== "undefined" && S && S.flags && S.flags.ext && S.flags.ext.scars) || [];
    const bondsHtml = bonds.length
      ? bonds.map((b) => {
          const rl = (EXT.BOND_ROLE_LABELS && EXT.BOND_ROLE_LABELS[b.role]) || { icon: "🤝", vi: b.role, en: b.role };
          const lastH = (b.history && b.history[b.history.length - 1]) || {};
          const stars = "★".repeat(Math.max(0, Math.min(5, Math.round(b.trust || 0))));
          return `
            <div style="padding:7px 0;border-top:1px solid var(--ext-border)">
              <div><strong>${rl.icon} ${esc(b.name)}</strong> · ${esc(EXT.t(rl.vi, rl.en))} (${esc(countryDisplayByIso(b.iso))}) ${stars ? `<span class="ext-badge-new">${stars}</span>` : ""}</div>
              <div class="ext-muted">${EXT.fmt("Gặp năm {0} tuổi ({1})", "Met at age {0} ({1})", b.metAge, b.metYr)} · ${esc(EXT.t(lastH.vi || "", lastH.en || ""))}</div>
            </div>`;
        }).join("")
      : `<div class="ext-muted">${EXT.t("Chưa có mối nhân duyên đặc biệt nào trong kiếp này — hãy trải nghiệm các sự kiện tuổi trẻ và cuộc đời!", "No deep companion bonds formed yet in this life—events across youth and adulthood will weave them.")}</div>`;

    const scarsHtml = scars.length
      ? `<div class="ext-row" style="margin-top:8px">${scars.map((sc) => `<span class="ext-tab active" style="cursor:default">✨ ${esc(EXT.t(sc.vi, sc.en))} (${sc.age}t)</span>`).join("")}</div>`
      : "";

    return `
      <div class="ext-card">
        <strong>🧭 ${EXT.t("Dự Án Tâm Huyết Dài Hạn (4–6 Năm)", "Long-Term Life Projects (4–6 Yrs)")}</strong>
        <div style="margin-top:6px">${projHtml}</div>
      </div>
      <div class="ext-card">
        <strong>✈️ ${EXT.t("Chủ Động Tìm Đường Xuất Ngoại (Thuật toán 210×210 Rust WASM)", "Proactive Overseas Migration Planner (Rust WASM 210×210)")}</strong>
        ${migHtml}
      </div>
      <div class="ext-card">
        <strong>🕸️ ${EXT.t("Mạng Lưới Nhân Duyên & Dấu Ấn Cuộc Đời", "Living NPC Bonds & Butterfly Scars")}</strong>
        <div style="margin-top:6px">${bondsHtml}</div>
        ${scarsHtml}
      </div>`;
  }

  function renderBioTab() {
    const currentBio = typeof S !== "undefined" && S && EXT.buildLifeBiography ? EXT.buildLifeBiography(S) : null;
    const saved = EXT.getSavedBiographies ? EXT.getSavedBiographies() : [];

    const curCard = currentBio
      ? `<div class="ext-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <strong>📖 ${esc(currentBio.title)}</strong>
            <button class="ext-btn" id="ext-bio-copy">📋 ${EXT.t("Sao chép", "Copy")}</button>
          </div>
          <div class="ext-muted" style="margin:4px 0 8px">${esc(currentBio.trail)}</div>
          ${currentBio.chapters.map((ch) => `
            <div style="margin-bottom:8px">
              <div style="font-weight:600">${esc(ch.heading)}</div>
              <div>${esc(ch.text)}</div>
            </div>`).join("")}
          ${currentBio.bondsSummary.length ? `<div class="ext-muted" style="border-top:1px solid var(--ext-border);padding-top:6px"><strong>${EXT.t("Nhân duyên", "Bonds")}:</strong><br/>${currentBio.bondsSummary.map((x) => esc(x)).join("<br/>")}</div>` : ""}
          ${currentBio.counterfactualNote ? `<div class="ext-muted" style="margin-top:6px">${esc(currentBio.counterfactualNote)}</div>` : ""}
        </div>`
      : `<div class="ext-card ext-muted">${EXT.t("Bắt đầu một kiếp sống để theo dõi bản Tiểu sử hình thành theo từng năm.", "Start a life to see its Biography Chronicle unfold year by year.")}</div>`;

    const archiveHtml = saved.length
      ? saved.map((b) => `
          <div style="padding:7px 0;border-top:1px solid var(--ext-border)">
            <strong>${esc(b.title)}</strong>
            <div class="ext-muted">${esc(b.trail)} · ${b.age} ${EXT.t("tuổi", "yrs")} · $${Math.round(b.finalMoney || 0).toLocaleString()}</div>
          </div>`).join("")
      : `<div class="ext-muted">${EXT.t("Tiểu sử các kiếp đã hoàn tất sẽ tự động lưu tại đây.", "Completed life biographies are archived here automatically.")}</div>`;

    return `${curCard}<div class="ext-card"><strong>📚 ${EXT.t("Kho Tiểu Sử Đã Lưu", "Saved Life Chronicles")}</strong><div style="margin-top:6px">${archiveHtml}</div></div>`;
  }

  function renderSeedTab() {
    const daily = EXT.dailySeedCode();
    const snaps = EXT.snapshots || [];
    const hist = EXT.getWhatIfHistory();
    const packsHtml = Object.entries(EXT.REGIONAL_PACKS).map(([k, v]) =>
      `<button class="ext-btn" data-ext-pack="${k}">🎲 ${esc(EXT.t(v.vi, v.en))}</button>`
    ).join("");

    const snapsHtml = snaps.length
      ? snaps.map((sn) => `<button class="ext-btn" data-ext-branch="${sn.age}">🔀 ${EXT.fmt("Rẽ nhánh từ tuổi {0} ({1}, {2})", "Branch from age {0} ({1}, {2})", sn.age, sn.iso, sn.yr)}</button>`).join("")
      : `<span class="ext-muted">${EXT.t("Hệ thống tự lưu mốc ở các tuổi 15, 18, 22, 30, 40, 50 hoặc bấm nút Lưu mốc bên trên.", "Auto-saves at ages 15, 18, 22, 30, 40, 50 or tap Save Checkpoint above.")}</span>`;

    const histHtml = hist.length
      ? hist.map((h) => `<div class="ext-muted" style="padding:4px 0;border-top:1px solid var(--ext-border)">${esc(h.name)}: ${EXT.fmt("rẽ từ tuổi {0} → đạt tuổi {1} ({2}), Hạnh phúc {3}", "forked at {0} → reached {1} ({2}), Happiness {3}", h.fromAge, h.endAge, h.iso, h.happy)}</div>`).join("")
      : "";

    return `
      <div class="ext-card">
        <strong>${EXT.t("Seed Thách đấu Offline", "Offline Deterministic Seed")}</strong>
        <div class="ext-row" style="margin-top:8px">
          <input id="ext-seed-in" class="ext-input" style="flex:1;min-width:160px" value="${esc(EXT.currentSeed || daily)}" placeholder="1IN8B-20261202"/>
          <button class="ext-btn accent" id="ext-seed-go">${EXT.t("Chơi Seed này", "Start Seed")}</button>
          <button class="ext-btn" id="ext-seed-daily">${EXT.t("Seed Hôm nay", "Daily Seed")}</button>
        </div>
        <div class="ext-muted" style="margin-top:6px">${EXT.t("Cùng nhập 1 mã Seed để bạn bè xuất phát đúng 1 em bé/quốc gia giống hệt nhau hoàn toàn offline.", "Share the same Seed code to start identical births completely offline and compare outcomes.")}</div>
      </div>
      <div class="ext-card">
        <strong>${EXT.t("Gói Thử thách Theo Khu vực", "Regional Challenge Packs")}</strong>
        <div class="ext-row" style="margin-top:8px">${packsHtml}</div>
      </div>
      <div class="ext-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong>${EXT.t("Ngã rẽ Song song (What-If)", "What-If Parallel Branches")}</strong>
          <button class="ext-btn" id="ext-snap-now">${EXT.t("📌 Lưu mốc tuổi hiện tại", "📌 Save Current Age")}</button>
        </div>
        <div class="ext-row" style="margin-top:8px">${snapsHtml}</div>
        ${histHtml ? `<div style="margin-top:8px">${histHtml}</div>` : ""}
      </div>`;
  }

  function renderPulseTab() {
    const peers = EXT.getWorldPulse();
    return `
      <div class="ext-card">
        <strong>📡 ${EXT.t("Nhịp sống 8 Tỷ Ngoại tuyến (Đồng trang lứa)", "Offline World Pulse (Same-Age Peers)")}</strong>
        <p class="ext-muted" style="margin:6px 0">${EXT.t("Thay thế mục ON AIR khi không có mạng: theo dõi 6 người cùng năm sinh với bạn trên khắp các châu lục theo đúng thống kê thực.", "Offline replacement for ON AIR: follow 6 peers born the same year as you across continents using real statistics.")}</p>
        ${peers.map((p) => `
          <div style="padding:8px 0;border-top:1px solid var(--ext-border);display:flex;justify-content:space-between;gap:8px">
            <div>
              <strong>${esc(p.name)}</strong> · ${esc(p.city)}, ${esc(p.country)}
              <div class="ext-muted">${esc(p.status)}</div>
            </div>
            <div style="text-align:right;white-space:nowrap">
              <span>${p.alive ? "🟢" : "🕊️"} ${p.age} ${EXT.t("tuổi", "y")}</span>
              <div class="ext-muted">${p.yr}</div>
            </div>
          </div>`).join("")}
      </div>`;
  }

  function renderOddsTab() {
    const snap = EXT.getCurrentOddsSnapshot();
    const wm = EXT.getWorldMode ? EXT.getWorldMode() : "normal";
    const ws = EXT.wasmStatus || { engine: "js-fallback", lastMs: 0 };
    const isFemale = typeof S !== "undefined" && S && S.sex === "F" ? 1 : 0;
    const demo = snap && EXT.getRustDemographics ? EXT.getRustDemographics(snap.iso, (S && S.age) || 0, isFemale) : null;
    const sum = EXT.worldSummary;

    const curHtml = snap
      ? `<div class="ext-card">
          <strong>📊 ${esc(snap.country)} (${snap.iso}) — ${snap.yr}</strong>${snap.isNewNation ? '<span class="ext-badge-new">NEW 210</span>' : ""}
          <div class="ext-grid" style="margin-top:8px">
            <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Tuổi thọ TB", "Life Exp.")}</div><strong>${snap.le}</strong></div>
            <div class="ext-card" style="margin:0"><div class="ext-muted">GDP PPP</div><strong>$${snap.ppp.toLocaleString()}</strong></div>
            <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Internet", "Internet")}</div><strong>${snap.net}%</strong></div>
            <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Đại học", "Tertiary")}</div><strong>${snap.ter}%</strong></div>
            <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Đô thị hóa", "Urban")}</div><strong>${snap.urb}%</strong></div>
            <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Tử vong <5t", "Under-5 /1k")}</div><strong>${snap.u5}</strong></div>
          </div>
        </div>`
      : `<div class="ext-card ext-muted">${EXT.t("Hãy bắt đầu một cuộc đời để xem lăng kính dữ liệu & xác suất thực theo từng năm.", "Start a life to inspect live demographic statistics and decision odds.")}</div>`;

    const engineBadge = ws.engine === "rust-wasm"
      ? `<span class="ext-badge-new">⚡ Rust WASM · ${ws.lastMs}ms</span>`
      : `<span class="ext-badge-new">JS Fallback · ${ws.lastMs}ms</span>`;

    const curCountry = snap && typeof CBY !== "undefined" ? CBY[snap.iso] : null;
    const shockLabels = {
      0: EXT.t("Ổn định", "Stable"),
      1: EXT.t("Tăng tốc Kinh tế", "Economic Boom"),
      2: EXT.t("Sốt Nhà đất", "Housing Fever"),
      3: EXT.t("Điều chỉnh Địa ốc", "Housing Bust"),
      4: EXT.t("Bão Lạm phát", "High Inflation"),
      5: EXT.t("Cắt giảm Việc làm", "Hiring Freeze"),
      6: EXT.t("Thuận lợi Xuất khẩu", "Export Windfall")
    };
    const localMacroHtml = curCountry
      ? `<div class="ext-grid" style="margin-top:8px">
          <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Lạm phát năm", "Inflation")}</div><strong>${Math.round((curCountry._extInflation || 0.03) * 1000) / 10}%</strong></div>
          <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Chỉ số Nhà đất", "Housing Idx")}</div><strong>${curCountry._extHousingIdx != null ? curCountry._extHousingIdx : 1.0}x</strong></div>
          <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Chu kỳ Việc làm", "Job Cycle")}</div><strong>${(curCountry._extJobCycle || 0) >= 0 ? "+" : ""}${curCountry._extJobCycle || 0}</strong></div>
          <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Tín hiệu Vĩ mô", "Macro Signal")}</div><strong>${esc(shockLabels[curCountry._extShockCode || 0] || shockLabels[0])}</strong></div>
        </div>`
      : "";
    const chronicleHtml = EXT.getWorldChronicle
      ? `<div class="ext-card"><strong>📰 ${EXT.t("Bản tin Kinh tế Thế giới (Rust WASM)", "World Macro Chronicle (Rust WASM)")}</strong><div class="ext-muted" style="margin-top:6px">${esc(EXT.getWorldChronicle(snap ? snap.yr : 2026))}</div>${localMacroHtml}</div>`
      : "";

    const rustCard = `
      <div class="ext-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <strong>⚡ ${EXT.t("Động cơ Nhân khẩu & Thế giới (Rust WASM)", "Rust WASM Demographics & World Engine")}</strong>
          ${engineBadge}
        </div>
        ${demo ? `
          <div class="ext-grid" style="margin-top:8px">
            <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Sống thêm 10 năm", "+10yr Survival")}</div><strong>${demo.surv10Yr}%</strong></div>
            <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Sống tới 80 tuổi", "Reach Age 80")}</div><strong>${demo.survTo80}%</strong></div>
            <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Tuổi kỳ vọng hiện tại", "Cond. Life Exp.")}</div><strong>${demo.expectedDeathAge}</strong></div>
            <div class="ext-card" style="margin:0"><div class="ext-muted">${EXT.t("Bất ổn / Chiến sự", "Instability")}</div><strong>${demo.instabilityPct}%${demo.conflictActive ? " ⚔️" : ""}</strong></div>
          </div>
          <div class="ext-muted" style="margin-top:8px">
            ${EXT.fmt("Phân vị thu nhập thực tế (P10 / Trung vị P50 / P90): {0} / {1} / {2} $/năm", "Estimated income percentiles (P10 / P50 / P90): {0} / {1} / {2} $/yr", "$" + demo.p10.toLocaleString(), "$" + demo.p50.toLocaleString(), "$" + demo.p90.toLocaleString())}
          </div>` : ""}
        ${sum ? `
          <div class="ext-muted" style="margin-top:6px;padding-top:6px;border-top:1px solid var(--ext-border)">
            ${EXT.fmt("Chế độ thế giới: {0} · GDP TB toàn cầu: {1} · Nước tăng tốc: {2} · Điểm nóng xung đột: {3}", "World mode: {0} · Avg PPP: {1} · Booming nations: {2} · Active conflicts: {3}", wm, "$" + sum.avgPpp.toLocaleString(), sum.boomingCount, sum.conflictCount)}
            ${sum.topGrowthIso ? ` · ${EXT.t("Tăng mạnh nhất", "Top growth")}: ${esc(sum.topGrowthIso)} (+${sum.topGrowthPct}%)` : ""}
          </div>` : ""}
      </div>`;

    const logHtml = (EXT.oddsLog || []).length
      ? EXT.oddsLog.map((o) => `<div style="padding:5px 0;border-top:1px solid var(--ext-border)"><strong>${esc(o.label)}</strong> (${EXT.t("tuổi", "age")} ${o.age}, ${o.yr}) — ${EXT.t("Xác suất nền", "Base odds")}: <strong>${o.pct}%</strong></div>`).join("")
      : `<div class="ext-muted">${EXT.t("Chưa có quyết định xác suất mở rộng nào được ghi nhận trong kiếp này.", "No expanded probabilistic decisions recorded yet in this life.")}</div>`;

    return `${curHtml}${chronicleHtml}${rustCard}<div class="ext-card"><strong>${EXT.t("Nhật ký Xác suất Lựa chọn", "Decision Probability Log")}</strong><div style="margin-top:6px">${logHtml}</div></div>`;
  }

  function renderSettingsTab() {
    const on = EXT.isEnabled();
    const wm = EXT.getWorldMode ? EXT.getWorldMode() : "normal";
    const wSeed = EXT.getWorldSeed ? EXT.getWorldSeed() : "WORLD-2026";
    const confOn = EXT.isConflictEnabled ? EXT.isConflictEnabled() : true;
    const pacing = EXT.getEventPacing ? EXT.getEventPacing() : "balanced";
    return `
      <div class="ext-card">
        <strong>🌐 ${EXT.t("Chế độ Chỉ số Thế giới 210 Quốc gia & Xung đột", "210-Nation World Stat Mode & Local Conflict")}</strong>
        <p class="ext-muted" style="margin:6px 0">${EXT.t("Chọn chuẩn dữ liệu thực, xáo trộn chỉ số giữa 210 nước hoặc để thế giới tự biến động từng năm bằng Rust WASM.", "Choose real UN/WB data, correlate-shuffle 210 nations, or run year-by-year dynamic Rust WASM evolution.")}</p>
        <div class="ext-row">
          <button class="ext-tab ${wm === "normal" ? "active" : ""}" data-ext-wm="normal">🌍 ${EXT.t("Bình thường", "Normal")}</button>
          <button class="ext-tab ${wm === "shuffle" ? "active" : ""}" data-ext-wm="shuffle">🎲 ${EXT.t("Xáo trộn 210", "Shuffle 210")}</button>
          <button class="ext-tab ${wm === "dynamic" ? "active" : ""}" data-ext-wm="dynamic">⚡ ${EXT.t("Biến động · Rust", "Dynamic · Rust")}</button>
        </div>
        <div class="ext-row" style="margin-top:8px">
          <input id="ext-wseed-in" class="ext-input" style="flex:1;min-width:140px" value="${esc(wSeed)}" placeholder="WORLD-2026"/>
          <button class="ext-btn" id="ext-wseed-apply">${EXT.t("Áp dụng Seed", "Apply Seed")}</button>
          <button class="ext-btn" id="ext-wseed-reroll">↻ ${EXT.t("Đổi ngẫu nhiên", "Reroll")}</button>
        </div>
        <div class="ext-row" style="margin-top:8px">
          <button class="ext-tab ext-pill-warn ${confOn ? "active" : ""}" id="ext-conf-toggle">
            ⚔️ ${confOn ? EXT.t("Xung đột cục bộ: Bật (Phương án 1)", "Local Conflict: ON (Option 1)") : EXT.t("Xung đột cục bộ: Tắt", "Local Conflict: OFF")}
          </button>
        </div>
      </div>
      <div class="ext-card">
        <strong>🎚️ ${EXT.t("Nhịp Độ Xuất Hiện Sự Kiện (152+ Sự Kiện Mới)", "Event Pacing Density (152+ New Events)")}</strong>
        <p class="ext-muted" style="margin:6px 0">${EXT.t("Chọn nhịp độ vừa phải tự nhiên hoặc dày đặc nhiều ngã rẽ kịch tính liên tục qua từng năm.", "Choose balanced pacing or dense high-drama pacing with up to 2 expanded decisions per year.")}</p>
        <div class="ext-row">
          <button class="ext-tab ${pacing === "balanced" ? "active" : ""}" data-ext-pacing="balanced">⚖️ ${EXT.t("Chuẩn cân bằng (Mặc định)", "Balanced (Default)")}</button>
          <button class="ext-tab ${pacing === "dense" ? "active" : ""}" data-ext-pacing="dense">🔥 ${EXT.t("Dày đặc kịch tính", "Dense & Dramatic")}</button>
        </div>
      </div>
      <div class="ext-card">
        <strong>${EXT.t("Chế độ Song song: Bản Gốc 177 vs Mở rộng 210+", "Dual Mode: Vanilla 177 vs Expanded 210+")}</strong>
        <p class="ext-muted" style="margin:6px 0">${EXT.t("Chuyển về Bản Gốc 177 sẽ tắt toàn bộ mở rộng và chạy 100% nguyên bản 1in8b.life không chỉnh sửa.", "Switching to Vanilla 177 disables all hooks and runs 100% unmodified 1in8b.life.")}</p>
        <div class="ext-row">
          <button class="ext-btn ${on ? "accent" : ""}" id="ext-mode-exp">${EXT.t("✨ Chế độ Mở rộng (210 quốc gia)", "✨ Expanded Mode (210 nations)")}</button>
          <button class="ext-btn ${!on ? "accent" : ""}" id="ext-mode-van">${EXT.t("📄 Bản Gốc 1in8b (177 nước)", "📄 Vanilla 1in8b (177 nations)")}</button>
        </div>
      </div>
      <div class="ext-card">
        <strong>🎧 ${EXT.t("Âm thanh Môi trường Ngoại tuyến (WebAudio)", "Procedural Ambient Soundscape")}</strong>
        <p class="ext-muted" style="margin:6px 0">${EXT.t("Tạo tiếng sóng biển/mưa nhẹ bằng thuật toán, không tốn dung lượng APK.", "Zero-asset WebAudio ambient sound reacting to island/inland geography.")}</p>
        <button class="ext-btn ${EXT.audio.on ? "accent" : ""}" id="ext-audio-toggle">${EXT.audio.on ? EXT.t("🔇 Tắt âm môi trường", "🔇 Mute Ambient") : EXT.t("🔊 Bật âm môi trường", "🔊 Enable Ambient")}</button>
      </div>
      <div class="ext-card">
        <strong>💾 ${EXT.t("Sao lưu & Khôi phục Toàn bộ Tủ Kỷ niệm (.json)", "Full Offline Backup & Restore (.json)")}</strong>
        <p class="ext-muted" style="margin:6px 0">${EXT.t("Lưu toàn bộ Nhà tưởng niệm, Hộ chiếu 210 quốc gia và Gia phả thành tệp JSON để không mất khi đổi máy.", "Export Memorial lives, 210-nation Passport, and Dynasty trees to a JSON file.")}</p>
        <div class="ext-row">
          <button class="ext-btn accent" id="ext-backup-exp">${EXT.t("⬇️ Xuất bản sao lưu JSON", "⬇️ Export JSON Backup")}</button>
          <label class="ext-btn" style="cursor:pointer">${EXT.t("⬆️ Nhập file JSON", "⬆️ Import JSON")}<input type="file" id="ext-backup-imp" accept="application/json,.json" style="display:none"/></label>
        </div>
      </div>`;
  }

  function renderChangelogTab() {
    if (EXT.markUpdateSeen) EXT.markUpdateSeen();
    EXT.refreshToolbar();
    const list = EXT.CHANGELOG || [];
    return list.map((rel, idx) => `
      <div class="ext-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <strong>v${esc(rel.version)}${idx === 0 ? '<span class="ext-badge-new">' + EXT.t("MỚI", "LATEST") + '</span>' : ""}</strong>
          <span class="ext-muted">${esc(rel.date)} · build ${rel.code}</span>
        </div>
        <div style="font-weight:600;margin-top:4px">${esc(EXT.t(rel.title.vi, rel.title.en))}</div>
        <ul style="margin:6px 0 0 18px;padding:0">
          ${rel.items.map((it) => `<li style="margin-bottom:4px">${esc(EXT.t(it.vi, it.en))}</li>`).join("")}
        </ul>
      </div>`).join("");
  }

  function renderModalBody() {
    const body = document.getElementById("ext-modal-body");
    if (!body) return;
    if (activeTab === "atlas") body.innerHTML = renderAtlasTab();
    else if (activeTab === "bonds") body.innerHTML = renderBondsTab();
    else if (activeTab === "dynasty") body.innerHTML = renderDynastyTab();
    else if (activeTab === "bio") body.innerHTML = renderBioTab();
    else if (activeTab === "seed") body.innerHTML = renderSeedTab();
    else if (activeTab === "pulse") body.innerHTML = renderPulseTab();
    else if (activeTab === "odds") body.innerHTML = renderOddsTab();
    else if (activeTab === "changelog") body.innerHTML = renderChangelogTab();
    else body.innerHTML = renderSettingsTab();

    document.querySelectorAll("#ext-modal .ext-tabs .ext-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.extTab === activeTab);
    });
    bindBodyEvents();
  }

  function bindBodyEvents() {
    const qInput = document.getElementById("ext-atlas-q");
    if (qInput) {
      qInput.addEventListener("input", (e) => {
        atlasQuery = e.target.value;
        renderModalBody();
        const el = document.getElementById("ext-atlas-q");
        if (el) { el.focus(); el.setSelectionRange(atlasQuery.length, atlasQuery.length); }
      });
    }
    document.querySelectorAll("[data-ext-af]").forEach((b) => {
      b.onclick = () => { atlasFilter = b.dataset.extAf; renderModalBody(); };
    });
    document.querySelectorAll("[data-ext-spawn]").forEach((el) => {
      el.onclick = () => {
        const iso = el.dataset.extSpawn;
        closeModal();
        EXT.startSeededLife("ATLAS-" + iso + "-" + Math.floor(Math.random() * 9000 + 1000), iso, {});
      };
    });
    const heirBtn = document.getElementById("ext-heir-btn");
    if (heirBtn) heirBtn.onclick = () => { closeModal(); EXT.startHeirLife(); };

    const seedGo = document.getElementById("ext-seed-go");
    if (seedGo) seedGo.onclick = () => {
      const val = (document.getElementById("ext-seed-in") || {}).value || EXT.dailySeedCode();
      closeModal();
      EXT.startSeededLife(val);
    };
    const seedDaily = document.getElementById("ext-seed-daily");
    if (seedDaily) seedDaily.onclick = () => {
      closeModal();
      EXT.startSeededLife(EXT.dailySeedCode());
    };
    document.querySelectorAll("[data-ext-pack]").forEach((b) => {
      b.onclick = () => { closeModal(); EXT.startRegionalPack(b.dataset.extPack); };
    });
    const snapBtn = document.getElementById("ext-snap-now");
    if (snapBtn) snapBtn.onclick = () => {
      if (EXT.captureSnapshot(true)) {
        EXT.showToast(EXT.t("Đã lưu mốc ngã rẽ tuổi hiện tại!", "Saved What-If checkpoint!"));
        renderModalBody();
      } else {
        EXT.showToast(EXT.t("Hãy đang sống trong một kiếp để lưu mốc.", "Start a life first to save a checkpoint."));
      }
    };
    document.querySelectorAll("[data-ext-branch]").forEach((b) => {
      b.onclick = () => { closeModal(); EXT.branchFromSnapshot(Number(b.dataset.extBranch)); };
    });
    document.querySelectorAll("[data-ext-wm]").forEach((b) => {
      b.onclick = () => {
        const wm = b.dataset.extWm;
        if (EXT.setWorldMode) EXT.setWorldMode(wm);
        EXT.refreshStartBar();
        EXT.refreshToolbar();
        renderModalBody();
        const labelMap = {
          normal: EXT.t("🌍 Chế độ Bình thường (Dữ liệu thực)", "🌍 Normal Mode (Real Data)"),
          shuffle: EXT.t("🎲 Chế độ Xáo trộn 210 nước", "🎲 Shuffle 210 Mode"),
          dynamic: EXT.t("⚡ Chế độ Thế giới Biến động", "⚡ Dynamic World Mode")
        };
        EXT.showToast(labelMap[wm] || wm);
      };
    });
    const wSeedApply = document.getElementById("ext-wseed-apply");
    if (wSeedApply) wSeedApply.onclick = () => {
      const v = (document.getElementById("ext-wseed-in") || {}).value || "WORLD-2026";
      if (EXT.setWorldSeed) EXT.setWorldSeed(v);
      EXT.refreshStartBar();
      renderModalBody();
      EXT.showToast(EXT.fmt("Đã áp dụng World Seed: {0}", "Applied World Seed: {0}", v));
    };
    const wSeedReroll = document.getElementById("ext-wseed-reroll");
    if (wSeedReroll) wSeedReroll.onclick = () => {
      const s = EXT.rerollWorldSeed ? EXT.rerollWorldSeed() : "";
      EXT.refreshStartBar();
      renderModalBody();
      EXT.showToast(EXT.fmt("🎲 Đã xáo trộn theo Seed mới: {0}", "🎲 Rerolled World Seed: {0}", s));
    };
    const confToggle = document.getElementById("ext-conf-toggle");
    if (confToggle) confToggle.onclick = () => {
      const next = !(EXT.isConflictEnabled ? EXT.isConflictEnabled() : true);
      if (EXT.setConflictEnabled) EXT.setConflictEnabled(next);
      EXT.refreshStartBar();
      renderModalBody();
      EXT.showToast(next ? EXT.t("⚔️ Đã bật Xung đột cục bộ", "⚔️ Local Conflict enabled") : EXT.t("🕊️ Đã tắt Xung đột cục bộ", "🕊️ Local Conflict disabled"));
    };
    document.querySelectorAll("[data-ext-pacing]").forEach((b) => {
      b.onclick = () => {
        const mode = b.dataset.extPacing;
        if (EXT.setEventPacing) EXT.setEventPacing(mode);
        EXT.refreshStartBar();
        renderModalBody();
        EXT.showToast(mode === "dense" ? EXT.t("🔥 Nhịp độ Dày đặc kịch tính", "🔥 Dense Event Pacing enabled") : EXT.t("⚖️ Nhịp độ Chuẩn cân bằng", "⚖️ Balanced Event Pacing enabled"));
      };
    });
    document.querySelectorAll("[data-ext-proj]").forEach((b) => {
      b.onclick = () => {
        const res = EXT.startLifeProject && EXT.startLifeProject(b.dataset.extProj);
        EXT.showToast(res && res.ok ? EXT.t("🧭 Đã khởi động Dự án Tâm huyết!", "🧭 Started Life Project!") : EXT.t("Không thể bắt đầu dự án lúc này.", "Cannot start project right now."));
        renderModalBody();
      };
    });
    const projCancel = document.getElementById("ext-proj-cancel");
    if (projCancel) projCancel.onclick = () => {
      if (EXT.cancelLifeProject) EXT.cancelLifeProject();
      renderModalBody();
    };
    document.querySelectorAll("[data-ext-migpw]").forEach((b) => {
      b.onclick = () => { migPathway = Number(b.dataset.extMigpw) || 0; renderModalBody(); };
    });
    document.querySelectorAll("[data-ext-migo]").forEach((b) => {
      b.onclick = () => {
        const res = EXT.executeProactiveMigration && EXT.executeProactiveMigration(b.dataset.extMigo, migPathway);
        if (res && res.msg) EXT.showToast(res.msg);
        if (res && res.migrated) closeModal();
        else renderModalBody();
      };
    });
    const bioCopy = document.getElementById("ext-bio-copy");
    if (bioCopy) bioCopy.onclick = () => {
      const bio = typeof S !== "undefined" && S && EXT.buildLifeBiography ? EXT.buildLifeBiography(S) : null;
      if (bio && bio.plainText) {
        try {
          if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(bio.plainText);
          }
        } catch (_) {}
        EXT.showToast(EXT.t("📋 Đã sao chép Tiểu sử cuộc đời!", "📋 Copied Life Biography!"));
      }
    };

    const modeExp = document.getElementById("ext-mode-exp");
    if (modeExp) modeExp.onclick = () => EXT.setEnabled(true);
    const modeVan = document.getElementById("ext-mode-van");
    if (modeVan) modeVan.onclick = () => EXT.setEnabled(false);

    const audBtn = document.getElementById("ext-audio-toggle");
    if (audBtn) audBtn.onclick = () => { EXT.audio.toggle(); renderModalBody(); };

    const expBtn = document.getElementById("ext-backup-exp");
    if (expBtn) expBtn.onclick = () => {
      const ok = EXT.exportBackup();
      EXT.showToast(ok ? EXT.t("Đã xuất tệp sao lưu JSON!", "Exported JSON backup!") : EXT.t("Không thể xuất tệp.", "Export failed."));
    };
    const impIn = document.getElementById("ext-backup-imp");
    if (impIn) impIn.onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const n = EXT.importBackup(String(reader.result || ""));
          EXT.showToast(EXT.fmt("Đã khôi phục {0} mục dữ liệu! Đang tải lại...", "Restored {0} keys! Reloading...", n));
          setTimeout(() => location.reload(), 900);
        } catch (_) {
          EXT.showToast(EXT.t("File JSON sao lưu không hợp lệ.", "Invalid backup JSON file."));
        }
      };
      reader.readAsText(file);
    };
  }

  function openModal(tab) {
    if (tab) activeTab = tab;
    const scrim = document.getElementById("ext-modal-scrim");
    if (!scrim) return;
    scrim.classList.add("open");
    renderModalBody();
  }

  function closeModal() {
    const scrim = document.getElementById("ext-modal-scrim");
    if (scrim) scrim.classList.remove("open");
  }

  EXT.onDeathUI = function () {
    EXT.showToast(EXT.t("📖 Mở Tiểu sử để đọc trọn đời hoặc 🌳 Gia phả 2.0 chơi tiếp đời con!", "📖 Check Biography Chronicle or 🌳 Dynasty 2.0 to play the heir!"));
  };

  EXT.refreshStartBar = function () {
    if (typeof document === "undefined" || !EXT.isEnabled()) return;
    let bar = document.getElementById("ext-start-bar");
    if (!bar) {
      const intro = document.getElementById("intro");
      const startBtn = document.getElementById("startBtn");
      const ctaRow = startBtn && startBtn.closest ? startBtn.closest(".ctarow") : null;
      if (!intro || !ctaRow) return;
      bar = document.createElement("div");
      bar.id = "ext-start-bar";
      ctaRow.parentNode.insertBefore(bar, ctaRow);
    }
    const wm = EXT.getWorldMode ? EXT.getWorldMode() : "normal";
    const confOn = EXT.isConflictEnabled ? EXT.isConflictEnabled() : true;
    const pacing = EXT.getEventPacing ? EXT.getEventPacing() : "balanced";
    const ws = EXT.wasmStatus || { engine: "js-fallback" };
    const subMap = {
      normal: EXT.t("Chuẩn dữ liệu thực LHQ/WB cho 210 quốc gia", "Real UN/WB baseline data for all 210 nations"),
      shuffle: EXT.t("Xáo trộn tương quan chỉ số & trọng số sinh 210 nước bằng Rust WASM", "Correlated shuffle of stats & birth weights across 210 nations via Rust WASM"),
      dynamic: EXT.t("210 quốc gia tự tiến hóa kinh tế, dân số & khủng hoảng từng năm bằng Rust WASM", "Year-by-year economic, demographic & crisis evolution across 210 nations via Rust WASM")
    };
    bar.innerHTML = `
      <div class="ext-start-top">
        <div class="ext-start-pills">
          <strong>🌐 ${EXT.t("Chế độ Thế giới", "World Mode")}:</strong>
          <button type="button" class="ext-tab ${wm === "normal" ? "active" : ""}" data-ext-start-wm="normal">🌍 ${EXT.t("Bình thường", "Normal")}</button>
          <button type="button" class="ext-tab ${wm === "shuffle" ? "active" : ""}" data-ext-start-wm="shuffle">🎲 ${EXT.t("Xáo trộn 210", "Shuffle 210")}</button>
          ${wm === "shuffle" ? `<button type="button" class="ext-tab" id="ext-start-reroll" title="${EXT.t("Xáo trộn lại", "Reroll")}">↻</button>` : ""}
          <button type="button" class="ext-tab ${wm === "dynamic" ? "active" : ""}" data-ext-start-wm="dynamic">⚡ ${EXT.t("Biến động · Rust", "Dynamic · Rust")}</button>
        </div>
        <div class="ext-start-pills">
          <button type="button" class="ext-tab ${pacing === "dense" ? "active" : ""}" id="ext-start-pacing">
            🎚️ ${pacing === "dense" ? EXT.t("Sự kiện: Dày đặc", "Pacing: Dense") : EXT.t("Sự kiện: Chuẩn", "Pacing: Balanced")}
          </button>
          <button type="button" class="ext-tab ext-pill-warn ${confOn ? "active" : ""}" id="ext-start-conf">
            ⚔️ ${confOn ? EXT.t("Xung đột: Bật", "Conflict: ON") : EXT.t("Xung đột: Tắt", "Conflict: OFF")}
          </button>
        </div>
      </div>
      <div class="ext-muted" style="margin-top:6px">
        ${esc(subMap[wm] || "")} · <span>${ws.engine === "rust-wasm" ? "⚡ Rust WASM" : "JS Engine"}</span>
      </div>`;

    bar.querySelectorAll("[data-ext-start-wm]").forEach((btn) => {
      btn.onclick = () => {
        const nextWm = btn.dataset.extStartWm;
        if (EXT.setWorldMode) EXT.setWorldMode(nextWm);
        EXT.refreshStartBar();
        EXT.refreshToolbar();
        const modal = document.getElementById("ext-modal-scrim");
        if (modal && modal.classList.contains("open") && activeTab === "settings") renderModalBody();
      };
    });
    const reroll = document.getElementById("ext-start-reroll");
    if (reroll) {
      reroll.onclick = () => {
        const s = EXT.rerollWorldSeed ? EXT.rerollWorldSeed() : "";
        EXT.refreshStartBar();
        EXT.showToast(EXT.fmt("🎲 Seed thế giới mới: {0}", "🎲 New World Seed: {0}", s));
      };
    }
    const paceBtn = document.getElementById("ext-start-pacing");
    if (paceBtn) {
      paceBtn.onclick = () => {
        const nextP = (EXT.getEventPacing && EXT.getEventPacing() === "dense") ? "balanced" : "dense";
        if (EXT.setEventPacing) EXT.setEventPacing(nextP);
        EXT.refreshStartBar();
        const modal = document.getElementById("ext-modal-scrim");
        if (modal && modal.classList.contains("open") && activeTab === "settings") renderModalBody();
      };
    }
    const confBtn = document.getElementById("ext-start-conf");
    if (confBtn) {
      confBtn.onclick = () => {
        const next = !(EXT.isConflictEnabled ? EXT.isConflictEnabled() : true);
        if (EXT.setConflictEnabled) EXT.setConflictEnabled(next);
        EXT.refreshStartBar();
        const modal = document.getElementById("ext-modal-scrim");
        if (modal && modal.classList.contains("open") && activeTab === "settings") renderModalBody();
      };
    }
  };

  EXT.refreshToolbar = function () {
    if (typeof document === "undefined") return;
    const btn = document.getElementById("ext-fab-main");
    if (!btn) return;
    const dot = EXT.hasUnreadUpdate && EXT.hasUnreadUpdate() ? ' <span class="ext-dot" aria-label="New update"></span>' : "";
    if (!EXT.isEnabled()) {
      btn.innerHTML = esc(EXT.t("📄 Gốc 177 · Bật Mở rộng 210", "📄 Vanilla 177 · Enable 210+")) + dot;
    } else {
      const n = Object.keys(EXT.getPassport().countries || {}).length;
      const wm = EXT.getWorldMode ? EXT.getWorldMode() : "normal";
      const wmIcon = wm === "shuffle" ? "🎲" : wm === "dynamic" ? "⚡" : "🌍";
      btn.innerHTML = "✨ 210 · " + wmIcon + " " + n + dot;
    }
    if (!document.getElementById("ext-start-bar")) {
      EXT.refreshStartBar();
    }
  };

  function mountUI() {
    if (document.getElementById("ext-dock")) return;
    const dock = document.createElement("div");
    dock.id = "ext-dock";
    if (!EXT.isEnabled()) {
      dock.innerHTML = `<button type="button" class="ext-fab" id="ext-fab-main">${EXT.t("📄 Gốc 177 · Bật Mở rộng 210", "📄 Vanilla 177 · Enable 210+")}</button>`;
      document.body.appendChild(dock);
      document.getElementById("ext-fab-main").onclick = () => EXT.setEnabled(true);
      return;
    }

    dock.innerHTML = `<button type="button" class="ext-fab primary" id="ext-fab-main">✨ 210</button>`;
    document.body.appendChild(dock);

    const scrim = document.createElement("div");
    scrim.id = "ext-modal-scrim";
    scrim.innerHTML = `
      <div id="ext-modal" role="dialog" aria-modal="true">
        <div class="ext-head">
          <h3>✨ 1in8b ${EXT.t("Bản Mở rộng · 210 Quốc gia", "Expanded · 210 Nations")}</h3>
          <button type="button" class="ext-close" id="ext-close-btn" aria-label="Close">×</button>
        </div>
        <div class="ext-tabs">
          <button type="button" class="ext-tab" data-ext-tab="atlas">🌍 ${EXT.t("Hộ chiếu 210", "Atlas 210")}</button>
          <button type="button" class="ext-tab" data-ext-tab="bonds">🕸️ ${EXT.t("Nhân duyên & Dự án", "Bonds & Projects")}</button>
          <button type="button" class="ext-tab" data-ext-tab="dynasty">🌳 ${EXT.t("Gia phả 2.0", "Dynasty 2.0")}</button>
          <button type="button" class="ext-tab" data-ext-tab="bio">📖 ${EXT.t("Tiểu sử", "Biography")}</button>
          <button type="button" class="ext-tab" data-ext-tab="seed">🔀 ${EXT.t("Seed & What-If", "Seed & What-If")}</button>
          <button type="button" class="ext-tab" data-ext-tab="pulse">📡 ${EXT.t("Nhịp sống", "Pulse")}</button>
          <button type="button" class="ext-tab" data-ext-tab="odds">📊 ${EXT.t("Xác suất", "Odds")}</button>
          <button type="button" class="ext-tab" data-ext-tab="changelog">📋 ${EXT.t("Nhật ký", "Updates")}</button>
          <button type="button" class="ext-tab" data-ext-tab="settings">⚙️ ${EXT.t("Chế độ & Lưu", "Mode & Backup")}</button>
        </div>
        <div class="ext-body" id="ext-modal-body"></div>
      </div>`;
    document.body.appendChild(scrim);

    const toast = document.createElement("div");
    toast.id = "ext-toast";
    document.body.appendChild(toast);

    document.getElementById("ext-fab-main").onclick = () => openModal(EXT.hasUnreadUpdate && EXT.hasUnreadUpdate() ? "changelog" : undefined);
    document.getElementById("ext-close-btn").onclick = closeModal;
    scrim.onclick = (e) => { if (e.target === scrim) closeModal(); };
    scrim.querySelectorAll("[data-ext-tab]").forEach((b) => {
      b.onclick = () => { activeTab = b.dataset.extTab; renderModalBody(); };
    });

    EXT.refreshStartBar();
    EXT.refreshToolbar();
    if (EXT.hasUnreadUpdate && EXT.hasUnreadUpdate()) {
      setTimeout(() => {
        EXT.showToast(EXT.fmt("📋 Cập nhật mới v{0} — chạm ✨ 210 để xem Nhật ký!", "📋 Updated to v{0} — tap ✨ 210 to see What's New!", EXT.VERSION));
      }, 900);
    }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountUI);
    } else {
      mountUI();
    }
  }
})();
