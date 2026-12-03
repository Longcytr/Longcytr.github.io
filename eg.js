(function () {
  try {
    if (location.hostname !== '1in8b.life' || navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
    if (Date.now() < Date.parse('2026-11-23T15:00:00Z')) return;
    var m = /^\/([a-z]{2}(?:-hans)?)\/edu\/?$/.exec(location.pathname);
    if (!m) return;
    var body = JSON.stringify({ e: 'eduguide', k: m[1] });
    if (!(navigator.sendBeacon && navigator.sendBeacon('/api/e', body))) fetch('/api/e', { method: 'POST', body: body, keepalive: true }).catch(function () { });
  } catch (e) { }
})();
