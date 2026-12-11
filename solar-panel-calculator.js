/* Load & Lantern: solar panel calculator for power stations. https://loadandlantern.com
   Runs in your browser. The tool doesn't store or send what you type. This area is masked in our Microsoft Clarity recordings,
   though Clarity can still record clicks. The tool's code loads from jsDelivr, which receives your IP address.
   Station data: the maker-stated capacity and solar input on our listings, checked 2 Dec 2026 to 7 Dec 2026. */
(function (root) {
  "use strict";
  var DATA = {"checked":"2 Dec 2026 to 7 Dec 2026","default":"ecoflow-delta-3","stations":[{"slug":"allpowers-p1800","name":"ALLPOWERS P1800","wh":1024,"cap_text":"1,024","solar_text":"650 W max, 11-60 V","cap_w":650,"note":null,"volts":"11 to 60 V"},{"slug":"allpowers-r3500","name":"ALLPOWERS R3500","wh":3168,"cap_text":"3,168","solar_text":"2,000 W max, 12-150 V","cap_w":2000,"note":null,"volts":"12 to 150 V"},{"slug":"anker-solix-c1000-gen-2","name":"Anker SOLIX C1000 Gen 2","wh":1024,"cap_text":"1,024","solar_text":"600 W max","cap_w":600,"note":null,"volts":null},{"slug":"anker-solix-c2000-gen-2","name":"Anker SOLIX C2000 Gen 2","wh":2048,"cap_text":"2,048","solar_text":"800 W max","cap_w":800,"note":null,"volts":null},{"slug":"anker-solix-f3000","name":"Anker SOLIX F3000","wh":3072,"cap_text":"3,072","solar_text":"2,400 W max","cap_w":2400,"note":null,"volts":null},{"slug":"anker-solix-s2000","name":"Anker SOLIX S2000","wh":2010,"cap_text":"2,010","solar_text":"not stated by the maker","cap_w":null,"note":null,"volts":null},{"slug":"bluetti-ac180","name":"BLUETTI AC180","wh":1152,"cap_text":"1,152","solar_text":"500 W max","cap_w":500,"note":null,"volts":null},{"slug":"bluetti-apex-200","name":"BLUETTI Apex 200","wh":2560,"cap_text":"2,560","solar_text":"3,000 W max: 2,000 W through MC4 (60-280 V) plus 1,000 W through XT60 (12-60 V)","cap_w":3000,"note":"We check against the 3,000 W total; each input has its own limit and voltage range.","volts":null},{"slug":"bluetti-elite-10-mini","name":"BLUETTI Elite 10 Mini","wh":128,"cap_text":"128","solar_text":"100 W max","cap_w":100,"note":null,"volts":null},{"slug":"bluetti-elite-100-mini","name":"BLUETTI Elite 100 mini","wh":1004.8,"cap_text":"1,004.8","solar_text":"350 W max","cap_w":350,"note":null,"volts":null},{"slug":"bluetti-elite-100-v2","name":"BLUETTI Elite 100 V2","wh":1024,"cap_text":"1,024","solar_text":"1,000 W max","cap_w":1000,"note":null,"volts":null},{"slug":"bluetti-elite-200-v2","name":"BLUETTI Elite 200 V2","wh":2080,"cap_text":"2,080","solar_text":"1,000 W max","cap_w":1000,"note":null,"volts":null},{"slug":"bluetti-elite-30-mini","name":"BLUETTI Elite 30 mini","wh":288,"cap_text":"288","solar_text":"100 W max","cap_w":100,"note":null,"volts":null},{"slug":"bluetti-elite-30-v2","name":"BLUETTI Elite 30 V2","wh":288,"cap_text":"288","solar_text":"200 W max","cap_w":200,"note":null,"volts":null},{"slug":"bluetti-elite-300","name":"BLUETTI Elite 300","wh":3014.4,"cap_text":"3,014.4","solar_text":"1,200 W max","cap_w":1200,"note":null,"volts":null},{"slug":"bluetti-elite-400","name":"BLUETTI Elite 400","wh":3840,"cap_text":"3,840","solar_text":"1,000 W max","cap_w":1000,"note":null,"volts":null},{"slug":"bluetti-handsfree-1","name":"BLUETTI Handsfree 1","wh":268.8,"cap_text":"268.8","solar_text":"200 W max","cap_w":200,"note":null,"volts":null},{"slug":"bluetti-handsfree-2","name":"BLUETTI Handsfree 2","wh":512,"cap_text":"512","solar_text":"350 W max","cap_w":350,"note":null,"volts":null},{"slug":"bluetti-pioneer-na","name":"BLUETTI Pioneer Na","wh":900,"cap_text":"900","solar_text":"500 W max, 12-60 V","cap_w":500,"note":null,"volts":"12 to 60 V"},{"slug":"bluetti-premium-100-v2","name":"BLUETTI Premium 100 V2","wh":1024,"cap_text":"1,024","solar_text":"1,000 W max","cap_w":1000,"note":null,"volts":null},{"slug":"dabbsson-1000l","name":"Dabbsson 1000L","wh":1008,"cap_text":"1,008","solar_text":"600 W max, 12-60 V","cap_w":600,"note":null,"volts":"12 to 60 V"},{"slug":"dabbsson-2000l","name":"Dabbsson 2000L","wh":2048,"cap_text":"2,048","solar_text":"800 W max, 12-60 V","cap_w":800,"note":null,"volts":"12 to 60 V"},{"slug":"dabbsson-3000l","name":"Dabbsson 3000L","wh":3072,"cap_text":"3,072","solar_text":"1,200 W max, 12-60 V","cap_w":1200,"note":null,"volts":"12 to 60 V"},{"slug":"dabbsson-300e","name":"Dabbsson 300E","wh":298,"cap_text":"298","solar_text":"120 W max, 12-30 V","cap_w":120,"note":null,"volts":"12 to 30 V"},{"slug":"dabbsson-600l","name":"Dabbsson 600L","wh":768,"cap_text":"768","solar_text":"200 W max, 12-30 V","cap_w":200,"note":null,"volts":"12 to 30 V"},{"slug":"dabbsson-dbs1000-pro","name":"Dabbsson DBS1000 Pro","wh":1024,"cap_text":"1,024","solar_text":"1,200 W max, 12-60 V","cap_w":1200,"note":null,"volts":"12 to 60 V"},{"slug":"dabbsson-dbs1300","name":"Dabbsson DBS1300","wh":1330,"cap_text":"1,330","solar_text":"400 W max, 12-60 V","cap_w":400,"note":null,"volts":"12 to 60 V"},{"slug":"dabbsson-dbs1400-pro","name":"Dabbsson DBS1400 Pro","wh":1382,"cap_text":"1,382","solar_text":"1,200 W max, 12-60 V","cap_w":1200,"note":null,"volts":"12 to 60 V"},{"slug":"dabbsson-dbs2100-pro","name":"Dabbsson DBS2100 Pro","wh":2150,"cap_text":"2,150","solar_text":"1,200 W max, 12-60 V","cap_w":1200,"note":null,"volts":"12 to 60 V"},{"slug":"dabbsson-dbs2300","name":"Dabbsson DBS2300","wh":2330,"cap_text":"2,330","solar_text":"600 W max, 12-60 V","cap_w":600,"note":null,"volts":"12 to 60 V"},{"slug":"dabbsson-dbs2300-plus","name":"Dabbsson DBS2300 Plus","wh":2330,"cap_text":"2,330","solar_text":"800 W max, 12-60 V","cap_w":800,"note":null,"volts":"12 to 60 V"},{"slug":"dabbsson-dbs3500","name":"Dabbsson DBS3500","wh":3430,"cap_text":"3,430","solar_text":"2,400 W max, 12-150 V","cap_w":2400,"note":null,"volts":"12 to 150 V"},{"slug":"ecoflow-delta-2-max","name":"EcoFlow DELTA 2 Max","wh":2048,"cap_text":"2,048","solar_text":"500 W per port, 1,000 W with both ports, 11-60 V","cap_w":1000,"note":"We check against the 1,000 W the maker states for both ports together.","volts":"11 to 60 V"},{"slug":"ecoflow-delta-3","name":"EcoFlow DELTA 3","wh":1024,"cap_text":"1,024","solar_text":"500 W max, 11-60 V","cap_w":500,"note":null,"volts":"11 to 60 V"},{"slug":"ecoflow-delta-3-classic","name":"EcoFlow DELTA 3 Classic","wh":1024,"cap_text":"1,024","solar_text":"500 W max","cap_w":500,"note":null,"volts":null},{"slug":"ecoflow-delta-3-max","name":"EcoFlow DELTA 3 Max","wh":2048,"cap_text":"2,048","solar_text":"500 W max","cap_w":500,"note":null,"volts":null},{"slug":"ecoflow-delta-3-plus","name":"EcoFlow DELTA 3 Plus","wh":1024,"cap_text":"1,024","solar_text":"1,000 W max","cap_w":1000,"note":null,"volts":null},{"slug":"ecoflow-delta-3-ultra","name":"EcoFlow DELTA 3 Ultra","wh":3072,"cap_text":"3,072","solar_text":"800 W max","cap_w":800,"note":null,"volts":null},{"slug":"ecoflow-delta-3-ultra-plus","name":"EcoFlow DELTA 3 Ultra Plus","wh":3072,"cap_text":"3,072","solar_text":"1,600 W max","cap_w":1600,"note":null,"volts":null},{"slug":"ecoflow-delta-3000-gen4","name":"EcoFlow DELTA 3000 Gen4","wh":3072,"cap_text":"3,072","solar_text":"1,000 W max","cap_w":1000,"note":null,"volts":null},{"slug":"ecoflow-delta-3800-gen4","name":"EcoFlow DELTA 3800 Gen4","wh":3763,"cap_text":"3,763","solar_text":"2,000 W max","cap_w":2000,"note":null,"volts":null},{"slug":"ecoflow-river-2-pro","name":"EcoFlow RIVER 2 Pro","wh":768,"cap_text":"768","solar_text":"220 W max","cap_w":220,"note":null,"volts":null},{"slug":"ecoflow-river-260-gen4","name":"EcoFlow RIVER 260 Gen4","wh":256,"cap_text":"256","solar_text":"110 W max, through an optional USB-C cable","cap_w":110,"note":null,"volts":null},{"slug":"ecoflow-river-520-gen4","name":"EcoFlow RIVER 520 Gen4","wh":512,"cap_text":"512","solar_text":"110 W max, through an optional USB-C cable","cap_w":110,"note":null,"volts":null},{"slug":"goal-zero-yeti-1000","name":"Goal Zero Yeti 1000","wh":998.4,"cap_text":"998.4","solar_text":"900 W max, combined inputs","cap_w":900,"note":null,"volts":null},{"slug":"goal-zero-yeti-1500","name":"Goal Zero Yeti 1500","wh":1505,"cap_text":"1,505","solar_text":"900 W max, combined inputs","cap_w":900,"note":null,"volts":null},{"slug":"goal-zero-yeti-500","name":"Goal Zero Yeti 500","wh":499.2,"cap_text":"499.2","solar_text":"200 W max","cap_w":200,"note":null,"volts":null},{"slug":"goal-zero-yeti-700","name":"Goal Zero Yeti 700","wh":677,"cap_text":"677","solar_text":"200 W max","cap_w":200,"note":null,"volts":null},{"slug":"goal-zero-yeti-pro-4000","name":"Goal Zero Yeti PRO 4000","wh":3993.6,"cap_text":"3,993.6","solar_text":"3,000 W max","cap_w":3000,"note":null,"volts":null},{"slug":"jackery-explorer-1500-ultra","name":"Jackery Explorer 1500 Ultra","wh":1536,"cap_text":"1,536","solar_text":"800 W max, 16-60 V","cap_w":800,"note":null,"volts":"16 to 60 V"},{"slug":"jackery-explorer-1500-v2","name":"Jackery Explorer 1500 v2","wh":1536,"cap_text":"1,536","solar_text":"400 W max through two DC 8 mm ports, 16-60 V","cap_w":400,"note":null,"volts":"16 to 60 V"},{"slug":"jackery-explorer-2000-v2","name":"Jackery Explorer 2000 v2","wh":2042,"cap_text":"2,042","solar_text":"400 W max","cap_w":400,"note":null,"volts":null},{"slug":"jackery-explorer-300-v2","name":"Jackery Explorer 300 v2","wh":288,"cap_text":"288","solar_text":"not stated by the maker","cap_w":null,"note":null,"volts":null},{"slug":"oupes-exodus-350","name":"OUPES Exodus 350","wh":288,"cap_text":"288","solar_text":"240 W max, 12-35 V","cap_w":240,"note":null,"volts":"12 to 35 V"},{"slug":"oupes-exodus-700","name":"OUPES Exodus 700","wh":576,"cap_text":"576","solar_text":"240 W max, 12-35 V","cap_w":240,"note":null,"volts":"12 to 35 V"},{"slug":"oupes-guardian-6000-v2","name":"OUPES Guardian 6000 V2","wh":4608,"cap_text":"4,608","solar_text":"2,100 W max per input, two inputs, 12-175 V","cap_w":2100,"note":"We check against one input (2,100 W). The maker states two inputs.","volts":"12 to 175 V"},{"slug":"oupes-mega-1-lite","name":"OUPES Mega 1 Lite","wh":1024,"cap_text":"1,024","solar_text":"800 W max, 12-78 V","cap_w":800,"note":null,"volts":"12 to 78 V"},{"slug":"oupes-mega-2-v2","name":"OUPES Mega 2 V2","wh":2048,"cap_text":"2,048","solar_text":"1,000 W max, 12-90 V","cap_w":1000,"note":null,"volts":"12 to 90 V"},{"slug":"pecron-f1000lfp","name":"PECRON F1000LFP","wh":960,"cap_text":"960","solar_text":"600 W max, 11-60 V","cap_w":600,"note":null,"volts":"11 to 60 V"},{"slug":"vtoman-jump-1800","name":"VTOMAN Jump 1800","wh":1408,"cap_text":"1,408","solar_text":"400 W max, 12-60 V","cap_w":400,"note":null,"volts":"12 to 60 V"},{"slug":"vtoman-jump-300","name":"VTOMAN Jump 300","wh":230.4,"cap_text":"230.4","solar_text":"60 W max, 11-30 V","cap_w":60,"note":null,"volts":"11 to 30 V"}]};
  var LOSS = 0.86; // PVWatts default system losses of 14% (pvwatts.nlr.gov)
  // ---------- math (also used by the tests) ----------
  function n(v) {
    if (v === null || v === undefined) return NaN;
    var s = String(v).replace(/,/g, "").trim();
    if (s === "") return NaN;
    var x = Number(s);
    return isFinite(x) ? x : NaN;
  }
  function ok(x) { return typeof x === "number" && isFinite(x) && x > 0; }
  // o: wh (battery), pw (one panel's rated W), sh (peak sun hours a day), cap (station's stated solar max W or null), count (panels, optional)
  function size(o) {
    var wh = n(o.wh), pw = n(o.pw), sh = n(o.sh), cap = ok(n(o.cap)) ? n(o.cap) : null, cnt = n(o.count);
    if (!(ok(wh) && ok(pw) && ok(sh)) || sh > 24) return null;
    var need = Math.ceil(wh / (pw * LOSS * sh) - 1e-9);         // panels to refill from empty in one day of that sun
    var useful = cap ? Math.max(1, Math.floor(cap / pw + 1e-9)) : null; // panels the station can take at their rated watts
    var panels = ok(cnt) ? Math.round(cnt) : (useful ? Math.min(need, useful) : need);
    var array = panels * pw;
    var input = cap ? Math.min(array * LOSS, cap) : array * LOSS; // watts reaching the station in full sun
    var hours = wh / input;                                        // hours of full sun to refill from empty
    return { need: need, useful: useful, panels: panels, array: array, input: input, hours: hours, days: hours / sh,
      capped: !!(cap && array * LOSS > cap), over: !!(cap && array > cap), short: !!(useful && need > useful) };
  }
  function fmt(x, d) {
    if (!isFinite(x)) return "–";
    d = d === undefined ? (Math.abs(x) >= 100 ? 0 : 1) : d;
    var r = Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
    return r.toLocaleString("en-US", { maximumFractionDigits: d });
  }
  function parseHash(h) {
    var out = {}, keys = { s: 1, wh: 1, pw: 1, sh: 1, n: 1 };
    String(h || "").replace(/^#/, "").split("&").forEach(function (p) {
      var kv = p.split("="), k = (kv[0] || "").toLowerCase(), v = decodeURIComponent(kv[1] || "");
      if (!keys[k]) return;
      if (k === "s" ? /^[a-z0-9-]{2,60}$/.test(v) : /^\d{1,6}(\.\d{1,2})?$/.test(v)) out[k] = v;
    });
    return out;
  }
  var LLSolar = { size: size, fmt: fmt, parseHash: parseHash, data: DATA, LOSS: LOSS };
  if (typeof module !== "undefined" && module.exports) { module.exports = LLSolar; return; }
  root.LLSolar = LLSolar;
  if (typeof document === "undefined") return;

  // ---------- UI ----------
  var host = document.querySelector('[data-tool="solar-panel-calculator"]');
  if (!host || host.getAttribute("data-ll-ready")) return;
  host.setAttribute("data-ll-ready", "1");
  host.classList.add("llw", "lls");
  var BY = {};
  DATA.stations.forEach(function (s) { BY[s.slug] = s; });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function field(id, label, unit, ph) {
    return '<label class="llw-f" for="' + id + '"><span class="llw-l">' + label + '</span><span class="llw-in"><input id="' + id +
      '" inputmode="decimal" autocomplete="off" placeholder="' + ph + '"><span class="llw-u">' + unit + "</span></span></label>";
  }
  function chips(id, list, unit, label) {
    return '<div class="llw-chips" role="group" aria-label="' + label + '">' + list.map(function (v) {
      return '<button type="button" class="llw-chip" data-t="' + id + '" data-v="' + v + '">' + v + " " + unit + "</button>";
    }).join("") + "</div>";
  }
  var opts = '<option value="">Type the Wh instead</option>' + DATA.stations.map(function (s) {
    return '<option value="' + s.slug + '">' + esc(s.name) + " (" + esc(s.cap_text) + " Wh)</option>";
  }).join("");
  host.innerHTML =
    '<div class="llw-sheet"><div class="llw-bar"><span>Fig. 1</span><span>Station and sun</span></div><div class="llw-body">' +
    '<label class="llw-f" for="lls-st"><span class="llw-l">Power station</span><select id="lls-st">' + opts + "</select></label>" +
    '<div class="llw-row">' + field("lls-wh", "Battery", "Wh", "1024") + field("lls-pw", "One panel", "W", "200") + field("lls-sh", "Peak sun hours a day", "h", "5") + "</div>" +
    '<p class="llw-k">Panel</p>' + chips("lls-pw", [100, 200, 400], "W", "Common panel sizes") +
    '<p class="llw-k">Sun hours</p>' + chips("lls-sh", [3, 4, 5, 6], "h", "Common sun hours") +
    '<p class="llw-note">Peak sun hours are hours of full sun on the panel, not hours of daylight. Winter and cloud give fewer; a solar map for where you are gives a figure.</p>' +
    "</div></div>" +
    '<div class="llw-sheet"><div class="llw-bar"><span>Fig. 2</span><span>Panels and charge time</span></div><div class="llw-body">' +
    '<div class="llw-out" aria-live="polite"><p class="llw-big" id="lls-big">–</p><p class="llw-math" id="lls-sub">Pick a station or type its Wh.</p></div>' +
    '<div class="lls-kv" id="lls-kv"></div>' +
    '<div class="lls-cap" id="lls-cap" hidden></div>' +
    field("lls-n", "Try a panel count", "panels", "auto") +
    '<p class="llw-note">Our estimate: hours of full sun ≈ Wh ÷ (panel watts × 0.86), from empty. The 0.86 allows for PVWatts’ default 14% system losses. Anything plugged in while it charges uses part of the solar. It is an estimate, not a promise.</p>' +
    '<p class="llw-note" id="lls-link"></p>' +
    "</div></div>" +
    '<p class="llw-priv">Runs in your browser. The tool doesn’t store or send what you type. This area is masked in our Microsoft Clarity recordings, though Clarity can still record clicks. The tool’s code loads from jsDelivr, which receives your IP address.</p>';

  var $ = function (id) { return host.querySelector("#" + id); };
  function kv(rows) {
    return rows.map(function (r) { return '<div><span>' + r[0] + "</span><b>" + r[1] + "</b></div>"; }).join("");
  }
  function calc() {
    var s = BY[$("lls-st").value] || null;
    var r = size({ wh: $("lls-wh").value, pw: $("lls-pw").value, sh: $("lls-sh").value, cap: s ? s.cap_w : null, count: $("lls-n").value });
    var cap = $("lls-cap");
    if (!r) {
      $("lls-big").textContent = "–"; $("lls-sub").textContent = "Enter the battery Wh, one panel’s watts and your sun hours.";
      $("lls-kv").innerHTML = ""; cap.hidden = true; $("lls-link").innerHTML = ""; return;
    }
    var pw = n($("lls-pw").value), sh = n($("lls-sh").value);
    $("lls-big").textContent = r.panels + (r.panels === 1 ? " panel" : " panels") + " · " + fmt(r.hours) + " h of sun";
    $("lls-sub").textContent = fmt(r.array, 0) + " W of panels refill " + fmt(n($("lls-wh").value), 0) + " Wh in about " + fmt(r.hours) +
      " hours of full sun, about " + fmt(r.days) + (Math.round(r.days * 10) === 10 ? " day" : " days") + " at " + fmt(sh) + " sun hours.";
    var rows = [["To refill in one day of sun", r.need + " × " + fmt(pw, 0) + " W"], ["Watts reaching the station", "about " + fmt(r.input, 0) + " W"]];
    if (r.useful) rows.push(["Most panels this station takes", r.useful + " × " + fmt(pw, 0) + " W"]);
    $("lls-kv").innerHTML = kv(rows);
    if (s) {
      var msg = "<p><b>" + esc(s.name) + "</b> solar input: " + esc(s.solar_text) + ' <a href="/power-stations/' + s.slug + '">See the listing</a></p>';
      if (!s.cap_w) msg += "<p>The maker doesn’t state a solar limit, so we can’t check the panels against one. The manual has it.</p>";
      else if (r.short && !n($("lls-n").value)) msg += "<p>One day of this sun needs more panels than the station takes. At its limit it needs about " + fmt(r.hours) + " hours of full sun.</p>";
      else if (r.over) msg += "<p>These panels' rated watts add up to more than the station's stated solar input, which is the most it takes. Check the manual before connecting more panels than that.</p>";
      if (s.note) msg += "<p>" + esc(s.note) + "</p>";
      if (s.volts) msg += "<p>Stated voltage range " + esc(s.volts) + ": the panels’ wired open-circuit voltage must fit inside it. Series adds volts; parallel adds amps.</p>";
      cap.innerHTML = msg; cap.hidden = false;
    } else { cap.hidden = true; }
    var q = (s ? "s=" + s.slug : "wh=" + n($("lls-wh").value)) + "&pw=" + pw + "&sh=" + sh;
    if (ok(n($("lls-n").value))) q += "&n=" + Math.round(n($("lls-n").value));
    $("lls-link").innerHTML = 'Link to this result: <a href="#' + q + '">#' + esc(q) + "</a>";
  }
  function pick(slug) {
    var s = BY[slug];
    $("lls-st").value = s ? slug : "";
    if (s) $("lls-wh").value = String(s.wh);
    $("lls-wh").readOnly = !!s;
    $("lls-wh").closest(".llw-f").classList.toggle("llw-off", !!s);
  }
  host.addEventListener("change", function (e) { if (e.target.id === "lls-st") { pick(e.target.value); calc(); } });
  host.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-t]"); if (!b) return;
    $(b.getAttribute("data-t")).value = b.getAttribute("data-v"); calc();
  });
  var tm; host.addEventListener("input", function (e) { if (e.target.tagName === "INPUT") { clearTimeout(tm); tm = setTimeout(calc, 250); } });
  function fromHash() {
    var h = parseHash(location.hash);
    if (!Object.keys(h).length) return false;
    if (h.s && BY[h.s]) pick(h.s); else if (h.wh) { pick(""); $("lls-wh").value = h.wh; }
    if (h.pw) $("lls-pw").value = h.pw;
    if (h.sh) $("lls-sh").value = h.sh;
    $("lls-n").value = h.n || "";
    return true;
  }
  $("lls-pw").value = "200"; $("lls-sh").value = "5";
  pick(DATA.default);
  fromHash();
  calc();
  window.addEventListener("hashchange", function () { if (fromHash()) calc(); });
})(typeof window !== "undefined" ? window : this);
