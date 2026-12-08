/* Load & Lantern: power station calculator. https://loadandlantern.com
   Runs in your browser. The tool doesn't store or send what you type. This area is masked in our Microsoft Clarity recordings,
   though Clarity can still record clicks. The tool's code loads from jsDelivr, which receives your IP address.
   Data checked: 2 Dec 2026. Device figures: our device pages. Station figures: each maker's own page. Boost modes never count. */
(function (root) {
  "use strict";
  var DATA = {"checked":"2 Dec 2026","devices":{"tv":{"title":"TV","slug":"tv-wattage","startup":"Not stated by our sources","rows":[{"label":"Under 40 in (55 W)","w":55,"basis":"top of the 9 to 55 W range for under 40 in (21 models)","source":"ENERGY STAR Certified Televisions (on mode power, W)","url":"https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Televisions/pd96-rr3d","s":null},{"label":"40 to 49 in (90 W)","w":90,"basis":"top of the 45 to 90 W range for 40 to 49 in (28 models)","source":"ENERGY STAR Certified Televisions (on mode power, W)","url":"https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Televisions/pd96-rr3d","s":null},{"label":"50 to 59 in (114 W)","w":114,"basis":"top of the 64 to 114 W range for 50 to 59 in (23 models)","source":"ENERGY STAR Certified Televisions (on mode power, W)","url":"https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Televisions/pd96-rr3d","s":null},{"label":"60 to 69 in (135 W)","w":135,"basis":"top of the 85 to 135 W range for 60 to 69 in (23 models)","source":"ENERGY STAR Certified Televisions (on mode power, W)","url":"https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Televisions/pd96-rr3d","s":null},{"label":"70 in and up (344 W)","w":344,"basis":"top of the 120 to 344 W range for 70 in and up (27 models)","source":"ENERGY STAR Certified Televisions (on mode power, W)","url":"https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Televisions/pd96-rr3d","s":null}],"preset_row":3},"microwave":{"title":"Microwave","slug":"microwave-wattage","startup":"Not stated by our sources","rows":[{"label":"Microwave oven (nameplate range) (1,100 W)","w":1100,"basis":"top of the 750 to 1,100 W range for microwave oven (nameplate range)","source":"Penn State EGEE 102, 2.6 Common Appliance Power Ratings","url":"https://courses.ems.psu.edu/egee102/book/export/html/2387","s":null},{"label":"0.7 cu ft, 700 W cooking power (Hotpoint RES1072DTWW) (1,050 W)","w":1050,"basis":"0.7 cu ft, 700 W cooking power (Hotpoint RES1072DTWW), as stated","source":"GE Appliances spec page, Hotpoint RES1072DTWW 0.7 cu ft microwave","url":"https://products.geappliances.com/appliance/hotpoint-specs/RES1072DTWW","s":null},{"label":"1.6 cu ft, 1,150 W cooking power (GE JES1657SMSS) (1,600 W)","w":1600,"basis":"1.6 cu ft, 1,150 W cooking power (GE JES1657SMSS), as stated","source":"GE Appliances product page, GE JES1657SMSS 1.6 cu ft countertop microwave (Power / Ratings)","url":"https://www.geappliances.com/appliance/GE-1-6-Cu-Ft-Countertop-Microwave-Oven-JES1657SMSS","s":null}],"preset_row":2},"fan":{"title":"Fan","slug":"fan-wattage","startup":"Not stated by our sources","rows":[{"label":"Ceiling fan, under 44 in (fan only, high speed, no light) (63 W)","w":63,"basis":"top of the 10 to 63 W range for ceiling fan, under 44 in (fan only, high speed, no light) (61 models)","source":"ENERGY STAR Certified Ceiling Fans (fan power at high speed, W)","url":"https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Ceiling-Fans/2te3-nmxp","s":null},{"label":"Ceiling fan, 44 to 51 in (fan only, high speed, no light) (50 W)","w":50,"basis":"top of the 9 to 50 W range for ceiling fan, 44 to 51 in (fan only, high speed, no light) (141 models)","source":"ENERGY STAR Certified Ceiling Fans (fan power at high speed, W)","url":"https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Ceiling-Fans/2te3-nmxp","s":null},{"label":"Ceiling fan, 52 to 59 in (fan only, high speed, no light) (64 W)","w":64,"basis":"top of the 12 to 64 W range for ceiling fan, 52 to 59 in (fan only, high speed, no light) (788 models)","source":"ENERGY STAR Certified Ceiling Fans (fan power at high speed, W)","url":"https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Ceiling-Fans/2te3-nmxp","s":null},{"label":"Ceiling fan, 60 in and up (fan only, high speed, no light) (100 W)","w":100,"basis":"top of the 14 to 100 W range for ceiling fan, 60 in and up (fan only, high speed, no light) (473 models)","source":"ENERGY STAR Certified Ceiling Fans (fan power at high speed, W)","url":"https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Ceiling-Fans/2te3-nmxp","s":null},{"label":"Window fan (250 W)","w":250,"basis":"top of the 55 to 250 W range for window fan","source":"Penn State EGEE 102, 2.6 Common Appliance Power Ratings","url":"https://courses.ems.psu.edu/egee102/book/export/html/2387","s":null},{"label":"Ceiling fan (Penn State table) (175 W)","w":175,"basis":"top of the 65 to 175 W range for ceiling fan (penn state table)","source":"Penn State EGEE 102, 2.6 Common Appliance Power Ratings","url":"https://courses.ems.psu.edu/egee102/book/export/html/2387","s":null}],"preset_row":4},"sump-pump":{"title":"Sump pump","slug":"sump-pump-wattage","startup":"For the 1/3 hp model, Little Giant states 14.5 A at 115 V when starting, about 1,670 VA (14.5 \u00d7 115)","rows":[{"label":"1/3 hp (Little Giant 6EC-CBA-SFS) (600 W)","w":600,"basis":"1/3 hp (Little Giant 6EC-CBA-SFS), as stated","source":"Little Giant 6EC-CBA-SFS (506811) product page","url":"https://www.littlegiant.com/products/sump--effluent-pumps--systems/sump--light-effluent-pumps-----solids-handling/-hp/6ec-series/6ec-order-information/506811/","s":1670},{"label":"1/2 hp (Little Giant BSP50V) (550 W)","w":550,"basis":"1/2 hp (Little Giant BSP50V), as stated","source":"Little Giant BSP50V (511251) product page","url":"https://www.littlegiant.com/products/sump--effluent-pumps--systems/sump--light-effluent-pumps-----solids-handling/-hp2/bsp50-series-sump-pump/bsp50-series-order-information/511251/","s":null}],"preset_row":0}},"stations":[{"slug":"ecoflow-delta-3-plus","name":"EcoFlow DELTA 3 Plus","continuous_w":1800,"surge_w":3600,"surge_text":"3,600 W","capacity_wh":1024.0,"cap_text":"1,024"},{"slug":"ecoflow-delta-3-max","name":"EcoFlow DELTA 3 Max","continuous_w":2400,"surge_w":4800,"surge_text":"4,800 W","capacity_wh":2048.0,"cap_text":"2,048"},{"slug":"anker-solix-c2000-gen-2","name":"Anker SOLIX C2000 Gen 2","continuous_w":2400,"surge_w":4000,"surge_text":"4,000 W peak","capacity_wh":2048.0,"cap_text":"2,048"},{"slug":"anker-solix-c1000-gen-2","name":"Anker SOLIX C1000 Gen 2","continuous_w":2000,"surge_w":3000,"surge_text":"3,000 W peak","capacity_wh":1024.0,"cap_text":"1,024"},{"slug":"anker-solix-f3000","name":"Anker SOLIX F3000","continuous_w":3600,"surge_w":7200,"surge_text":"7,200 W AC surge","capacity_wh":3072.0,"cap_text":"3,072"},{"slug":"ecoflow-river-2-pro","name":"EcoFlow RIVER 2 Pro","continuous_w":800,"surge_w":1600,"surge_text":"1,600 W","capacity_wh":768.0,"cap_text":"768"},{"slug":"anker-solix-s2000","name":"Anker SOLIX S2000","continuous_w":1500,"surge_w":3000,"surge_text":"3,000 W","capacity_wh":2010.0,"cap_text":"2,010"},{"slug":"jackery-explorer-2000-v2","name":"Jackery Explorer 2000 v2","continuous_w":2200,"surge_w":4400,"surge_text":"4,400 W","capacity_wh":2042.0,"cap_text":"2,042"},{"slug":"jackery-explorer-300-v2","name":"Jackery Explorer 300 v2","continuous_w":300,"surge_w":600,"surge_text":"600 W","capacity_wh":288.0,"cap_text":"288"},{"slug":"bluetti-ac180","name":"BLUETTI AC180","continuous_w":1800,"surge_w":2700,"surge_text":"2,700 W","capacity_wh":1152.0,"cap_text":"1,152"},{"slug":"bluetti-elite-30-v2","name":"BLUETTI Elite 30 V2","continuous_w":600,"surge_w":null,"surge_text":"Not stated by maker","capacity_wh":288.0,"cap_text":"288"},{"slug":"bluetti-elite-100-v2","name":"BLUETTI Elite 100 V2","continuous_w":1800,"surge_w":3600,"surge_text":"3,600 W","capacity_wh":1024.0,"cap_text":"1,024"},{"slug":"bluetti-elite-200-v2","name":"BLUETTI Elite 200 V2","continuous_w":2600,"surge_w":null,"surge_text":"Not stated by maker","capacity_wh":2080.0,"cap_text":"2,080"},{"slug":"goal-zero-yeti-700","name":"Goal Zero Yeti 700","continuous_w":600,"surge_w":1000,"surge_text":"1,000 W","capacity_wh":677.0,"cap_text":"677"},{"slug":"goal-zero-yeti-1500","name":"Goal Zero Yeti 1500","continuous_w":2000,"surge_w":3600,"surge_text":"3,600 W","capacity_wh":1505.0,"cap_text":"1,505"},{"slug":"ecoflow-river-260-gen4","name":"EcoFlow RIVER 260 Gen4","continuous_w":300,"surge_w":600,"surge_text":"600 W","capacity_wh":256.0,"cap_text":"256"},{"slug":"ecoflow-river-520-gen4","name":"EcoFlow RIVER 520 Gen4","continuous_w":500,"surge_w":1000,"surge_text":"1,000 W","capacity_wh":512.0,"cap_text":"512"},{"slug":"ecoflow-delta-3-classic","name":"EcoFlow DELTA 3 Classic","continuous_w":1800,"surge_w":null,"surge_text":"Not stated by maker","capacity_wh":1024.0,"cap_text":"1,024"},{"slug":"ecoflow-delta-3000-gen4","name":"EcoFlow DELTA 3000 Gen4","continuous_w":3600,"surge_w":7200,"surge_text":"7,200 W","capacity_wh":3072.0,"cap_text":"3,072"},{"slug":"ecoflow-delta-3800-gen4","name":"EcoFlow DELTA 3800 Gen4","continuous_w":3600,"surge_w":7200,"surge_text":"7,200 W","capacity_wh":3763.0,"cap_text":"3,763"},{"slug":"bluetti-elite-10-mini","name":"BLUETTI Elite 10 Mini","continuous_w":200,"surge_w":300,"surge_text":"300 W","capacity_wh":128.0,"cap_text":"128"},{"slug":"bluetti-elite-30-mini","name":"BLUETTI Elite 30 mini","continuous_w":300,"surge_w":360,"surge_text":"315-360 W for 120 s; 360-450 W for 10 s; 450-600 W for 3 s at 60% charge or more (as stated)","capacity_wh":288.0,"cap_text":"288"},{"slug":"bluetti-elite-100-mini","name":"BLUETTI Elite 100 mini","continuous_w":700,"surge_w":840,"surge_text":"735-840 W for 2 min; 840-1,050 W for 2 s (as stated)","capacity_wh":1004.8,"cap_text":"1,004.8"},{"slug":"bluetti-elite-300","name":"BLUETTI Elite 300","continuous_w":2400,"surge_w":4800,"surge_text":"4,800 W","capacity_wh":3014.4,"cap_text":"3,014.4"},{"slug":"bluetti-elite-400","name":"BLUETTI Elite 400","continuous_w":2600,"surge_w":5200,"surge_text":"5,200 W","capacity_wh":3840.0,"cap_text":"3,840"},{"slug":"bluetti-premium-100-v2","name":"BLUETTI Premium 100 V2","continuous_w":1800,"surge_w":3600,"surge_text":"3,600 W","capacity_wh":1024.0,"cap_text":"1,024"},{"slug":"goal-zero-yeti-500","name":"Goal Zero Yeti 500","continuous_w":500,"surge_w":1000,"surge_text":"1,000 W","capacity_wh":499.2,"cap_text":"499.2"},{"slug":"goal-zero-yeti-1000","name":"Goal Zero Yeti 1000","continuous_w":2000,"surge_w":3600,"surge_text":"3,600 W","capacity_wh":998.4,"cap_text":"998.4"},{"slug":"goal-zero-yeti-pro-4000","name":"Goal Zero Yeti PRO 4000","continuous_w":3600,"surge_w":7200,"surge_text":"7,200 W","capacity_wh":3993.6,"cap_text":"3,993.6"},{"slug":"ecoflow-delta-3","name":"EcoFlow DELTA 3","continuous_w":1800,"surge_w":3600,"surge_text":"3,600 W","capacity_wh":1024.0,"cap_text":"1,024"},{"slug":"ecoflow-delta-2-max","name":"EcoFlow DELTA 2 Max","continuous_w":2400,"surge_w":4800,"surge_text":"4,800 W","capacity_wh":2048.0,"cap_text":"2,048"},{"slug":"ecoflow-delta-3-ultra","name":"EcoFlow DELTA 3 Ultra","continuous_w":3600,"surge_w":7200,"surge_text":"7,200 W","capacity_wh":3072.0,"cap_text":"3,072"},{"slug":"ecoflow-delta-3-ultra-plus","name":"EcoFlow DELTA 3 Ultra Plus","continuous_w":3600,"surge_w":7200,"surge_text":"7,200 W","capacity_wh":3072.0,"cap_text":"3,072"},{"slug":"bluetti-apex-200","name":"BLUETTI Apex 200","continuous_w":3200,"surge_w":null,"surge_text":"Not stated by maker","capacity_wh":2560.0,"cap_text":"2,560"},{"slug":"bluetti-pioneer-na","name":"BLUETTI Pioneer Na","continuous_w":1500,"surge_w":null,"surge_text":"Not stated by maker","capacity_wh":900.0,"cap_text":"900"},{"slug":"jackery-explorer-1500-v2","name":"Jackery Explorer 1500 v2","continuous_w":2000,"surge_w":4000,"surge_text":"4,000 W surge peak","capacity_wh":1536.0,"cap_text":"1,536"},{"slug":"jackery-explorer-1500-ultra","name":"Jackery Explorer 1500 Ultra","continuous_w":1800,"surge_w":3600,"surge_text":"3,600 W surge peak","capacity_wh":1536.0,"cap_text":"1,536"},{"slug":"dabbsson-300e","name":"Dabbsson 300E","continuous_w":300,"surge_w":600,"surge_text":"600 W","capacity_wh":298.0,"cap_text":"298"},{"slug":"dabbsson-600l","name":"Dabbsson 600L","continuous_w":600,"surge_w":1200,"surge_text":"1,200 W","capacity_wh":768.0,"cap_text":"768"},{"slug":"dabbsson-1000l","name":"Dabbsson 1000L","continuous_w":1200,"surge_w":2400,"surge_text":"2,400 W","capacity_wh":1008.0,"cap_text":"1,008"},{"slug":"dabbsson-2000l","name":"Dabbsson 2000L","continuous_w":2200,"surge_w":4400,"surge_text":"4,400 W","capacity_wh":2048.0,"cap_text":"2,048"},{"slug":"dabbsson-3000l","name":"Dabbsson 3000L","continuous_w":3000,"surge_w":6000,"surge_text":"6,000 W","capacity_wh":3072.0,"cap_text":"3,072"},{"slug":"dabbsson-dbs1000-pro","name":"Dabbsson DBS1000 Pro","continuous_w":2000,"surge_w":4000,"surge_text":"4,000 W","capacity_wh":1024.0,"cap_text":"1,024"},{"slug":"dabbsson-dbs1300","name":"Dabbsson DBS1300","continuous_w":1200,"surge_w":2400,"surge_text":"2,400 W","capacity_wh":1330.0,"cap_text":"1,330"},{"slug":"dabbsson-dbs1400-pro","name":"Dabbsson DBS1400 Pro","continuous_w":2400,"surge_w":4800,"surge_text":"4,800 W","capacity_wh":1382.0,"cap_text":"1,382"},{"slug":"dabbsson-dbs2100-pro","name":"Dabbsson DBS2100 Pro","continuous_w":2400,"surge_w":4800,"surge_text":"4,800 W","capacity_wh":2150.0,"cap_text":"2,150"},{"slug":"dabbsson-dbs2300","name":"Dabbsson DBS2300","continuous_w":2200,"surge_w":4400,"surge_text":"4,400 W","capacity_wh":2330.0,"cap_text":"2,330"},{"slug":"dabbsson-dbs2300-plus","name":"Dabbsson DBS2300 Plus","continuous_w":2200,"surge_w":4400,"surge_text":"4,400 W","capacity_wh":2330.0,"cap_text":"2,330"},{"slug":"dabbsson-dbs3500","name":"Dabbsson DBS3500","continuous_w":3600,"surge_w":7200,"surge_text":"7,200 W","capacity_wh":3430.0,"cap_text":"3,430"},{"slug":"oupes-exodus-350","name":"OUPES Exodus 350","continuous_w":350,"surge_w":600,"surge_text":"600 W peak","capacity_wh":288.0,"cap_text":"288"},{"slug":"oupes-exodus-700","name":"OUPES Exodus 700","continuous_w":700,"surge_w":1200,"surge_text":"1,200 W peak","capacity_wh":576.0,"cap_text":"576"},{"slug":"oupes-mega-1-lite","name":"OUPES Mega 1 Lite","continuous_w":2000,"surge_w":4500,"surge_text":"4,500 W","capacity_wh":1024.0,"cap_text":"1,024"},{"slug":"oupes-mega-2-v2","name":"OUPES Mega 2 V2","continuous_w":2500,"surge_w":4500,"surge_text":"4,500 W peak","capacity_wh":2048.0,"cap_text":"2,048"},{"slug":"oupes-guardian-6000-v2","name":"OUPES Guardian 6000 V2","continuous_w":3600,"surge_w":9000,"surge_text":"9,000 W at 240 V","capacity_wh":4608.0,"cap_text":"4,608"},{"slug":"vtoman-jump-300","name":"VTOMAN Jump 300","continuous_w":300,"surge_w":600,"surge_text":"600 W peak","capacity_wh":230.4,"cap_text":"230.4"},{"slug":"vtoman-jump-1800","name":"VTOMAN Jump 1800","continuous_w":1800,"surge_w":3600,"surge_text":"3,600 W peak","capacity_wh":1408.0,"cap_text":"1,408"},{"slug":"bluetti-handsfree-1","name":"BLUETTI Handsfree 1","continuous_w":300,"surge_w":null,"surge_text":"Not stated by maker","capacity_wh":268.8,"cap_text":"268.8"},{"slug":"bluetti-handsfree-2","name":"BLUETTI Handsfree 2","continuous_w":700,"surge_w":null,"surge_text":"Not stated by maker","capacity_wh":512.0,"cap_text":"512"},{"slug":"pecron-f1000lfp","name":"PECRON F1000LFP","continuous_w":1500,"surge_w":3000,"surge_text":"3,000 W","capacity_wh":960.0,"cap_text":"960"},{"slug":"allpowers-p1800","name":"ALLPOWERS P1800","continuous_w":1800,"surge_w":3600,"surge_text":"3,600 W peak","capacity_wh":1024.0,"cap_text":"1,024"},{"slug":"allpowers-r3500","name":"ALLPOWERS R3500","continuous_w":3200,"surge_w":6000,"surge_text":"6,000 W","capacity_wh":3168.0,"cap_text":"3,168"}]};
  var ALLOW = 0.85;
  // ---------- math (also used by the tests) ----------
  function n(v) {
    if (v === null || v === undefined) return NaN;
    var s = String(v).replace(/,/g, "").trim();
    if (s === "") return NaN;
    var x = Number(s);
    return isFinite(x) ? x : NaN;
  }
  function pos(x) { return typeof x === "number" && isFinite(x) && x > 0; }
  // lines: [{name, w, s (start-up W or NaN), h (hours or NaN)}]
  function load(lines) {
    var run = 0, wh = 0, hoursAll = lines.length > 0, missing = [], worst = null;
    lines.forEach(function (l) {
      if (!pos(l.w)) return;
      run += l.w;
      if (pos(l.h)) wh += l.w * l.h; else hoursAll = false;
      if (!pos(l.s)) missing.push(l.name);
      else if (!worst || (l.s - l.w) > (worst.s - worst.w)) worst = l;
    });
    var used = lines.filter(function (l) { return pos(l.w); });
    var start = null;
    if (used.length && !missing.length) start = worst ? run - worst.w + Math.max(worst.s, worst.w) : run;
    return {
      run: run, wh: wh, hoursAll: hoursAll && used.length > 0, need: wh / ALLOW,
      start: start, startMissing: missing, count: used.length
    };
  }
  // check one station: each part is "yes" | "no" | "unknown" | "skip"
  function check(st, r) {
    var out = st.continuous_w >= r.run ? "yes" : "no";
    var surge = r.start === null ? "unknown" : (st.surge_w ? (st.surge_w >= r.start ? "yes" : "no") : "unknown");
    var cap = r.wh > 0 ? (st.capacity_wh >= r.need ? "yes" : "no") : "skip";
    var fit = out === "yes" && surge !== "no" && cap !== "no";
    return { output: out, surge: surge, capacity: cap, fit: fit };
  }
  function fmt(x, d) {
    if (!isFinite(x)) return "–";
    var p = Math.pow(10, d || 0);
    return (Math.round(x * p) / p).toLocaleString("en-US", { maximumFractionDigits: d || 0 });
  }
  // "#d=tv,microwave" -> ["tv","microwave"]; only known device keys survive
  function parseHash(h) {
    var out = [];
    String(h || "").replace(/^#/, "").split("&").forEach(function (p) {
      var kv = p.split("=");
      if ((kv[0] || "").toLowerCase() !== "d") return;
      decodeURIComponent(kv[1] || "").split(",").forEach(function (k) {
        k = k.trim().toLowerCase();
        if (DATA.devices[k] && out.indexOf(k) < 0 && out.length < 12) out.push(k);
      });
    });
    return out;
  }
  var LLCalc = { load: load, check: check, fmt: fmt, parseHash: parseHash, num: n, data: DATA, allow: ALLOW };
  if (typeof module !== "undefined" && module.exports) { module.exports = LLCalc; return; }
  root.LLCalc = LLCalc;
  if (typeof document === "undefined") return;

  // ---------- UI ----------
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // Fig. 4: running total of stated watts as devices are added; optional dashed line for one station
  function figSvg(el, r, ls, cmp) {
    var W = Math.round(Math.min(640, Math.max(280, el.clientWidth || 640))), nar = W < 480, H = nar ? 250 : 300, L = nar ? 56 : 64, B = H - 46, T = 22, R = 12;
    var top = Math.max(r.run, cmp ? cmp.continuous_w : 0, 100) * 1.15, mag = Math.pow(10, Math.floor(Math.log10(top))), step = top / mag > 5 ? mag : mag / 2;
    var y = function (v) { return B - (v / top) * (B - T); }, used = ls.filter(function (l) { return pos(l.w); });
    var g = "", acc = 0, xs = (W - L - R) / Math.max(used.length, 1), pts = [[L, y(0)]];
    for (var t = 0; t <= top; t += step) g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t) + '" y2="' + y(t) + '" class="llc-g"/><text x="' + (L - 8) + '" y="' + (y(t) + 5) + '" text-anchor="end">' + fmt(t) + " W</text>";
    used.forEach(function (l, i) {
      var x0 = L + i * xs, x1 = x0 + xs; acc += l.w;
      pts.push([x0, y(acc)], [x1, y(acc)]);
      g += '<circle cx="' + x0 + '" cy="' + y(acc) + '" r="5" class="llc-dot"/><text x="' + (x0 + xs / 2) + '" y="' + (B + 24) + '" text-anchor="middle" class="llc-lab">' + esc((function (t, k) { return t.length > k ? t.slice(0, k - 1) + "…" : t; })(l.name, nar ? Math.max(4, Math.floor(xs / 8)) : 16)) + "</text>";
    });
    var path = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
    if (used.length) g += '<path d="' + path + " L" + pts[pts.length - 1][0].toFixed(1) + " " + B + " L" + L + " " + B + ' Z" class="llc-area"/><path d="' + path + '" class="llc-route"/>';
    if (cmp) g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(cmp.continuous_w) + '" y2="' + y(cmp.continuous_w) + '" class="llc-cap"/><text x="' + (W - R) + '" y="' + (y(cmp.continuous_w) - 8) + '" text-anchor="end" class="llc-capt">' + esc(cmp.name) + ", " + fmt(cmp.continuous_w) + " W stated</text>";
    el.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Load profile: running total ' + fmt(r.run) + ' watts">' + g + "</svg>";
  }
  // window listeners that drop themselves once their host has left the page (GL swaps pages without a reload)
  function listen(host, ev, fn) {
    var h = function (e) { if (!document.documentElement.contains(host)) { window.removeEventListener(ev, h); return; } fn(e); };
    window.addEventListener(ev, h);
  }
  var PRIV = "Runs in your browser. The tool doesn’t store or send what you type.";
  // Reviewer B2-B1: mini and full print the same house privacy line
  function privFull() { return PRIV + " This area is masked in our Microsoft Clarity recordings, though Clarity can still record clicks. The tool’s code loads from jsDelivr, which receives your IP address. Station figures checked " + esc(DATA.checked) + "."; }

  // ---------- homepage mini (B2): pick devices, see running watts and Fig. 4, then open the full calculator ----------
  function initMini(host) {
    var KEYS = ["tv", "microwave", "fan", "sump-pump"].filter(function (k) { return DATA.devices[k]; });
    var on = { tv: true, fan: true };
    host.innerHTML = '<div class="llm"><div class="llm-c">' +
      '<div class="llw-chips" role="group" aria-label="Pick devices">' + KEYS.map(function (k) {
        return '<button type="button" class="llw-chip llm-chip" data-k="' + k + '" aria-pressed="' + (on[k] ? "true" : "false") + '">' + esc(DATA.devices[k].title) + "</button>";
      }).join("") + "</div>" +
      '<div class="llm-t" aria-live="polite"><div class="llm-tt"><span>Tally card</span><span>Running watts only</span></div><div id="llm-rows"></div>' +
      "<small>Each device starts at the top of its sourced range. Start-up watts and hours of use are in the full calculator. This compares stated numbers; it isn’t a runtime or a promise.</small></div>" +
      '<a class="llm-go" id="llm-go" href="/page/power-station-calculator">Open the calculator</a>' +
      '<p class="llw-priv">' + privFull() + "</p></div>" +
      '<div class="llm-f"><div class="llw-bar"><span>Fig. 4</span><span>Load profile, stated watts</span></div><div class="llc-fig" id="llm-fig"></div></div></div>';
    var $ = function (id) { return host.querySelector("#" + id); };
    function update() {
      var picked = KEYS.filter(function (k) { return on[k]; });
      var ls = picked.map(function (k) { var d = DATA.devices[k], row = d.rows[d.preset_row]; return { name: d.title, w: row.w, s: NaN, h: NaN }; });
      var r = load(ls), fits = DATA.stations.filter(function (s) { return s.continuous_w >= r.run; }).length;
      $("llm-rows").innerHTML = r.count ?
        '<div class="llm-r"><span>Running watts of your picks</span><b>' + fmt(r.run) + " W</b></div>" +
        '<div class="llm-r"><span>' + ls.map(function (l) { return esc(l.name) + " " + fmt(l.w); }).join(" + ") + "</span></div>" +
        '<div class="llm-r"><span>Stations on our shelf whose stated continuous output covers it</span><b>' + fits + " of " + DATA.stations.length + "</b></div>" :
        '<div class="llm-r"><span>Pick a device to see the total.</span></div>';
      $("llm-go").setAttribute("href", "/page/power-station-calculator" + (picked.length ? "#d=" + picked.join(",") : ""));
      figSvg($("llm-fig"), r, ls, null);
    }
    host.addEventListener("click", function (e) {
      var b = e.target.closest("[data-k]"); if (!b) return;
      var k = b.getAttribute("data-k"); on[k] = !on[k]; b.setAttribute("aria-pressed", on[k] ? "true" : "false"); update();
    });
    var rt; listen(host, "resize", function () { clearTimeout(rt); rt = setTimeout(update, 150); });
    update();
  }

  // ---------- full calculator ----------
  function initFull(host) {
    var KEYS = Object.keys(DATA.devices);
    var lines = [], uid = 0;
    function addLine(key) {
      var d = DATA.devices[key];
      lines.push(d ? { id: ++uid, key: key, name: d.title, w: String(d.rows[d.preset_row].w), s: d.rows[d.preset_row].s ? String(d.rows[d.preset_row].s) : "", h: "", row: d.preset_row }
        : { id: ++uid, key: "other", name: "Other device", w: "", s: "", h: "", row: -1 });
    }
    host.innerHTML =
      '<div class="llc-top"><div class="llw-sheet"><div class="llw-bar"><span>Step 1</span><span>Lay out your devices</span></div><div class="llw-body">' +
      '<div class="llw-chips" role="group" aria-label="Add a device">' +
      KEYS.map(function (k) { return '<button type="button" class="llw-chip" data-add="' + k + '">+ ' + esc(DATA.devices[k].title) + "</button>"; }).join("") +
      '<button type="button" class="llw-chip" data-add="other">+ Other device</button></div>' +
      '<div id="llc-lines"></div>' +
      '<p class="llw-note">Starting figures come from our device pages (the source is under each one). The label on your own device wins: type its numbers in.</p>' +
      "</div></div>" +
      '<aside class="llc-live" aria-label="Your result"><div class="llw-sheet"><div class="llw-bar"><span>Result</span><span>Updates as you type</span></div>' +
      '<div class="llw-body" id="llc-live"></div><p class="llc-sr" id="llc-say" aria-live="polite"></p></div></aside></div>' +
      '<div class="llw-sheet"><div class="llw-bar"><span>Fig. 4</span><span>Load profile, stated watts</span></div><div class="llw-body">' +
      '<div id="llc-fig" class="llc-fig"></div>' +
      '<label class="llw-f llc-cmp" for="llc-cmp"><span class="llw-l">Dashed line: a station’s stated continuous output</span><select id="llc-cmp"></select></label>' +
      '<div class="llw-out" aria-live="polite" id="llc-sum"></div>' +
      "</div></div>" +
      '<div class="llw-sheet" id="llc-st"><div class="llw-bar"><span>Step 2</span><span>Stations, as their makers state them</span></div><div class="llw-body">' +
      '<p class="llc-hint">Scroll the table sideways for start-up and capacity →</p><div class="llc-tw"><table class="llc-t"><thead><tr><th scope="col">Station</th><th scope="col">Continuous</th><th scope="col">Start-up</th><th scope="col">Capacity</th></tr></thead><tbody id="llc-rows"></tbody></table></div>' +
      '<p class="llw-note">A tick means the maker’s stated figure is at least what your list needs. Boost modes don’t count. Capacity uses an ' + (ALLOW * 100) +
      '% allowance for converting battery power to AC, which is our estimate, not a maker figure. This compares stated numbers; it isn’t a test, a runtime or a promise.</p>' +
      "</div></div>" +
      '<p class="llw-priv">' + privFull() + "</p>";

    var $ = function (id) { return host.querySelector("#" + id); };
    function field(l, f, label, unit) {
      return '<label class="llw-f"><span class="llw-l">' + label + '</span><span class="llw-in"><input data-id="' + l.id + '" data-f="' + f +
        '" inputmode="decimal" autocomplete="off" value="' + esc(l[f]) + '"><span class="llw-u">' + unit + "</span></span></label>";
    }
    function drawLines() {
      $("llc-lines").innerHTML = lines.map(function (l, i) {
        var d = DATA.devices[l.key], opts = "", src = "";
        if (d) {
          opts = '<label class="llw-f"><span class="llw-l">Size or type</span><select data-id="' + l.id + '" data-f="row">' + d.rows.map(function (r, j) {
            return '<option value="' + j + '"' + (j === l.row ? " selected" : "") + ">" + esc(r.label) + "</option>";
          }).join("") + "</select></label>";
          var r = d.rows[l.row] || d.rows[0];
          src = '<p class="llc-src">Running watts: ' + esc(r.basis) + ', from <a href="' + esc(r.url) + '" rel="noopener">' + esc(r.source) + "</a>. " +
            'Start-up watts: ' + esc(d.startup) + (r.s ? ' (VA, used as watts, on the high side)' : '') + '. <a href="/page/' + esc(d.slug) + '">' + esc(d.title) + " wattage page</a></p>";
        } else {
          opts = '<label class="llw-f"><span class="llw-l">Name</span><span class="llw-in"><input data-id="' + l.id + '" data-f="name" value="' + esc(l.name) + '" autocomplete="off"></span></label>';
        }
        return '<div class="llc-line"><div class="llc-head"><b>' + String(i + 1).padStart(2, "0") + " " + esc(l.name) + '</b><button type="button" class="llc-x" data-del="' + l.id +
          '" aria-label="Remove ' + esc(l.name) + '">Remove</button></div><div class="llw-row">' + opts + field(l, "w", "Running watts", "W") + field(l, "s", "Start-up watts (from your label)", "W") +
          field(l, "h", "Hours of use", "h") + "</div>" + src + "</div>";
      }).join("") || '<p class="llw-note">Add a device to start.</p>';
    }
    function parsed() {
      return lines.map(function (l) { return { name: l.name, w: n(l.w), s: n(l.s), h: n(l.h) }; });
    }
    function mark(v) { return v === "yes" ? '<span class="llc-y">✓ yes</span>' : v === "no" ? '<span class="llc-n">✗ no</span>' : v === "skip" ? '<span class="llc-u">add hours</span>' : '<span class="llc-u">unknown</span>'; }
    function update() {
      var ls = parsed(), r = load(ls), sel = $("llc-cmp"), keep = sel.value;
      var rows = DATA.stations.map(function (s) { return { s: s, c: check(s, r) }; });
      rows.sort(function (a, b) { return (b.c.fit - a.c.fit) || (a.s.continuous_w - b.s.continuous_w) || (a.s.capacity_wh - b.s.capacity_wh); });
      var firstFit = rows.filter(function (x) { return x.c.fit; })[0];
      sel.innerHTML = DATA.stations.slice().sort(function (a, b) { return a.continuous_w - b.continuous_w; }).map(function (s) {
        return '<option value="' + s.slug + '">' + esc(s.name) + " (" + fmt(s.continuous_w) + " W)</option>";
      }).join("");
      sel.value = keep && sel.querySelector('option[value="' + keep + '"]') ? keep : (firstFit ? firstFit.s.slug : sel.options[sel.options.length - 1].value);
      var cmp = DATA.stations.filter(function (s) { return s.slug === sel.value; })[0];
      figSvg($("llc-fig"), r, ls, cmp);
      var fits = rows.filter(function (x) { return x.c.fit; }).length;
      $("llc-sum").innerHTML = r.count ? (
        '<p class="llw-big">' + fmt(r.run) + ' W <small>running total, stated</small></p>' +
        '<p class="llw-math">' + ls.filter(function (l) { return pos(l.w); }).map(function (l) { return esc(l.name) + " " + fmt(l.w); }).join(" + ") + " = " + fmt(r.run) + " W</p>" +
        '<p class="llw-math">Start-up: ' + (r.start === null ? "unknown, because no start-up figure is entered for " + esc(r.startMissing.join(", ")) + ". Add it from the label to check it." :
          "the largest start-up plus everything else running = " + fmt(r.start) + " W") + "</p>" +
        '<p class="llw-math">' + (r.wh > 0 ? "Energy: " + fmt(r.wh) + " Wh ÷ " + ALLOW + " = " + fmt(r.need) + " Wh of stated capacity needed (estimate)" + (r.hoursAll ? "" : ". Lines without hours aren’t counted here.") :
          "Add hours of use to check capacity.") + "</p>" +
        '<p class="llw-math">' + fits + " of the stations on our shelf meet every check shown." + "</p>") : '<p class="llw-math">Add a device to see the total.</p>';
      // live panel beside the device list (Phil, 3 Dec: results top of fold, details below)
      $("llc-live").innerHTML = r.count ? (
        '<p class="llw-big">' + fmt(r.run) + ' W <small>running total, stated</small></p>' +
        '<dl class="llc-kv"><div><dt>Start-up</dt><dd>' + (r.start === null ? "unknown, add it from the label" : fmt(r.start) + " W") + "</dd></div>" +
        '<div><dt>Capacity needed</dt><dd>' + (r.wh > 0 ? fmt(r.need) + " Wh (estimate)" : "add hours of use") + "</dd></div>" +
        '<div><dt>Stations that meet every check</dt><dd>' + fits + " of " + DATA.stations.length + "</dd></div></dl>" +
        (firstFit ? '<p class="llc-pick">Lowest stated output that meets every check: <a href="/power-stations/' + firstFit.s.slug + '">' + esc(firstFit.s.name) + "</a> (" +
          fmt(firstFit.s.continuous_w) + " W, " + firstFit.s.cap_text + " Wh)</p>" : '<p class="llc-pick">No station on our shelf meets every check shown.</p>') +
        '<p class="llc-jump"><a href="#llc-st">See every station and the checks</a><span class="llc-m"> · <a href="#llc-fig">See the math</a></span></p>') :
        '<p class="llw-math">Add a device to see the total.</p>';
      // Reviewer nit (brief 10): announce only the total and the count, not the whole panel on every keystroke
      $("llc-say").textContent = r.count ? fmt(r.run) + " W running total. " + fits + " of " + DATA.stations.length + " stations meet every check." : "";
      $("llc-rows").innerHTML = rows.map(function (x) {
        var s = x.s;
        return '<tr class="' + (x.c.fit ? "llc-fit" : "") + '"><th scope="row"><a href="/power-stations/' + s.slug + '">' + esc(s.name) + "</a></th><td>" + fmt(s.continuous_w) + " W " + mark(x.c.output) +
          "</td><td>" + (s.surge_w ? fmt(s.surge_w) + " W " : "Not stated ") + mark(x.c.surge) + "</td><td>" + s.cap_text + " Wh " + mark(x.c.capacity) + "</td></tr>";
      }).join("");
    }
    host.addEventListener("click", function (e) {
      var a = e.target.closest("[data-add]"), d = e.target.closest("[data-del]");
      if (a) { addLine(a.getAttribute("data-add")); drawLines(); update(); }
      if (d) { var id = +d.getAttribute("data-del"); lines = lines.filter(function (l) { return l.id !== id; }); drawLines(); update(); }
    });
    host.addEventListener("input", function (e) {
      var id = +e.target.getAttribute("data-id"), f = e.target.getAttribute("data-f"), l = lines.filter(function (x) { return x.id === id; })[0];
      if (!l || !f || f === "row") return;
      l[f] = e.target.value;
      if (f === "name") return;
      update();
    });
    host.addEventListener("change", function (e) {
      var f = e.target.getAttribute("data-f");
      if (e.target.id === "llc-cmp") { update(); return; }
      if (f === "name") { drawLines(); update(); return; }
      if (f !== "row") return;
      var id = +e.target.getAttribute("data-id"), l = lines.filter(function (x) { return x.id === id; })[0], d = DATA.devices[l.key];
      l.row = +e.target.value; l.w = String(d.rows[l.row].w); l.s = d.rows[l.row].s ? String(d.rows[l.row].s) : "";
      drawLines(); update();
    });
    var rt; listen(host, "resize", function () { clearTimeout(rt); rt = setTimeout(update, 150); });
    function fromHash(fallback) {
      var start = parseHash(location.hash);
      if (!start.length && !fallback) return;
      lines = []; uid = 0;
      (start.length ? start : ["tv", "fan"].filter(function (k) { return DATA.devices[k]; })).forEach(addLine);
      drawLines(); update();
    }
    // Reviewer nit (B1): a hash change on an open page now re-reads the device list
    listen(host, "hashchange", function () { fromHash(false); });
    fromHash(true);
  }

  function boot() {
    var hs = document.querySelectorAll('[data-tool="power-station-calculator"]');
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (h.getAttribute("data-ll-ready")) continue;
      h.setAttribute("data-ll-ready", "1");
      h.classList.add("llw", "llc");
      if (h.classList.contains("llc-mini")) initMini(h); else initFull(h);
    }
  }
  boot();
})(typeof window !== "undefined" ? window : this);
