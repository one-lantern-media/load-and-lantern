/* Load & Lantern: watts, amps, volts, Wh and Ah converter. https://loadandlantern.com
   Runs in your browser. The tool doesn't store or send what you type. This area is masked in our Microsoft Clarity recordings,
   though Clarity can still record clicks. The tool's code loads from jsDelivr, which receives your IP address. */
(function (root) {
  "use strict";
  // ---------- math (also used by the tests) ----------
  function n(v) {
    if (v === null || v === undefined) return NaN;
    var s = String(v).replace(/,/g, "").trim();
    if (s === "") return NaN;
    var x = Number(s);
    return isFinite(x) ? x : NaN;
  }
  function ok(x) { return typeof x === "number" && isFinite(x) && x > 0; }
  // Watts = Amps x Volts. find: "a" | "w" | "v"
  function power(o) {
    var w = n(o.w), a = n(o.a), v = n(o.v), f = o.find;
    if (f === "a") return ok(w) && ok(v) ? { value: w / v, unit: "A", formula: "Amps = Watts \u00f7 Volts", parts: [w, "\u00f7", v] } : null;
    if (f === "w") return ok(a) && ok(v) ? { value: a * v, unit: "W", formula: "Watts = Amps \u00d7 Volts", parts: [a, "\u00d7", v] } : null;
    if (f === "v") return ok(w) && ok(a) ? { value: w / a, unit: "V", formula: "Volts = Watts \u00f7 Amps", parts: [w, "\u00f7", a] } : null;
    return null;
  }
  // Wh = Ah x V (nominal voltage). kWh = Wh / 1000. find: "wh" | "ah"
  function battery(o) {
    var ah = n(o.ah), wh = n(o.wh), kwh = n(o.kwh), v = n(o.v), f = o.find;
    if (f === "wh") {
      if (!(ok(ah) && ok(v))) return null;
      var r = ah * v;
      return { value: r, unit: "Wh", also: r / 1000, alsoUnit: "kWh", formula: "Watt-hours = Amp-hours \u00d7 Volts", parts: [ah, "\u00d7", v] };
    }
    if (f === "ah") {
      var e = ok(wh) ? wh : (ok(kwh) ? kwh * 1000 : NaN);
      if (!(ok(e) && ok(v))) return null;
      return { value: e / v, unit: "Ah", formula: "Amp-hours = Watt-hours \u00f7 Volts", parts: [e, "\u00f7", v], fromKwh: !ok(wh) && ok(kwh) };
    }
    return null;
  }
  function fmt(x) {
    if (!isFinite(x)) return "\u2013";
    var d = Math.abs(x) >= 100 ? 1 : 2;
    var r = Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
    return r.toLocaleString("en-US", { maximumFractionDigits: d });
  }
  // "#w=1500&v=120" -> {w:"1500", v:"120"}; only known keys and plain numbers survive
  function parseHash(h) {
    var out = {}, keys = { w: 1, a: 1, v: 1, ah: 1, wh: 1, kwh: 1 };
    String(h || "").replace(/^#/, "").split("&").forEach(function (p) {
      var kv = p.split("="), k = (kv[0] || "").toLowerCase(), val = decodeURIComponent(kv[1] || "");
      if (keys[k] && /^\d{1,7}(\.\d{1,4})?$/.test(val)) out[k] = val;
    });
    return out;
  }
  var LLConv = { power: power, battery: battery, fmt: fmt, parseHash: parseHash, num: n };
  if (typeof module !== "undefined" && module.exports) { module.exports = LLConv; return; }
  root.LLConv = LLConv;
  if (typeof document === "undefined") return;

  // ---------- UI ----------
  var host = document.querySelector('[data-tool="watts-to-amps-converter"]');
  if (!host || host.getAttribute("data-ll-ready")) return;
  host.setAttribute("data-ll-ready", "1");
  host.classList.add("llw");
  var VOLTS = [["12", "12 V"], ["12.8", "12.8 V"], ["24", "24 V"], ["48", "48 V"], ["120", "120 V"], ["240", "240 V"]];
  function chips(group) {
    return '<div class="llw-chips" role="group" aria-label="Common voltages">' + VOLTS.map(function (c) {
      return '<button type="button" class="llw-chip" data-g="' + group + '" data-v="' + c[0] + '">' + c[1] + "</button>";
    }).join("") + "</div>";
  }
  function field(id, label, unit, ph) {
    return '<label class="llw-f" for="' + id + '"><span class="llw-l">' + label + '</span><span class="llw-in"><input id="' + id +
      '" inputmode="decimal" autocomplete="off" placeholder="' + ph + '"><span class="llw-u">' + unit + "</span></span></label>";
  }
  function seg(name, opts) {
    return '<div class="llw-seg" role="group" aria-label="What to find">' + opts.map(function (o, i) {
      return '<button type="button" data-s="' + name + '" data-f="' + o[0] + '" aria-pressed="' + (i ? "false" : "true") + '">' + o[1] + "</button>";
    }).join("") + "</div>";
  }
  host.innerHTML =
    '<div class="llw-sheet">' +
    '<div class="llw-bar"><span>Fig. 1</span><span>Watts, amps, volts</span></div>' +
    '<div class="llw-body">' +
    '<p class="llw-k">Find</p>' + seg("p", [["a", "Amps"], ["w", "Watts"], ["v", "Volts"]]) +
    '<div class="llw-row">' + field("llw-w", "Watts", "W", "1500") + field("llw-a", "Amps", "A", "12.5") + field("llw-v", "Volts", "V", "120") + "</div>" +
    chips("p") +
    '<div class="llw-out" aria-live="polite"><p class="llw-big" id="llw-pr">\u2013</p><p class="llw-math" id="llw-pm">Enter two numbers.</p></div>' +
    '<p class="llw-note">Amps = watts \u00f7 volts assumes a power factor of 1. Many devices with motors list a higher amp figure on their label. The label on your device wins.</p>' +
    "</div></div>" +
    '<div class="llw-sheet">' +
    '<div class="llw-bar"><span>Fig. 2</span><span>Battery: Ah, Wh, kWh</span></div>' +
    '<div class="llw-body">' +
    '<p class="llw-k">Find</p>' + seg("b", [["wh", "Watt-hours"], ["ah", "Amp-hours"]]) +
    '<div class="llw-row">' + field("llw-ah", "Amp-hours", "Ah", "100") + field("llw-wh", "Watt-hours", "Wh", "1280") + field("llw-kwh", "or kilowatt-hours", "kWh", "1.28") + field("llw-bv", "Nominal volts", "V", "12.8") + "</div>" +
    chips("b") +
    '<div class="llw-out" aria-live="polite"><p class="llw-big" id="llw-br">\u2013</p><p class="llw-math" id="llw-bm">Enter two numbers.</p></div>' +
    '<p class="llw-note">Enter the nominal voltage the battery maker states. Usable energy is usually lower than this figure, so treat it as an estimate.</p>' +
    "</div></div>" +
    '<p class="llw-note">The starting figures are examples. Type the ones on your label.</p>' +
    '<p class="llw-priv">Runs in your browser. The tool doesn\u2019t store or send what you type. This area is masked in our Microsoft Clarity recordings, though Clarity can still record clicks. The tool\u2019s code loads from jsDelivr, which receives your IP address.</p>';

  var $ = function (id) { return host.querySelector("#" + id); };
  var st = { p: "a", b: "wh" };
  var PIN = { p: { a: ["llw-w", "llw-v"], w: ["llw-a", "llw-v"], v: ["llw-w", "llw-a"] }, b: { wh: ["llw-ah", "llw-bv"], ah: ["llw-wh", "llw-kwh", "llw-bv"] } };
  var ALL = { p: ["llw-w", "llw-a", "llw-v"], b: ["llw-ah", "llw-wh", "llw-kwh", "llw-bv"] };
  function setMode(g, f) {
    st[g] = f;
    host.querySelectorAll('[data-s="' + g + '"]').forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f") === f ? "true" : "false"); });
    ALL[g].forEach(function (id) {
      var on = PIN[g][f].indexOf(id) >= 0, el = $(id);
      el.readOnly = !on; el.setAttribute("aria-readonly", on ? "false" : "true"); el.closest(".llw-f").classList.toggle("llw-off", !on);
    });
  }
  function line(r, out) {
    return r.formula + " = " + fmt(r.parts[0]) + " " + r.parts[1] + " " + fmt(r.parts[2]) + " = " + fmt(r.value) + " " + r.unit;
  }
  function calc() {
    var r = power({ w: $("llw-w").value, a: $("llw-a").value, v: $("llw-v").value, find: st.p });
    var outP = { a: "llw-a", w: "llw-w", v: "llw-v" }[st.p];
    $(outP).value = r ? fmt(r.value).replace(/,/g, "") : "";
    $("llw-pr").textContent = r ? fmt(r.value) + " " + r.unit : "\u2013";
    $("llw-pm").textContent = r ? line(r) : "Enter two numbers above zero.";
    var b = battery({ ah: $("llw-ah").value, wh: $("llw-wh").value, kwh: $("llw-kwh").value, v: $("llw-bv").value, find: st.b });
    if (st.b === "wh") { $("llw-wh").value = b ? fmt(b.value).replace(/,/g, "") : ""; $("llw-kwh").value = b ? fmt(b.also) : ""; }
    else { $("llw-ah").value = b ? fmt(b.value).replace(/,/g, "") : ""; }
    $("llw-br").textContent = b ? fmt(b.value) + " " + b.unit + (b.also !== undefined ? " (" + fmt(b.also) + " kWh)" : "") : "\u2013";
    $("llw-bm").textContent = b ? line(b) + (b.fromKwh ? " (kWh \u00d7 1,000 = Wh first)" : "") : "Enter two numbers above zero.";
  }
  host.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return;
    if (t.getAttribute("data-s")) { setMode(t.getAttribute("data-s"), t.getAttribute("data-f")); calc(); }
    if (t.getAttribute("data-v")) { var g = t.getAttribute("data-g"); $(g === "p" ? "llw-v" : "llw-bv").value = t.getAttribute("data-v"); calc(); }
  });
  var tm; host.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(calc, 250); });
  function fromHash() {
    var h = parseHash(location.hash);
    if (!Object.keys(h).length) return false;
    if (h.w || h.a) {
      if (h.w && h.a && !h.v) setMode("p", "v"); else if (h.a && !h.w) setMode("p", "w"); else setMode("p", "a");
      ALL.p.forEach(function (id) { $(id).value = ""; });
      if (h.w) $("llw-w").value = h.w; if (h.a) $("llw-a").value = h.a; if (h.v) $("llw-v").value = h.v;
    }
    if (h.ah || h.wh || h.kwh) {
      setMode("b", h.ah ? "wh" : "ah");
      ALL.b.forEach(function (id) { $(id).value = ""; });
      if (h.ah) $("llw-ah").value = h.ah; if (h.wh) $("llw-wh").value = h.wh; if (h.kwh) $("llw-kwh").value = h.kwh;
      if (h.v) $("llw-bv").value = h.v;
    }
    return true;
  }
  setMode("p", "a"); setMode("b", "wh");
  $("llw-w").value = "1500"; $("llw-v").value = "120"; $("llw-ah").value = "100"; $("llw-bv").value = "12.8";
  fromHash();
  calc();
  window.addEventListener("hashchange", function () { if (fromHash()) calc(); });
})(typeof window !== "undefined" ? window : this);
