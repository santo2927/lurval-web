/* Analítica propia de Lurval: sin cookies, sin IP, sin huella. Respeta Do Not Track. ~1 KB. */
(function () {
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;
  var E = "https://billing.lurval.com/api/e";
  var q = new URLSearchParams(location.search), K = "lv_utm", u = {};
  try {
    if (q.get("utm_source")) { u = { s: q.get("utm_source"), m: q.get("utm_medium") || "", c: q.get("utm_campaign") || "" }; sessionStorage.setItem(K, JSON.stringify(u)); }
    else { u = JSON.parse(sessionStorage.getItem(K) || "{}"); }
  } catch (e) { u = {}; }
  function send(ev) {
    var b = JSON.stringify({ e: ev, p: location.pathname, r: document.referrer, u: u });
    if (navigator.sendBeacon) navigator.sendBeacon(E, new Blob([b], { type: "text/plain" }));
    else fetch(E, { method: "POST", body: b, keepalive: true, mode: "no-cors" });
  }
  send("pageview");
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("a,button") : null;
    if (!el) return;
    var t = ((el.getAttribute("href") || "") + " " + (el.textContent || "")).toLowerCase();
    if (/buy\.stripe\.com|reservar|reserva/.test(t)) send("reserve_click");
    else if (/demo|probar|prueba|ver c[oó]mo|empezar/.test(t)) send("demo_open");
  }, true);
  document.addEventListener("submit", function () { send("email_submit"); }, true);
})();
