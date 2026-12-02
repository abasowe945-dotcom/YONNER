  // ================= 7.45: окошки — свой фон, цвета, шрифты и рамка у каждого окна профиля =================
  // Ключи окошек: "*" — все сразу, "head" — шапка, "ev"/"games"… — блок раскладки, "s:gfav" — окно внутри раздела.
  // Стили лежат в cosm.win, картинки и градиенты — в cosm.bb (с теми же ключами).
  const WN_COL = ["bg", "bd", "gl", "tc", "hc", "ac"];
  const WN_NUM = {op: [0, 100], bw: [0, 8], rad: [0, 40], hs: [60, 180], bl: [0, 30]};
  // готовые виды: шрифты — только с русскими буквами
  const WN_PRESETS = [
    ["", "Как в стиле", {}],
    ["glass", "Стекло", {bg: "#ffffff", op: 8, bd: "#8d93a6", bw: 1, rad: 18, bl: 22}],
    ["neon", "Неон", {bg: "#0b0620", op: 85, bd: "#ff3cc7", bw: 2, gl: "#ff3cc7", hc: "#7df9ff", ac: "#ff5fd2", rad: 14, hf: "Tektur"}],
    ["term", "Терминал", {bg: "#031006", op: 92, bd: "#1f7a36", bw: 1, tc: "#7dff9a", hc: "#c4ffd0", ac: "#39ff6a", rad: 4, f: "Jura", hf: "Press Start 2P", hs: 80}],
    ["gold", "Золото", {bg: "#191204", op: 92, bd: "#d9b44a", bw: 2, gl: "#8a6a14", hc: "#ffe08a", ac: "#ffd24a", rad: 10, hf: "Yeseva One"}],
    ["blood", "Кровь", {bg: "#170305", op: 92, bd: "#a3121f", bw: 2, gl: "#a3121f", hc: "#ff6d74", ac: "#ff2e3e", rad: 4, hf: "Russo One"}],
    ["paper", "Бумага", {bg: "#f1ecdf", op: 100, bd: "#161512", bw: 2, tc: "#23211c", hc: "#0f0e0c", ac: "#a8231c", rad: 4, hf: "Yeseva One"}],
    ["pixel", "Пиксели", {bg: "#16142b", op: 95, bd: "#ffd60a", bw: 3, hc: "#ffd60a", ac: "#ffd60a", rad: 0, hf: "Press Start 2P", hs: 80}],
    ["bare", "Без рамки", {bg: "#000000", op: 0, bw: 0, sh: true}],
  ];
  function wnClean(o){
    if (!o || typeof o !== "object") return null;
    const r = {}, font = f => f && CS_FONTS.some(a => a[0] === f);
    WN_COL.forEach(k => { if (csCol(o[k])) r[k] = o[k]; });
    ["f", "hf"].forEach(k => { if (font(o[k])) r[k] = o[k]; });
    Object.entries(WN_NUM).forEach(([k, [a, b]]) => { if (o[k] !== "" && o[k] != null && Number.isFinite(+o[k])) r[k] = Math.max(a, Math.min(b, +o[k])); });
    ["sh", "ha"].forEach(k => { if (o[k]) r[k] = true; });
    if (!r.bg) delete r.op;
    if (r.hs === 100) delete r.hs;
    if (r.bl === 0) delete r.bl;
    return Object.keys(r).length ? r : null;
  }
  const wnHasImg = b => !!(b && (b.img || b.grad));
  const wnRgba = (hex, op) => `rgba(${[1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(",")},${+(op / 100).toFixed(3)})`;
  const WN_CLS = ["cw", "cw-bg", "cw-clear", "cw-bl", "cw-bd", "cw-gl", "cw-rad", "cw-tc", "cw-hc", "cw-ac", "cw-f", "cw-hf", "cw-hs", "cw-ha", "cw-sh"];
  function wnPaint(el, s){
    el.classList.remove(...WN_CLS);
    ["bg", "bl", "bd", "bw", "gl", "rad", "tc", "hc", "ac", "f", "hf", "hs"].forEach(k => el.style.removeProperty("--w-" + k));
    if (!s || !Object.keys(s).length) return;
    const c = ["cw"], v = {};
    const put = (k, val) => { c.push("cw-" + k); v["--w-" + k] = val; };
    if (s.bg){ put("bg", wnRgba(s.bg, s.op ?? 100)); if ((s.op ?? 100) === 0 && !s.bl) c.push("cw-clear"); }
    if (s.bl) put("bl", s.bl + "px");
    if (s.bd || s.bw != null){ c.push("cw-bd"); v["--w-bd"] = s.bd || "#ffffff"; v["--w-bw"] = (s.bw ?? 2) + "px"; }
    if (s.gl) put("gl", s.gl);
    if (s.rad != null) put("rad", s.rad + "px");
    ["tc", "hc", "ac"].forEach(k => { if (s[k]) put(k, s[k]); });
    ["f", "hf"].forEach(k => { if (s[k]) put(k, csFam(s[k])); });
    if (s.hs) put("hs", s.hs / 100);
    if (s.ha) c.push("cw-ha");
    if (s.sh) c.push("cw-sh");
    el.classList.add(...c); Object.entries(v).forEach(([k, val]) => el.style.setProperty(k, val));
  }
  // картинка, видео или градиент за окошком: свой слой под содержимым, чтобы размытие и яркость не трогали текст
  function wnBg(el, b, cls, still){
    let box = el.querySelector(":scope>.bb-bg");
    el.classList.toggle(cls, wnHasImg(b));
    if (!wnHasImg(b)){ if (box) box.remove(); el.style.removeProperty("--bbglass"); return; }
    if (!box){ box = document.createElement("span"); box.className = "bb-bg"; box.setAttribute("aria-hidden", "true"); el.prepend(box); }
    const v = stBbVal(b), pst = b.pst && (still || (typeof bgLite === "function" && bgLite())), vid = !!(b.img && b.v && !pst);
    const m = document.createElement(vid ? "video" : "i");
    box.textContent = ""; box.appendChild(m);
    box.style.background = b.grad && !b.img ? `linear-gradient(${v.ang}deg,${stCol(b.c1) || "#222222"},${stCol(b.c2) || "#000000"})` : "";
    box.style.filter = `brightness(${v.br / 100})`;
    const crop = `object-position:${v.x}% ${v.y}%;background-position:${v.x}% ${v.y}%;transform:scale(${v.s});transform-origin:${v.x}% ${v.y}%;`;
    if (vid){ m.muted = true; m.loop = true; m.autoplay = true; m.setAttribute("muted", ""); m.setAttribute("playsinline", ""); m.preload = "metadata"; if (b.pst) m.poster = stMed(b.pst); m.src = stMed(b.img); m.style.cssText = crop;
      const r = m.play(); if (r && r.catch) r.catch(() => { /* ожидаемо: браузер не дал автозапуск */ }); }
    else m.style.cssText = b.img ? `inset:${-2 * v.blur}px;background-image:url('${stMed(b.v ? b.pst : b.img)}');${crop}${v.blur ? `filter:blur(${v.blur}px)` : ""}` : "";
    el.style.setProperty("--bbglass", v.glass / 100);
  }
  // раскрасить все окошки уже нарисованного профиля
  function wnApply(pf, C, mine){
    const W = C.win && typeof C.win === "object" ? C.win : {}, B = C.bb && typeof C.bb === "object" ? C.bb : {};
    const keyOf = el => { const b = el.closest(".ly-b[data-lyk]"); return b && pf.contains(b) ? b.dataset.lyk : ""; };
    const merge = (hasImg, own, ...keys) => {
      const s = Object.assign({}, ...keys.map(k => k && wnClean(W[k])));
      // общая плотная заливка не должна закрывать картинку, которую поставили именно сюда
      if (hasImg && s.bg && !(own && wnClean(W[own]) && wnClean(W[own]).bg)) s.op = Math.min(s.op ?? 100, 35);
      return s;
    };
    // у маленького окошка картинка лежит прямо в нём (под его рамкой), у раздела с полками — за всем разделом
    pf.querySelectorAll(".ly-b[data-lyk]").forEach(el => {
      const k = el.dataset.lyk, b = !el.querySelector(":scope>.pf-card") && wnHasImg(B[k]) ? B[k] : null, s = wnClean(W[k]);
      wnBg(el, b, "has-bb", false);
      if (b && s && s.rad != null) el.style.borderRadius = s.rad + "px"; else el.style.removeProperty("border-radius");
    });
    pf.querySelectorAll(".pf-card").forEach(el => {
      const k = keyOf(el), own = k && wnHasImg(B[k]) ? B[k] : null, b = own || B["*"];
      wnBg(el, b, "has-bbs", !own);
      wnPaint(el, merge(wnHasImg(b), k, "*", k));
    });
    pf.querySelectorAll(".pf-box").forEach(el => {
      const k = keyOf(el), wk = el.dataset.wk || "", own = wnHasImg(B[wk]) ? B[wk] : null;
      const b = own || (k && wnHasImg(B[k]) ? null : B["*"]);
      wnBg(el, b, "has-bbs", !own);
      wnPaint(el, merge(wnHasImg(b) || !!(k && wnHasImg(B[k])), wk, "*", k, wk));
    });
    // заголовок раздела красится вместе с разделом, иначе тёмные буквы «Бумаги» пропадали бы на тёмной странице
    pf.querySelectorAll(".pf-fh").forEach(el => { const k = keyOf(el); wnPaint(el, merge(!!(k && wnHasImg(B[k])), k, "*", k)); });
    const head = pf.querySelector(".pf-head"); if (head) wnPaint(head, wnClean(W.head));
    csFontLoad(Object.values(W).flatMap(s => s ? [s.f, s.hf] : []));
    wnMarks(pf, mine);
  }

  // ---- кнопки «Изменить» прямо на окошках, пока открыт редактор
  const wnTitle = el => { const h = el.querySelector(":scope>header h3"); return (h && h.firstChild && h.firstChild.textContent.trim()) || "Окошко"; };
  function wnMarks(pf, mine){
    pf.querySelectorAll(".e9-wbtn,.e9-wbar").forEach(x => x.remove());
    pf.querySelectorAll(".e9-on").forEach(x => x.classList.remove("e9-on"));
    if (!mine || typeof ED7 === "undefined" || !ED7 || ED7.shelf === "lay") return;
    const btn = (attr, label, title) => `<button type="button" class="e9-wbtn" ${attr} title="${esc(title)}" aria-label="${esc(title)}">${ICON.edit}<span>${esc(label)}</span></button>`;
    const win = (k, label, name) => btn(`data-e9win="${esc(k)}"`, label, `Настроить «${name}»`);
    pf.querySelectorAll(".ly-b[data-lyk]").forEach(el => {
      const k = el.dataset.lyk, name = e9Name(k), fh = el.querySelector(":scope>.pf-floor>.pf-fh");
      if (fh) fh.insertAdjacentHTML("beforeend", win(k, "Весь раздел", name));
      else if (el.querySelector(":scope>.pf-card")) el.insertAdjacentHTML("beforeend", win(k, "Изменить", name));
    });
    pf.querySelectorAll(".pf-box[data-wk]").forEach(el => el.insertAdjacentHTML("beforeend", win(el.dataset.wk, "Изменить", wnTitle(el))));
    const head = pf.querySelector(".pf-head");
    if (head) head.insertAdjacentHTML("beforeend", `<div class="e9-wbar">${btn('data-e9go="look:hdr"', "Картинка шапки", "Картинка шапки")}${win("head", "Цвет и рамка", "Шапка")}${btn('data-e9go="me:ava"', "Аватар", "Аватар")}${btn('data-e9go="me:nk"', "Ник", "Ник")}</div>`);
    if (ED7.open === "box" && ED7.bb && ED7.bb !== "*"){ const el = e9WinEl(ED7.bb); if (el) el.classList.add("e9-on"); }
  }

  // ---- редактор: выбор окошка и его настройки
  const e9WinEl = k => {
    const S = "#aMain .pf ";
    if (!k || k === "*") return document.querySelector(`${S}.pf-card,${S}.pf-box`);
    if (k === "head") return document.querySelector(S + ".pf-head");
    if (k.startsWith("s:")) return document.querySelector(`${S}.pf-box[data-wk="${CSS.escape(k)}"]`);
    return e9BlockEl(k);
  };
  const e9BlockEl = k => document.querySelector(`#aMain .pf .ly-b[data-lyk="${CSS.escape(k || "")}"]`);
  const e9BlockOf = k => { if (LY_NAME[k]) return k; const el = k && k.startsWith("s:") && e9WinEl(k), b = el && el.closest(".ly-b[data-lyk]"); return b ? b.dataset.lyk : ""; };
  const e9WinName = k => k === "*" ? "Все окошки" : k === "head" ? "Шапка" : k.startsWith("s:") ? (e9WinEl(k) ? wnTitle(e9WinEl(k)) : "Окошко") : e9Name(k);
  const e9WinHas = k => !!ED7 && (!!wnClean(ED7.d.win[k]) || wnHasImg(ED7.d.bb[k]));
  function e9WinSel(){ const k = ED7.bb || "*"; return k.startsWith("s:") && !e9WinEl(k) && !e9WinHas(k) ? "*" : k; }
  const e9WinCount = () => new Set([...Object.keys(ED7.d.win), ...Object.keys(ED7.d.bb)].filter(e9WinHas)).size;

  // кадр в панели повторяет пропорции настоящего окошка, чтобы было видно ровно то, что получится
  function e9BbSize(k){
    const el = e9WinEl(k), b = el && el.getBoundingClientRect(), w = b && b.width ? b.width : 600, h = b && b.height ? b.height : 300;
    const side = document.getElementById("ed7"), pw = Math.max(200, (side ? side.clientWidth : 380) - 50), cw = Math.max(130, Math.min(pw, 220 * w / h)), ch = Math.min(320, cw * h / w);
    return {r: +(cw / w).toFixed(3), css: `width:${Math.round(cw)}px;height:${Math.round(ch)}px;flex:none;align-self:center`};
  }
  const e9WinColor = (path, cur, label, def) => `<div class="e9-wcol">${e9Color(path, csCol(cur) || def, label)}${cur ? `<button type="button" class="e9-wx" data-e9do="del:${esc(path)}" title="Вернуть как в стиле" aria-label="Сбросить: ${label}">✕</button>` : ""}</div>`;
  function e9WinBgUI(k, b, w){
    const p = `bb.${k}.`, v = stBbVal(b);
    let h = "";
    if (b.img){
      const still = b.v ? b.pst : b.img;
      h += e9Crop("bb", still && !b.v ? stMed(still) : b.pst ? stMed(b.pst) : "", b.v ? stMed(b.img) : "", e9BbSize(k))
        + e9Row(e9Btn("wingal", "С backgrounds.gallery", "main") + e9Btn("bbpick", "Свой файл") + e9Btn("del:bb." + k + ".img", "Убрать картинку"))
        + e9Range(p + "s", "Масштаб", 1, 3, .02, v.s) + (b.v ? "" : e9Range(p + "blur", "Размытие картинки", 0, 20, 1, v.blur, "px"));
    } else {
      h += `<div class="e9-drop" data-e9drop="bb" data-e9do="bbpick">Перетащи картинку, GIF или видео,<br>Ctrl+V или нажми</div>`
        + e9Row(e9Btn("wingal", "С backgrounds.gallery", "main") + e9Btn("bbpick", "Свой файл"))
        + e9Check(p + "grad", "Градиент", "двухцветная заливка вместо картинки", b.grad)
        + (b.grad ? e9Row(e9Color(p + "c1", stCol(b.c1) || "#2a0845", "первый") + e9Color(p + "c2", stCol(b.c2) || "#6441a5", "второй")) + e9Range(p + "ang", "Угол", 0, 360, 5, v.ang, "°") : "");
    }
    if (wnHasImg(b)) h += e9Range(p + "br", "Яркость", 20, 150, 5, v.br, "%") + (w.bg ? "" : e9Range(p + "glass", "Тёмная подложка под текстом", 0, 90, 5, v.glass, "%")) + e9Row(e9Btn("bbclr", "Убрать фон окошка", "red"));
    h += e9More("wlib", bgLibHTML("bg"), "Мои фоны с backgrounds.gallery");
    h += e9Lbl(wnHasImg(b) ? "Цветная плёнка поверх картинки" : "Цвет окошка") + e9Row(e9WinColor(`win.${k}.bg`, w.bg, "цвет", "#14161c"));
    if (w.bg) h += e9Range(`win.${k}.op`, "Плотность цвета", 0, 100, 5, w.op ?? 100, "%");
    h += e9Range(`win.${k}.bl`, "Размывать то, что позади окошка", 0, 30, 1, w.bl || 0, "px");
    return h;
  }
  function e9WinTextUI(k, w){
    csFontLoad(CS_FONTS.map(f => f[0]));
    const p = `win.${k}.`, head = k === "head"; // у шапки вместо заголовка — ник, у него свои настройки
    return (head ? e9Row(e9Btn("gonick", "Шрифт и цвет ника", "main")) : e9Lbl("Шрифт заголовка") + e9Fonts(p + "hf", w.hf)
      + e9Range(p + "hs", "Размер заголовка", 60, 180, 5, w.hs || 100, "%"))
      + e9Lbl("Шрифт текста") + e9Fonts(p + "f", w.f)
      + e9Lbl("Цвета") + e9Row((head ? "" : e9WinColor(p + "hc", w.hc, "заголовок", "#ffffff")) + e9WinColor(p + "tc", w.tc, "текст", "#e8e8ec") + e9WinColor(p + "ac", w.ac, "значки и цифры", "#ff375f"))
      + e9Check(p + "sh", "Тень под буквами", "чтобы читалось на пёстром фоне", w.sh)
      + (head ? "" : e9Check(p + "ha", "Заголовок по центру", "", w.ha));
  }
  function e9WinFrameUI(k, w){
    const p = `win.${k}.`, y = ED7.d.sty;
    let h = e9Lbl("Рамка и свечение") + e9Row(e9WinColor(p + "bd", w.bd, "рамка", "#ffffff") + e9WinColor(p + "gl", w.gl, "свечение", "#5e5ce6"))
      + e9Range(p + "bw", "Толщина рамки", 0, 8, 1, w.bw ?? (w.bd ? 2 : 1), "px");
    if (k === "*") h += e9Range("sty.rad", "Скругление углов", 0, 30, 1, y.rad == null || y.rad === "" ? 14 : y.rad, "px")
      + (y.rad != null && y.rad !== "" ? e9Row(e9Btn("del:sty.rad", "Углы как в стиле")) : "")
      + e9Check("sty.glass", "Матовое стекло", "окошки полупрозрачные, фон просвечивает", y.glass)
      + e9Check("sty.bd", "Обводка цветом акцента", "тонкая рамка вокруг каждого окошка", y.bd)
      + e9Check("sty.dense", "Плотнее", "меньше отступов — больше влезает на экран", y.dense);
    else h += e9Range(p + "rad", "Скругление углов", 0, 40, 1, w.rad ?? 14, "px");
    return h;
  }
  function e9WinUI(){
    const d = ED7.d, sel = e9WinSel(); ED7.bb = sel;
    const grid = d.grid ? d.grid.b : [], blk = e9BlockOf(sel), blkEl = blk && e9BlockEl(blk);
    const chip = (k, l) => `<button type="button" data-e9bb="${esc(k)}" aria-pressed="${sel === k}">${e9WinHas(k) ? "● " : ""}${esc(l)}</button>`;
    const subs = blkEl ? [...blkEl.querySelectorAll(".pf-box[data-wk]")] : [];
    const w = d.win[sel] || {}, b = d.bb[sel] || {}, tab = sel === "head" && ED7.wt === "bg" ? "text" : ED7.wt || "bg";
    const tabs = [["bg", "Фон"], ["text", "Шрифт и цвет"], ["frame", "Рамка"]].filter(t => sel !== "head" || t[0] !== "bg");
    const preset = WN_PRESETS.find(x => JSON.stringify(wnClean(x[2])) === JSON.stringify(wnClean(w)));
    let h = e9Hint("Нажми на любое окошко в профиле (или на кнопку «Изменить» на нём) — или выбери здесь.")
      + `<div class="e9-chips">${chip("*", "Все окошки")}${chip("head", "Шапка")}${grid.map(x => chip(x.k, e9Name(x.k))).join("")}</div>`;
    if (subs.length) h += e9Lbl(`Внутри «${esc(e9Name(blk))}»`) + `<div class="e9-chips">${subs.map(x => chip(x.dataset.wk, wnTitle(x))).join("")}</div>`;
    h += `<div class="e9-win"><h4>${esc(e9WinName(sel))}</h4>`;
    if (sel !== "*" && sel !== "head" && !e9WinEl(sel)) h += e9Hint("Это окошко сейчас пустое или спрятано, поэтому в профиле его не видно.");
    h += e9Lbl("Готовый вид") + `<div class="e9-chips">${WN_PRESETS.map(([id, l]) => `<button type="button" data-e9wp="${id}" aria-pressed="${!!preset && preset[0] === id}">${l}</button>`).join("")}</div>`
      + `<div class="e9-tabs" role="tablist">${tabs.map(([t, l]) => `<button type="button" role="tab" data-e9wt="${t}" aria-selected="${tab === t}">${l}</button>`).join("")}</div>`
      + (tab === "bg" ? e9WinBgUI(sel, b, w) : tab === "text" ? e9WinTextUI(sel, w) : e9WinFrameUI(sel, w))
      + (sel === "head" ? e9Row(e9Btn("gohdr", "Картинка шапки")) : "");
    if (sel !== "*" && sel !== "head" && e9WinHas(sel)) h += e9Row(e9Btn("wall", "Так же на все окошки") + e9Btn("wreset", "Сбросить это окошко", "red"));
    else if (sel !== "*" && e9WinHas(sel)) h += e9Row(e9Btn("wreset", "Сбросить шапку", "red"));
    else if (sel === "*" && e9WinCount()) h += e9Row(e9Btn("wresetall", "Сбросить все окошки", "red"));
    return h + "</div>";
  }

  function e9WinSetBg(k, o){
    const b = ED7.d.bb[k] || {};
    const next = {br: 100 - csNum(b.dim, 0, 90, 20), glass: 30, blur: 0, ...b, v: undefined, pst: undefined, ...o, x: 50, y: 50, s: 1};
    delete next.fk; delete next.dim;
    ED7.d.bb[k] = next;
    const w = ED7.d.win[k]; if (w && w.bg && (w.op ?? 100) > 55) w.op = 35; // плотный цвет закрыл бы картинку
    ED7.wt = "bg"; e9Redo();
  }
  async function e9BbFile(f){
    const k = ED7 && ED7.bb; if (!k || k === "head" || !f || !/^(image|video)\//.test(f.type)) return;
    const video = /^video\//.test(f.type);
    if (video && f.size > 3.4 * 1024 * 1024){ toast("Видео тяжелее 3,4 МБ — сожми, иначе у друзей без VPN не откроется"); return; }
    if (f.type === "image/gif" && f.size > 2.5 * 1024 * 1024){ toast("Гифка тяжелее 2,5 МБ — у друзей без VPN не откроется. Сожми её"); return; }
    if (!video && f.type !== "image/gif") f = await e9Shrink(f, 1920, 1.5, "фон окошка: сжатие картинки");
    if (ED7) e9WinSetBg(k, {img: URL.createObjectURL(f), v: video || undefined});
  }
  // фон окошка из backgrounds.gallery: файл уже лежит в базе, остаётся примерить и положить в «Мои фоны»
  async function e9WinImport(k, r){
    if (!ED7) return false;
    const o = {img: r.path, v: r.media === "video" || undefined, pst: r.poster_path || undefined};
    const lib = bgLib(); lib.bg = [{id: o.img, v: o.v, pst: o.pst, t: r.title}, ...lib.bg.filter(x => x.id !== o.img)].slice(0, 60);
    ED7.bb = k; e9WinSetBg(k, o);
    if (await saveProf({cosm: {...((MEP && MEP.cosm) || {}), lib}}) && ED7) e9Panel();
    return true;
  }
  function e9WinPreset(id){
    const p = WN_PRESETS.find(x => x[0] === id), k = ED7 && ED7.bb; if (!p || !k) return;
    if (!id){ delete ED7.d.win[k]; if (k === "*") ["rad", "glass", "bd"].forEach(x => delete ED7.d.sty[x]); }
    else { const w = {...p[2]}; if (w.bg && wnHasImg(ED7.d.bb[k])) w.op = Math.min(w.op ?? 100, 45); ED7.d.win[k] = w; }
    e9Redo();
  }
  const e9WinActs = {
    wingal: () => bgSheet(null, {win: ED7.bb, name: e9WinName(ED7.bb)}),
    gohdr: () => e9Shelf("look", "hdr"),
    gonick: () => e9Shelf("me", "nk"),
    wall: () => { const d = ED7.d, k = ED7.bb, w = d.win[k], b = d.bb[k], head = d.win.head;
      d.win = {}; if (head) d.win.head = head; if (w) d.win["*"] = e9J(w); d.bb = wnHasImg(b) ? {"*": e9J(b)} : {};
      ED7.bb = "*"; e9Redo(); toast("Теперь все окошки такие. Передумал — «Шаг назад»"); },
    wreset: () => { delete ED7.d.win[ED7.bb]; delete ED7.d.bb[ED7.bb]; e9Redo(); },
    wresetall: () => { ED7.d.win = {}; ED7.d.bb = {}; ["rad", "glass", "bd", "dense"].forEach(x => delete ED7.d.sty[x]); e9Redo(); toast("Окошки как в стиле. Передумал — «Шаг назад»"); },
  };
  // панель и профиль — к выбранному окошку
  function e9BbShow(scrollPage){
    const body = document.querySelector("#ed7 .e9-body"), box = body && body.querySelector(".e9-win");
    if (box) body.scrollTop += box.getBoundingClientRect().top - body.getBoundingClientRect().top - 8;
    const el = scrollPage && ED7.bb !== "*" && e9WinEl(ED7.bb); if (el) scrollTo({top: Math.max(0, el.getBoundingClientRect().top + scrollY - 70), behavior: "smooth"});
  }
  function e9BbOpen(k){ if (!ED7) return; ED7.bb = k; e9Shelf("look", "box"); e9BbShow(true); }
  // какое окошко под указателем
  function e9WinAt(t){
    const bx = t.closest(".pf-box[data-wk]"); if (bx) return bx.dataset.wk;
    const b = t.closest(".ly-b[data-lyk]"); return b ? b.dataset.lyk : "";
  }
  // картинку можно бросить прямо на окошко или на шапку, не целясь в панель
  const e9DropAt = e => {
    if (typeof ED7 === "undefined" || !ED7 || ED7.shelf === "lay" || !e.target.closest) return null;
    if (![...(e.dataTransfer?.types || [])].includes("Files")) return null;
    if (!e.target.closest("#aMain .pf")) return null;
    const head = e.target.closest(".pf-head"); if (head) return {el: head, head: true};
    const k = e9WinAt(e.target); return k ? {el: e.target.closest(".pf-box[data-wk]") || e.target.closest(".ly-b[data-lyk]"), k} : null;
  };
  const e9DropClear = () => document.querySelectorAll(".e9-over").forEach(x => x.classList.remove("e9-over"));
  document.addEventListener("dragover", e => { const at = e9DropAt(e); e9DropClear(); if (!at) return; e.preventDefault(); at.el.classList.add("e9-over"); });
  document.addEventListener("dragend", e9DropClear);
  document.addEventListener("drop", e => {
    const at = e9DropAt(e); e9DropClear(); if (!at) return; e.preventDefault();
    const f = [...(e.dataTransfer.files || [])].find(f => /^(image|video)\//.test(f.type)); if (!f){ toast("Перетащи файл картинки"); return; }
    if (at.head){ e9Shelf("look", "hdr"); e9Hdr(f); return; }
    e9BbOpen(at.k); e9BbFile(f);
  });
