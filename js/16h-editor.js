  // ================= 7.41: «Оформление» — весь вид профиля в одном редакторе =================
  // Всё примеряется на черновике: настоящий профиль рядом с панелью меняется сразу, но в базу ничего не уходит,
  // пока не нажато «Применить». Черновик — копия profiles.cosm; она же стоит в LY_ED и CS_PREV,
  // поэтому профиль рисуется из неё тем же кодом, что и всегда. Аватарка и фон страницы лежат в ED7.prof.
  let ED7 = null;
  const ed7On = () => !!ME; // 7.42: редактор открыт всем; свои рамки и стили по-прежнему загружает только владелец

  const E9_SHELVES = [["me", "Аватар, рамка, ник", "Аватар и ник", "img"], ["look", "Фон, шапка, окошки, украшения", "Вид", "palette"], ["lay", "Раскладка", "Раскладка", "grid"], ["th", "Мои темы", "Темы", "star"]];
  const E9_GRID = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v5H4zM4 13h9v7H4zM17 13h3v7h-3z"/></svg>`;
  const E9_FIRST = {me: "ava", look: "style", lay: "preset", th: "my"};
  const E9_STYLES = ["base", "glass", "valve", "chrome", "neon", "vhs", "manga", "goth"]; // остальные встроенные в списке не показываем, но кто надел — у того остаются
  const E9_AC = ["#ff375f", "#ff9f0a", "#ffd60a", "#30d158", "#64d2ff", "#0a84ff", "#5e5ce6", "#bf5af2", "#e5e5ea"];
  const E9_NG = ["#ff375f", "#ffd60a"], E9_THEMES_MAX = 8;
  const e9Keys = () => [...ST_LOOK, "snd", "track", "cnt", "layout", "hide"]; // что «Применить» переносит из черновика в профиль
  const e9J = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
  const e9P = () => ({...myProf(), ...(ED7 ? ED7.prof : {})}); // я — с учётом примерки
  const e9Saved = () => { const s = MEP && MEP.cosm && MEP.cosm.saved; return Array.isArray(s) ? s.filter(t => t && t.id && t.look) : []; };

  // ---- черновик
  function e9Fill(d){
    d.grid = lyNorm(d.grid); d.theme = d.theme || "base"; d.fx = d.fx || ""; d.frame = d.frame || "";
    d.sty = d.sty || {}; d.txt = d.txt || {}; d.nk = d.nk || {}; d.stk = Array.isArray(d.stk) ? d.stk : []; d.bb = d.bb || {}; d.cnt = Array.isArray(d.cnt) ? d.cnt : [];
    ["hdr", "pal", "bgx", "snd", "track"].forEach(k => { d[k] = d[k] || null; });
    return d;
  }
  // черновик → то, что реально уйдёт в профиль: без пустышек и служебных пометок
  function e9Clean(d, auto){
    const c = {}; e9Keys().forEach(k => { if (d[k] != null) c[k] = e9J(d[k]); });
    if (c.theme === "base") delete c.theme;
    if (c.stk) c.stk = c.stk.filter(x => x && (x.e || x.img)).map(({fk, ...x}) => x);
    if (c.bb) Object.keys(c.bb).forEach(k => { const x = c.bb[k]; if (x) delete x.fk; if (!x || !(x.img || x.grad)) delete c.bb[k]; });
    if (c.nk) Object.keys(c.nk).forEach(k => { if (c.nk[k] == null || c.nk[k] === false || c.nk[k] === "") delete c.nk[k]; });
    if (c.txt) Object.keys(c.txt).forEach(k => { const v = c.txt[k]; if (!v || !(v.f || csCol(v.c) || csNum(v.s, 60, 220, 100) !== 100)) delete c.txt[k]; });
    if (c.hdr){ delete c.hdr.blob; if (!c.hdr.img) delete c.hdr; }
    if (c.bgx){ if (Array.isArray(c.bgx.ly)){ c.bgx.ly = c.bgx.ly.filter(l => l && l.img).map(({key, ...l}) => l); if (!c.bgx.ly.length) delete c.bgx.ly; }
      if (!c.bgx.grad && !c.bgx.media && !c.bgx.pat && !c.bgx.ly) delete c.bgx; }
    // сетку, которую редактор подставил сам и никто не трогал, не сохраняем — профиль остаётся как был
    if (c.grid && auto && JSON.stringify(c.grid) === auto && !(c.stk || []).some(x => x.b !== "head") && !Object.keys(c.bb || {}).length) delete c.grid;
    Object.keys(c).forEach(k => { const v = c[k]; if (v === "" || (typeof v === "object" && !Object.keys(v).length)) delete c[k]; });
    return c;
  }
  const e9Prof = () => Object.fromEntries(Object.entries(ED7.prof).filter(([k, v]) => e9Stable(v) !== e9Stable((MEP || {})[k])));
  // сравнение без учёта порядка ключей: база хранит объекты со своим порядком
  const e9Stable = v => Array.isArray(v) ? "[" + v.map(e9Stable).join(",") + "]" : v && typeof v === "object" ? "{" + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ":" + e9Stable(v[k])).join(",") + "}" : JSON.stringify(v ?? null);
  const e9State = () => e9Stable([e9Clean(ED7.d, ED7.auto), e9Prof()]);
  const e9Dirty = () => !!ED7 && e9State() !== ED7.base;
  const e9Snap = () => { const {files, ed7, ...d} = ED7.d; return JSON.stringify({d, prof: ED7.prof, auto: ED7.auto}); };
  // шаг в историю: любое изменение, откуда бы оно ни пришло, замечаем после перерисовки профиля
  function e9Commit(){
    if (!ED7) return; if (ED7.hold) return e9Soon();
    const s = e9Snap(); if (s === ED7.last) return;
    ED7.hist.push(ED7.last); if (ED7.hist.length > 40) ED7.hist.shift(); ED7.last = s; e9Panel();
  }
  const e9Soon = () => { clearTimeout(e9Soon.t); e9Soon.t = setTimeout(e9Commit, 300); };
  function e9After(mine){ if (ED7 && mine) e9Soon(); }
  function e9Undo(){
    if (!ED7 || !ED7.hist.length) return;
    const s = ED7.hist.pop(), o = JSON.parse(s), d = ED7.d;
    Object.keys(d).forEach(k => { if (k !== "files" && k !== "ed7") delete d[k]; }); Object.assign(d, o.d); ED7.prof = o.prof; ED7.auto = o.auto; ED7.last = s; stSel = null;
    document.querySelectorAll(".stk-tb").forEach(x => x.remove()); e9View(); e9Panel();
  }
  const e9View = () => { if (ED7 && route === "home") lyDraw(); };
  const e9Live = () => { if (e9Live.t) return; e9Live.t = setTimeout(() => { e9Live.t = 0; e9View(); }, 70); };
  const e9Redo = () => { e9View(); e9Panel(); };

  // блоки на странице нужны, чтобы вешать на них фон и стикеры; пока их не трогали, это просто вид «Лаунчер»
  function e9GridFrom(d){
    const g = lyNorm(LY_PRESET.launcher()), floors = CS_FLOORS.map(f => f[0]);
    const ord = (Array.isArray(d.layout) ? d.layout : floors).filter(k => floors.includes(k)); floors.forEach(k => { if (!ord.includes(k)) ord.push(k); });
    const hide = Array.isArray(d.hide) ? d.hide : [];
    g.b = [...ord.filter(k => !hide.includes(k)).map(k => ({k, w: 4, z: "m"})), ...g.b.filter(x => !floors.includes(x.k))];
    return g;
  }
  function e9NeedGrid(){ if (!ED7.d.grid){ ED7.d.grid = e9GridFrom(ED7.d); ED7.auto = JSON.stringify(ED7.d.grid); ED7.last = e9Snap(); } }
  function e9DropAuto(){ const d = ED7.d; if (d.grid && ED7.auto && JSON.stringify(d.grid) === ED7.auto && !d.stk.some(x => x.b !== "head") && !Object.values(d.bb).some(x => x && (x.img || x.grad))){ d.grid = null; ED7.auto = null; ED7.last = e9Snap(); } }
  const e9Needs = (shelf, sec) => shelf === "lay" || sec === "box" || sec === "stk";

  // ---- открыть, переключить, закрыть
  function e9Open(shelf = "me", sec){
    if (!ed7On()) return;
    if (route !== "home"){ go("home"); setTimeout(() => { if (route === "home") e9Open(shelf, sec); }, 250); return; }
    if (ED7){ e9Shelf(shelf, sec); return; }
    const d = e9Fill(e9J((MEP && MEP.cosm) || {})); d.files = {}; d.ed7 = shelf;
    ED7 = {d, prof: {}, hist: [], shelf, open: sec || E9_FIRST[shelf], more: {}, auto: null, up: new Map(), prevPaste: pasteTarget, min: false, hold: false, busy: false};
    stSel = null; LY_ED = d; CS_PREV = d; ED7.base = e9State(); ED7.last = e9Snap();
    if (e9Needs(shelf, ED7.open)) e9NeedGrid();
    document.body.classList.add("ed7"); scrollTo(0, 0); render(); e9Panel(); e9Reveal();
    if (!COSM && !COSM_OFF) loadCosm().then(() => e9Panel());
    if (!FR) loadFriends().then(() => e9Panel());
  }
  function e9Shelf(shelf, sec){
    if (!ED7) return;
    ED7.shelf = shelf; ED7.d.ed7 = shelf; ED7.open = sec || E9_FIRST[shelf]; ED7.min = false; stSel = null;
    document.querySelectorAll(".stk-tb").forEach(x => x.remove());
    if (e9Needs(shelf, ED7.open)) e9NeedGrid(); else e9DropAuto();
    e9View(); e9Panel(); e9Reveal(); e9Focus();
  }
  // и сам профиль подвинуть к тому, что сейчас настраивают
  function e9Focus(){
    if (!ED7) return; const k = ED7.open;
    if (["ava", "frame", "glow", "nk", "hdr", "head", "stk"].includes(k)){ scrollTo({top: 0, behavior: "smooth"}); return; }
    if (!["blocks", "box"].includes(k)) return;
    const b = document.querySelector("#aMain .pf .ly, #aMain .pf .pf-cols"); if (b) scrollTo({top: Math.max(0, b.getBoundingClientRect().top + scrollY - 70), behavior: "smooth"});
  }
  // открытый раздел — на виду
  function e9Reveal(){ const b = document.querySelector("#ed7 .e9-body"), s = b && b.querySelector(".e9-sec.on"); if (b && s) b.scrollTop = Math.max(0, s.offsetTop - b.offsetTop - 6); else if (b) b.scrollTop = 0; }
  function e9Close(){
    if (!ED7) return;
    const prev = ED7.prevPaste; ED7 = null; LY_ED = null; CS_PREV = null; stSel = null; clearTimeout(e9Soon.t);
    const el = document.getElementById("ed7"); if (el) el.remove();
    document.querySelectorAll(".stk-tb").forEach(x => x.remove());
    document.body.classList.remove("ed7", "ed7-min"); pasteTarget = prev;
    if (route === "home") lyDraw();
  }
  function e9Cancel(){ if (e9Dirty() && !confirm("Закрыть без сохранения? Профиль останется как был.")) return; e9Close(); }
  window.addEventListener("hashchange", () => { if (ED7 && route !== "home"){ const dirty = e9Dirty(); e9Close(); if (dirty) toast("Оформление закрыто без сохранения — профиль не менялся"); } });

  // ---- сохранить: только здесь файлы уходят в базу
  async function e9Upload(){
    const done = ED7.up;
    const walk = async o => {
      for (const k of Object.keys(o)){ const v = o[k];
        if (typeof v === "string" && v.startsWith("blob:")){
          if (!done.has(v)){ const b = await (await fetch(v)).blob(); done.set(v, (await assets.upload(b, {type: b.type || "image/jpeg"})).id); }
          o[k] = done.get(v);
        } else if (v && typeof v === "object" && !(v instanceof Blob)) await walk(v);
      }
    };
    const {files, ...rest} = ED7.d; await walk(rest); Object.assign(ED7.d, rest); await walk(ED7.prof);
    ED7.last = e9Snap();
  }
  const e9Fail = (err, where) => { toast(err && err.code ? upErr(err) : "Не сохранилось — проверь интернет и нажми ещё раз"); if (!(err && err.code)) logErr(where, err); };
  async function e9Apply(){
    if (!ED7 || ED7.busy) return;
    if (!e9Dirty()){ e9Close(); toast("Ничего не менялось"); return; }
    const ed = ED7; ed.busy = true; e9Panel();
    try {
      await e9Upload();
      const out = e9Clean(ed.d, ed.auto), cosm = {...((MEP && MEP.cosm) || {})};
      e9Keys().forEach(k => { if (out[k] === undefined) delete cosm[k]; else cosm[k] = out[k]; });
      if (await saveProf({cosm, ...e9Prof()})){ e9Close(); toast("Профиль обновлён"); SND.click(); return; }
    } catch(err){ e9Fail(err, "оформление: применить"); }
    if (ED7){ ED7.busy = false; e9Panel(); }
  }

  // ---- темы
  function e9Look(){
    const c = e9Clean(ED7.d, ED7.auto), P = e9P(), look = stLook(c);
    look.snd = c.snd || null; look.pg = {bg: P.bg || null, bg_m: P.bg_m || null, bg_dim: P.bg_dim ?? 45};
    return look;
  }
  function e9ApplyLook(look){
    if (!ED7 || !look) return;
    const d = ED7.d;
    ST_LOOK.forEach(k => { if (look[k] != null) d[k] = e9J(look[k]); else delete d[k]; });
    if ("snd" in look) d.snd = e9J(look.snd);
    e9Fill(d); ED7.auto = null; stSel = null;
    const g = look.pg;
    if (g && typeof g === "object"){ const path = v => typeof v === "string" && v && !/^(data|https?):/i.test(v) ? v : null;
      Object.assign(ED7.prof, {bg: path(g.bg), bg_m: path(g.bg_m), bg_dim: csNum(g.bg_dim, 0, 90, 45)}); }
    if (e9Needs(ED7.shelf, ED7.open)) e9NeedGrid();
    e9Redo();
  }
  async function e9SaveList(list){ if (!(await saveProf({cosm: {...((MEP && MEP.cosm) || {}), saved: list}}))) return false; e9Panel(); return true; }
  function e9NameSheet(title, name, share, ok){
    const s = openSheet(`<h3>${title}</h3><label class="f">Название<input class="in" id="e9Nm" maxlength="40" placeholder="Например: Ночная смена" value="${esc(name)}"></label>
      ${share === null ? "" : `<label class="cs-sw"><input type="checkbox" id="e9Sh" ${share ? "checked" : ""}><span><b>Поделиться с друзьями</b><small>без галочки тема видна только в твоих «Моих темах»</small></span></label>`}
      <div class="acts" style="margin-top:14px"><button type="button" class="ib blue" id="e9Ok">Сохранить</button><button type="button" class="ib" id="e9No">Отмена</button></div>`);
    const q = x => s.el.querySelector(x), done = async () => { const v = q("#e9Nm").value.trim().slice(0, 40); if (!v){ toast("Напиши название"); return; } q("#e9Ok").disabled = true;
      if (await ok(v, share === null ? null : q("#e9Sh").checked)) s.close(); else q("#e9Ok").disabled = false; };
    q("#e9Ok").onclick = done; q("#e9No").onclick = () => s.close(); q("#e9Nm").onkeydown = e => { if (e.key === "Enter") done(); };
    setTimeout(() => q("#e9Nm").focus(), 80);
  }
  // новая тема или поверх одной из своих; если тему только что примеряли — по умолчанию предлагаем заменить её
  function e9SaveTheme(){
    const list = e9Saved(), full = list.length >= E9_THEMES_MAX;
    let to = (list.find(t => t.id === ED7.theme) || (full ? list[0] : null) || {}).id || "";
    const s = openSheet(`<h3>Сохранить как тему</h3>
      ${list.length ? `<div class="av-lb">Куда</div><div class="e9-to" id="e9To">${full ? "" : `<button type="button" data-to="">+ Новая тема</button>`}${list.map(t => `<button type="button" data-to="${esc(t.id)}">Заменить «${esc(t.name || "Без названия")}»</button>`).join("")}</div>${full ? `<p class="sub">Тем уже ${E9_THEMES_MAX} — новую можно сохранить только поверх одной из них.</p>` : ""}` : ""}
      <label class="f">Название<input class="in" id="e9Nm" maxlength="40" placeholder="Например: Ночная смена"></label>
      <label class="cs-sw"><input type="checkbox" id="e9Sh"><span><b>Поделиться с друзьями</b><small>без галочки тема видна только в твоих «Моих темах»</small></span></label>
      <div class="acts" style="margin-top:14px"><button type="button" class="ib blue" id="e9Ok">Сохранить</button><button type="button" class="ib" id="e9No">Отмена</button></div>`);
    const q = x => s.el.querySelector(x);
    const pick = id => { to = id; const t = list.find(x => x.id === id);
      q("#e9Nm").value = t ? t.name || "" : ""; q("#e9Sh").checked = !!t && t.share !== false; q("#e9Ok").textContent = t ? "Заменить тему" : "Сохранить";
      s.el.querySelectorAll("[data-to]").forEach(b => b.setAttribute("aria-pressed", b.dataset.to === id)); };
    const done = async () => {
      const name = q("#e9Nm").value.trim().slice(0, 40); if (!name){ toast("Напиши название"); return; }
      const share = q("#e9Sh").checked; q("#e9Ok").disabled = true;
      try {
        if (!ED7) return;
        await e9Upload();
        const old = e9Saved().find(x => x.id === to);
        const t = {...(old || {}), id: old ? old.id : "t" + Date.now().toString(36), name, look: e9Look(), at: today(), share};
        if (await e9SaveList(old ? e9Saved().map(x => x.id === old.id ? t : x) : [t, ...e9Saved()])){
          ED7.theme = t.id; s.close();
          toast(`Тема «${name}» ${old ? "обновлена" : "сохранена"}. Профиль пока прежний — «Применить», чтобы поставить`); e9Shelf("th"); return;
        }
      } catch(err){ e9Fail(err, "оформление: тема"); }
      q("#e9Ok").disabled = false;
    };
    if (list.length) q("#e9To").onclick = e => { const b = e.target.closest("[data-to]"); if (b) pick(b.dataset.to); };
    q("#e9Ok").onclick = done; q("#e9No").onclick = () => s.close(); q("#e9Nm").onkeydown = e => { if (e.key === "Enter") done(); };
    pick(to);
    if (!to) setTimeout(() => q("#e9Nm").focus(), 80);
  }

  // ---- картинки: аватарка, шапка, фон страницы, видео, стикеры, звук
  const e9Pick = (accept, cb) => { const i = document.createElement("input"); i.type = "file"; i.accept = accept; i.onchange = () => i.files[0] && cb(i.files[0]); i.click(); };
  const e9Ava = file => avaSheet(false, {prof: ED7.prof, file, done: st => { if (!ED7) return; Object.assign(ED7.prof, st); e9Redo(); }});
  const e9PageBg = file => pfBgSheet({prof: ED7.prof, file, done: patch => { if (!ED7) return; Object.assign(ED7.prof, patch);
    const x = ED7.d.bgx; if (x){ delete x.media; delete x.grad; } e9Redo(); }});
  async function e9Shrink(f, maxW, maxMB, where){
    try { const bm = await createImageBitmap(f), k = Math.min(1, maxW / bm.width);
      if (k >= 1 && f.size <= maxMB * 1024 * 1024) return f;
      const c = document.createElement("canvas"); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k); c.getContext("2d").drawImage(bm, 0, 0, c.width, c.height);
      return await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("canvas")), "image/jpeg", .88));
    } catch(err){ logErr(where, err); return f; }
  }
  async function e9Hdr(f){
    if (!ED7 || !f || !f.type.startsWith("image/")) return;
    if (f.type === "image/gif" && f.size > 12 * 1024 * 1024){ toast("Гифка тяжелее 12 МБ — профиль будет тормозить. Сожми её"); return; }
    if (f.type !== "image/gif") f = await e9Shrink(f, 2400, 2.5, "шапка: сжатие картинки");
    if (!ED7) return;
    ED7.d.hdr = {h: "m", dim: 35, blur: 0, ...(ED7.d.hdr || {}), img: URL.createObjectURL(f), s: 1, x: 50, y: 50, v: undefined, pst: undefined};
    e9Redo();
  }
  function e9Media(f){
    if (!ED7 || !f || !/^(video|image)\//.test(f.type)) return;
    if (f.size > 3.4 * 1024 * 1024){ toast("Файл тяжелее 3,4 МБ — сожми, иначе у друзей без VPN не откроется"); return; }
    const x = ED7.d.bgx = ED7.d.bgx || {}; x.media = {id: URL.createObjectURL(f), v: /^video\//.test(f.type) || undefined}; delete x.grad; e9Redo();
  }
  function e9Layer(f){
    if (!ED7 || !f || !f.type.startsWith("image/")) return;
    if (f.size > 3.4 * 1024 * 1024){ toast("Картинка тяжелее 3,4 МБ — сожми её"); return; }
    const x = ED7.d.bgx = ED7.d.bgx || {}; x.ly = Array.isArray(x.ly) ? x.ly : []; if (x.ly.length >= 3) return;
    x.ly.push({img: URL.createObjectURL(f), d: (x.ly.length + 1) * .25, x: 50, y: x.ly.length * 30, w: 60}); e9Redo();
  }
  function e9AddStk(o){
    if (!ED7) return; const d = ED7.d; if (d.stk.length >= 40){ toast("Хватит 40 стикеров"); return; }
    const id = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    d.stk.push({id, b: "head", x: 40 + Math.random() * 30, y: 30 + Math.random() * 40, s: 1, r: Math.round(Math.random() * 30 - 15), z: d.stk.length, ...o}); stSel = id; scrollTo(0, 0); e9Redo();
  }
  function e9StkFile(f){ if (!f || !f.type.startsWith("image/")) return; if (f.size > 1.5 * 1024 * 1024){ toast("Стикер тяжелее 1,5 МБ — сожми его"); return; } e9AddStk({img: URL.createObjectURL(f)}); }
  function e9Sound(f){
    if (!ED7 || !f) return; if (f.size > 3.4 * 1024 * 1024){ toast("Файл тяжелее 3,4 МБ — обрежь трек или сожми его"); return; }
    const cur = ED7.d.snd || {}; ED7.d.snd = {id: URL.createObjectURL(f), t: cur.t || f.name.replace(/\.[^.]+$/, "").slice(0, 60), v: cur.v || 60}; e9Redo(); toast("Звук добавлен — кнопка внизу экрана");
  }
  // то, что пришло из Steam, пока редактор открыт, — тоже только примерка
  async function e9FromSteam(r){
    const v = r.media === "video" || undefined, lib = bgLib(); let libNew = false;
    const keep = (k, o, key) => { lib[k] = [o, ...lib[k].filter(x => x[key] !== o[key])].slice(0, 60); libNew = true; };
    if (r.target === "avatar"){ const patch = await avaFromAnim(r.path, e9P(), async b => ({id: URL.createObjectURL(b)})); if (!ED7) return false; Object.assign(ED7.prof, patch); }
    else if (r.target === "frame"){ if (!r.cosmetic_id) throw new Error("рамка не создалась"); await loadCosm(true); if (ED7) ED7.d.frame = r.cosmetic_id; }
    else if (r.target === "header"){ const h = ED7.d.hdr || {}; ED7.d.hdr = {img: r.path, v, pst: r.poster_path || undefined, h: h.h || "l", dim: 25, s: 1, x: 50, y: 50, blur: 0}; keep("bg", {id: r.path, v, pst: r.poster_path || undefined, t: r.title}, "id"); }
    else if (r.target === "bg"){ const x = ED7.d.bgx = ED7.d.bgx || {}; x.media = {id: r.path, v, pst: r.poster_path || undefined}; delete x.grad; keep("bg", {id: r.path, v, pst: r.poster_path || undefined, t: r.title}, "id"); }
    else if (r.target === "sticker"){ keep("stk", {img: r.path, t: r.title}, "img"); e9AddStk({img: r.path}); }
    // «Мои фоны» и «Мои стикеры» — это склад, а не вид профиля, поэтому он пополняется сразу
    if (libNew) await saveProf({cosm: {...((MEP && MEP.cosm) || {}), lib}});
    if (ED7) e9Redo();
    return true;
  }

  // ---- кирпичики панели
  const e9Chips = (path, list, cur) => `<div class="e9-chips">${list.map(([v, l]) => `<button type="button" data-e9v="${path}" data-val="${esc(v)}" aria-pressed="${String(cur ?? "") === String(v)}">${l}</button>`).join("")}</div>`;
  const e9Range = (path, label, min, max, step, value, unit = "") => `<label class="e9-r"><span>${label}<em>${value}${unit}</em></span><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-e9r="${path}" data-u="${unit}"></label>`;
  const e9Color = (path, value, label) => `<label class="e9-col"><input type="color" value="${value}" data-e9c="${path}"><span>${label}</span></label>`;
  const e9Check = (path, label, hint, on) => `<label class="cs-sw"><input type="checkbox" data-e9t="${path}" ${on ? "checked" : ""}><span><b>${label}</b>${hint ? `<small>${hint}</small>` : ""}</span></label>`;
  const e9Btn = (act, label, cls = "") => `<button type="button" class="e9-b${cls ? " " + cls : ""}" data-e9do="${act}">${label}</button>`;
  const e9Row = html => `<div class="e9-row">${html}</div>`;
  const e9Lbl = t => `<div class="e9-lbl">${t}</div>`;
  const e9Hint = t => `<p class="e9-hint">${t}</p>`;
  const e9More = (key, html, label = "Ещё") => `<details class="e9-more" data-e9more="${key}" ${ED7.more[key] ? "open" : ""}><summary>${label}</summary><div>${html}</div></details>`;
  const e9Sw = (path, cur) => `<div class="e9-sws">${E9_AC.map(c => `<button type="button" style="background:${c}" data-e9v="${path}" data-val="${c}" aria-pressed="${cur === c}" aria-label="${c}"></button>`).join("")}<input type="color" value="${csCol(cur) || "#5e5ce6"}" data-e9c="${path}" aria-label="Свой цвет"></div>`;
  const e9Fonts = (path, cur) => `<select class="e9-sel" data-e9s="${path}">${CS_FONTS.map(([f, n]) => `<option value="${esc(f)}"${f === (cur || "") ? " selected" : ""}${f ? ` style="font-family:${esc(csFam(f))}"` : ""}>${esc(n)}</option>`).join("")}</select>`;
  const e9Name = k => (CS_FLOORS.find(f => f[0] === k) || [0, LY_NAME[k] || k])[1];

  // ---- кадр прямо по картинке: тянем мышкой или пальцем, колесо — масштаб
  const e9CropObj = k => !ED7 ? null : k === "hdr" ? ED7.d.hdr : k === "bb" ? ED7.d.bb[ED7.bb] : ED7.d.bgx && ED7.d.bgx.media;
  const e9CropPath = k => k === "hdr" ? "hdr" : k === "bb" ? "bb." + ED7.bb : "bgx.media";
  const e9CropCss = o => { const x = csNum(o.x, 0, 100, 50), y = csNum(o.y, 0, 100, 50); return {backgroundPosition: `${x}% ${y}%`, objectPosition: `${x}% ${y}%`, transform: `scale(${csNum(o.s, 1, 3, 1)})`, transformOrigin: `${x}% ${y}%`}; };
  // у фона окошка кадр показывает ещё размытие и яркость; r — во сколько раз кадр меньше настоящего окошка
  function e9CropStyle(k, o, r){
    const c = e9CropCss(o);
    if (k !== "bb") return c;
    const v = stBbVal(o), blur = v.blur * r;
    return {...c, inset: `${-2 * blur}px`, width: "auto", height: "auto", filter: `blur(${blur.toFixed(1)}px) brightness(${v.br / 100})`};
  }
  const e9CssText = c => Object.entries(c).map(([k, v]) => `${k.replace(/[A-Z]/g, m => "-" + m.toLowerCase())}:${v}`).join(";");
  function e9Crop(k, url, video, size){
    const r = size ? size.r : 1, st = e9CssText(e9CropStyle(k, e9CropObj(k) || {}, r));
    return `<div class="e9-crop" data-e9crop="${k}" data-e9drop="${k === "hdr" ? "hdr" : k === "bb" ? "bb" : "media"}"${size ? ` data-r="${r}" style="${size.css}"` : ""}>${video ? `<video src="${esc(video)}" muted autoplay loop playsinline style="${st}"></video>` : `<i style="${url ? `background-image:url('${esc(url)}');` : ""}${st}"></i>`}<span>Тяни — сдвиг, колесо — масштаб</span></div>`;
  }
  function e9CropPaint(){
    document.querySelectorAll("#ed7 [data-e9crop]").forEach(f => { const k = f.dataset.e9crop, o = e9CropObj(k), i = f.querySelector("i,video"); if (o && i) Object.assign(i.style, e9CropStyle(k, o, +f.dataset.r || 1)); });
  }

  // ---- фон одного окошка: настраивается прямо в панели, как шапка и фон страницы
  const e9BlockEl = k => document.querySelector(`#aMain .pf .ly-b[data-lyk="${CSS.escape(k || "")}"]`);
  // кадр в панели повторяет пропорции настоящего окошка, чтобы было видно ровно то, что получится
  function e9BbSize(k){
    const el = e9BlockEl(k), b = el && el.getBoundingClientRect(), w = b && b.width ? b.width : 600, h = b && b.height ? b.height : 300;
    const side = document.getElementById("ed7"), pw = Math.max(200, (side ? side.clientWidth : 380) - 50), cw = Math.min(pw, 220 * w / h), ch = cw * h / w;
    return {r: +(cw / w).toFixed(3), css: `width:${Math.round(cw)}px;height:${Math.round(ch)}px;flex:none;align-self:center`};
  }
  function e9BbUI(blocks){
    const d = ED7.d, k = blocks.some(x => x.k === ED7.bb) ? ED7.bb : "", has = n => !!(d.bb[n] && (d.bb[n].img || d.bb[n].grad));
    const chips = `<div class="e9-chips">${blocks.map(x => `<button type="button" data-e9bb="${x.k}" aria-pressed="${k === x.k}">${has(x.k) ? "● " : ""}${esc(e9Name(x.k))}</button>`).join("")}</div>`;
    if (!k) return e9Hint("Своя картинка за одним окошком. Выбери его здесь или нажми на него в профиле.") + chips;
    const b = d.bb[k] || {}, v = stBbVal(b), p = `bb.${k}.`;
    let h = chips + (e9BlockEl(k) ? "" : e9Hint("Это окошко сейчас пустое, поэтому в профиле его не видно."));
    h += b.img ? `${e9Crop("bb", stMed(b.img), "", e9BbSize(k))}${e9Row(e9Btn("bbpick", "Другая картинка", "main") + e9Btn("del:bb." + k + ".img", "Без картинки"))}
        ${e9Range(p + "s", "Масштаб", 1, 3, .02, v.s)}${e9Range(p + "blur", "Размытие", 0, 20, 1, v.blur, "px")}`
      : `<div class="e9-drop" data-e9drop="bb" data-e9do="bbpick">Перетащи картинку,<br>Ctrl+V или нажми</div>${e9Check(p + "grad", "Градиент", "двухцветная заливка вместо картинки", b.grad)}
        ${b.grad ? `${e9Row(e9Color(p + "c1", stCol(b.c1) || "#2a0845", "первый") + e9Color(p + "c2", stCol(b.c2) || "#6441a5", "второй"))}${e9Range(p + "ang", "Угол", 0, 360, 5, v.ang, "°")}` : ""}`;
    if (has(k)) h += `${e9Range(p + "br", "Яркость", 20, 150, 5, v.br, "%")}${e9Range(p + "glass", "Тёмная подложка под текстом", 0, 90, 5, v.glass, "%")}${e9Row(e9Btn("bbclr", "Убрать фон окошка", "red"))}`;
    return h;
  }
  async function e9BbFile(f){
    const k = ED7 && ED7.bb; if (!k || !f || !f.type.startsWith("image/")) return;
    if (f.type === "image/gif" && f.size > 2.5 * 1024 * 1024){ toast("Гифка тяжелее 2,5 МБ — у друзей без VPN не откроется. Сожми её"); return; }
    if (f.type !== "image/gif") f = await e9Shrink(f, 1920, 1.5, "фон окошка: сжатие картинки");
    if (!ED7) return;
    const b = ED7.d.bb[k] || {};
    ED7.d.bb[k] = {br: 100 - csNum(b.dim, 0, 90, 20), glass: 30, blur: 0, ...b, img: URL.createObjectURL(f), x: 50, y: 50, s: 1};
    delete ED7.d.bb[k].fk; delete ED7.d.bb[k].dim;
    e9Redo();
  }
  // панель и профиль — к выбранному окошку
  function e9BbShow(scrollPage){
    const body = document.querySelector("#ed7 .e9-body"), box = body && body.querySelector('[data-e9more="bb"]');
    if (box) body.scrollTop += box.getBoundingClientRect().top - body.getBoundingClientRect().top - 6;
    const el = scrollPage && e9BlockEl(ED7.bb); if (el) scrollTo({top: Math.max(0, el.getBoundingClientRect().top + scrollY - 70), behavior: "smooth"});
  }
  function e9BbOpen(k){ if (!ED7) return; ED7.bb = k; ED7.more.bb = true; e9Shelf("look", "box"); e9BbShow(true); }

  // ---- полка 1: аватар, рамка, ник
  function e9ShelfMe(){
    const d = ED7.d, P = e9P(), y = d.sty, nk = d.nk, tn = d.txt.nick || {};
    const fr = csFrames().find(f => f.id === d.frame);
    const mode = Array.isArray(y.ng) ? "grad" : csCol(nk.c) || csCol(tn.c) ? "own" : "std";
    return [
      ["ava", "Аватар", P.avatar ? "фото" : P.ava_animal ? "зверь" : "буква", () => `<div class="e9-ava" data-e9drop="ava" data-e9do="ava">${avaHTML(P, "big")}<span>Перетащи фото или GIF сюда,<br>Ctrl+V или нажми</span></div>
        ${e9Row(e9Btn("ava", "Фото, форма и кадр", "main") + e9Btn("steam", "Из Steam"))}${e9Hint("Аватарка в темы не входит: сменишь тему — она останется.")}`],
      ["frame", "Рамка", fr ? fr.title : "без рамки", () => `<div class="e9-grid">
        <button type="button" class="e9-card" data-e9v="frame" data-val="" aria-pressed="${!d.frame}"><span class="cs-pv fr">${avaHTML(P, "big")}</span><b>Без рамки</b></button>
        ${csFrames().map(f => `<button type="button" class="e9-card" data-e9v="frame" data-val="${esc(f.id)}" aria-pressed="${d.frame === f.id}"><span class="cs-pv fr">${avaHTML(P, "big")}<img alt="" src="${publicUrl(f.img)}"${csFrPrev(f)}></span><b>${esc(f.title)}</b></button>`).join("")}</div>
        ${csFrames().length ? "" : e9Hint(COSM ? "Рамок пока нет." : "Загружаю рамки…")}
        ${e9Row(e9Btn("steam", "Из Steam") + (IS_ADMIN && !COSM_OFF ? e9Btn("fradd", "Загрузить свою") + (fr ? e9Btn("fradj", "Подогнать") : "") : ""))}`],
      ["glow", "Свечение вокруг аватарки", y.glow ? "включено" : y.ring ? "кольцо" : "нет", () => `${e9Lbl("Цвет свечения")}${e9Sw("sty.glow", y.glow)}${y.glow ? e9Row(e9Btn("del:sty.glow", "Без свечения")) : ""}
        ${e9Check("sty.ring", "Переливающееся кольцо", "медленно крутится вокруг аватарки", y.ring)}`],
      ["nk", "Ник", (CS_FONTS.find(f => f[0] && f[0] === tn.f) || [0, "обычный шрифт"])[1], () => { csFontLoad(CS_FONTS.map(f => f[0])); return `${e9Lbl("Шрифт")}${e9Fonts("txt.nick.f", tn.f)}
        ${e9Range("txt.nick.s", "Размер", 60, 160, 10, csNum(tn.s, 60, 160, 100), "%")}
        ${e9Lbl("Цвет")}${e9Chips("nkmode", [["std", "Как в стиле"], ["own", "Свой"], ["grad", "Градиент"]], mode)}
        ${mode === "own" ? e9Row(e9Color("nk.c", csCol(nk.c) || csCol(tn.c), "цвет ника")) : mode === "grad" ? e9Row(e9Color("sty.ng.0", csCol(y.ng[0]) || E9_NG[0], "слева") + e9Color("sty.ng.1", csCol(y.ng[1]) || E9_NG[1], "справа")) : ""}
        ${e9Lbl("Эффект")}${e9Chips("nk.a", ST_NKA.map(([k, l]) => [k, k ? l : "Нет"]), nk.a)}
        ${e9More("nk", `${e9Check("nk.o", "Только контур", "буквы пустые внутри", nk.o)}
          ${e9Lbl("Обводка")}${e9Row(e9Color("nk.s", csCol(nk.s) || "#000000", "цвет"))}${e9Range("nk.sw", "Толщина", 0, 6, .5, nk.sw || 0)}
          ${e9Lbl("Тень или неон")}${e9Row(e9Color("nk.sh", csCol(nk.sh) || "#ff375f", "цвет"))}${e9Range("nk.shb", "Размытие", 0, 40, 1, nk.shb || 0)}`)}`; }],
    ];
  }

  // ---- полка 2: стиль, шапка, фон, окошки, цвета, стикеры, эффекты
  const e9BgKind = () => { const x = ED7.d.bgx; return x && x.media ? "video" : x && x.grad ? "grad" : e9P().bg ? "img" : "none"; };
  const e9HdrH = () => (ED7.d.hdr && ED7.d.hdr.h) || (ED7.d.grid && ED7.d.grid.hd.s) || "m";
  function e9ShelfLook(){
    const d = ED7.d, P = e9P(), y = d.sty;
    const themes = csThemesAll().filter(t => t.db || E9_STYLES.includes(t.id) || t.id === d.theme).sort((a, b) => (a.db ? 99 : E9_STYLES.indexOf(a.id)) - (b.db ? 99 : E9_STYLES.indexOf(b.id)));
    const cur = themes.find(t => t.id === d.theme), H = d.hdr && d.hdr.img ? csHdr({cosm: {hdr: d.hdr}}) : null, kind = e9BgKind(), x = d.bgx || {};
    const blocks = d.grid ? d.grid.b : [];
    return [
      ["style", "Готовый стиль", cur ? cur.t : "Обычная", () => `<div class="e9-grid">${themes.map(t => `<button type="button" class="e9-card" data-e9v="theme" data-val="${esc(t.id)}" aria-pressed="${d.theme === t.id}"><span class="cs-pv v6t-pv-${t.db ? "db" : t.id}" style="${t.db && t.db.img ? `background-image:url('${publicUrl(t.db.img)}')` : ""}${t.db && t.db.data && t.db.data.ac ? `;--tac:${esc(t.db.data.ac)}` : ""}"><i></i><i></i><i></i></span><b>${esc(t.t)}</b></button>`).join("")}</div>
        ${d.pal ? `${e9Hint("Поверх стиля лежат твои цвета — из-за них он может выглядеть иначе.")}${e9Row(e9Btn("del:pal", "Убрать свои цвета"))}` : ""}
        ${IS_ADMIN && !COSM_OFF ? e9Row(e9Btn("thadd", "Загрузить свой стиль")) : ""}`],
      ["hdr", "Шапка", H ? (H.v ? "видео" : "картинка") : "без картинки", () => `${H ? e9Crop("hdr", H.v ? H.pst : H.url)
          : `<div class="e9-drop" data-e9drop="hdr" data-e9do="hdrpick">Перетащи картинку или GIF,<br>Ctrl+V или нажми</div>`}
        ${e9Row(e9Btn("hdrpick", H ? "Другая картинка" : "Выбрать файл", "main") + e9Btn("steam", "Из Steam") + (H ? e9Btn("del:hdr", "Убрать", "red") : ""))}
        ${e9Lbl("Высота")}${e9Chips("hdrh", CS_HH.map(([k]) => [k, {s: "Низкая", m: "Обычная", l: "Высокая", xl: "Огромная"}[k]]), e9HdrH())}
        ${H ? `${e9Range("hdr.s", "Масштаб", 1, 3, .02, H.s)}${e9Range("hdr.dim", "Затемнение", 0, 90, 5, H.dim, "%")}
          ${e9More("hdr", e9Range("hdr.blur", "Размытие", 0, 16, 1, H.blur, "px"))}` : ""}
        ${e9More("hdrlib", bgLibHTML("bg"), "Мои фоны из Steam")}`],
      ["bg", "Фон", {img: "картинка", video: "видео или GIF", grad: "градиент", none: "обычный"}[kind], () => {
        let h = e9Chips("bgkind", [["none", "Обычный"], ["img", "Картинка"], ["video", "Видео, GIF"], ["grad", "Градиент"]], kind);
        if (kind === "img") h += `<div class="e9-thumb" data-e9drop="pg" data-e9do="pgbg" style="background-image:url('${esc(publicUrl(P.bg))}')"></div>
          ${e9Row(e9Btn("pgbg", "Кадр для компа и телефона", "main") + e9Btn("pgpick", "Другая картинка"))}${e9Range("pg.bg_dim", "Затемнение", 0, 85, 5, P.bg_dim ?? 45, "%")}`;
        else if (kind === "video"){ const m = x.media, still = m.v ? m.pst : m.id;
          h += `${e9Crop("media", still ? stMed(still) : "", m.v && !still ? stMed(m.id) : "")}
          ${e9Row(e9Btn("mediapick", "Другой файл", "main") + e9Btn("steam", "Из Steam"))}${e9Range("bgx.media.s", "Масштаб", 1, 3, .02, csNum(m.s, 1, 3, 1))}${m.v ? "" : e9Range("bgx.media.blur", "Размытие", 0, 20, 1, m.blur || 0, "px")}${e9Range("bgx.dim", "Затемнение", 0, 90, 5, x.dim ?? 0, "%")}`; }
        else if (kind === "grad") h += `${e9Row(e9Color("bgx.c1", lyCol(x.c1) || "#1a1a2e", "первый") + e9Color("bgx.c2", lyCol(x.c2) || "#6a1b9a", "второй") + e9Color("bgx.c3", lyCol(x.c3) || "#000000", "третий") + (x.c3 ? e9Btn("del:bgx.c3", "без третьего") : ""))}
          ${e9Chips("bgx.gt", [["linear", "Линейный"], ["radial", "Круглый"], ["conic", "Веер"]], x.gt || "linear")}${e9Range("bgx.ang", "Угол", 0, 360, 5, x.ang ?? 135, "°")}${e9Range("bgx.dim", "Затемнение", 0, 90, 5, x.dim ?? 0, "%")}`;
        else h += `<div class="e9-drop" data-e9drop="pg" data-e9do="pgpick">Перетащи картинку на фон,<br>Ctrl+V или нажми</div>`;
        const ly = Array.isArray(x.ly) ? x.ly : [];
        return h + e9More("bglib", bgLibHTML("bg") + e9Row(e9Btn("mediapick", "Своё видео или GIF")), "Мои фоны из Steam")
          + e9More("bg", `${e9Lbl("Узор поверх фона")}${e9Chips("bgx.pat", LY_PAT.map(([k, l]) => [k, k ? l : "Нет"]), x.pat)}
            ${x.pat ? `${e9Row(e9Color("bgx.pc", lyCol(x.pc) || "#ffffff", "цвет узора"))}${e9Range("bgx.pop", "Заметность", 5, 100, 5, x.pop ?? 35, "%")}${e9Range("bgx.ps", "Размер", 8, 120, 2, x.ps ?? 28, "px")}` : ""}
            ${e9Lbl("Слои при прокрутке")}${e9Hint("До трёх картинок, лучше PNG без фона: едут с разной скоростью.")}
            ${ly.map((l, i) => `<div class="e9-box"><b>Слой ${i + 1}</b>${e9Range(`bgx.ly.${i}.d`, "Скорость", -1, 1, .05, l.d ?? (i + 1) * .25)}${e9Range(`bgx.ly.${i}.x`, "По горизонтали", -40, 140, 1, l.x ?? 50, "%")}${e9Range(`bgx.ly.${i}.y`, "По вертикали", -40, 140, 1, l.y ?? 0, "%")}${e9Range(`bgx.ly.${i}.w`, "Ширина", 10, 160, 1, l.w ?? 60, "%")}${e9Row(e9Btn("lydel:" + i, "Убрать слой", "red"))}</div>`).join("")}
            ${ly.length < 3 ? e9Row(e9Btn("lyadd", "Добавить слой")) : ""}`); }],
      ["box", "Окошки", y.glass ? "стекло" : y.rad != null ? "свои углы" : "как в стиле", () => `${e9Range("sty.rad", "Скругление углов", 0, 30, 1, y.rad == null || y.rad === "" ? 14 : y.rad, "px")}
        ${y.rad != null && y.rad !== "" ? e9Row(e9Btn("del:sty.rad", "Углы как в стиле")) : ""}
        ${e9Check("sty.glass", "Матовое стекло", "окошки полупрозрачные, фон просвечивает", y.glass)}
        ${e9Check("sty.bd", "Обводка цветом акцента", "тонкая рамка вокруг каждого окошка", y.bd)}
        ${e9Check("sty.dense", "Плотнее", "меньше отступов — больше влезает на экран", y.dense)}
        ${e9More("bb", e9BbUI(blocks), "Фон отдельного окошка")}`],
      ["col", "Цвета", d.pal ? "свои цвета" : y.ac ? "свой акцент" : "как в стиле", () => { const pal = d.pal;
        const src = [["Аватарки", P.avatar_full || P.avatar], ["Шапки", d.hdr && !d.hdr.v ? d.hdr.img : null], ["Фона", P.bg]].filter(a => a[1]);
        return `${e9Lbl("Главный цвет")}${e9Sw("accent", (pal && pal.ac) || y.ac)}${y.ac || pal ? e9Row(e9Btn("colreset", "Как в стиле")) : ""}
          ${src.length ? `${e9Lbl("Подобрать все цвета с…")}${e9Row(src.map((a, i) => e9Btn("palfrom:" + i, a[0])).join(""))}` : ""}
          ${pal ? e9More("pal", `<div class="e9-row">${[["bg", "фон"], ["card", "окошки"], ["text", "текст"], ["ac", "акцент"], ["ac2", "второй"]].map(([k, l]) => e9Color("pal." + k, csCol(pal[k]) || "#000000", l)).join("")}</div>`, "Все пять цветов")
            : e9More("pal", e9Row(e9Btn("palnew", "Настроить фон, окошки и текст")), "Все пять цветов")}`; }],
      ["font", "Шрифты разделов", Object.keys(d.txt).filter(k => k !== "nick" && d.txt[k] && (d.txt[k].f || d.txt[k].c || (d.txt[k].s && d.txt[k].s !== 100))).length ? "свои" : "как в стиле", () => { csFontLoad(CS_FONTS.map(f => f[0]));
        return `${e9Hint("«Все заголовки разделов» меняет всё разом, отдельный раздел его перебивает.")}${CS_SECS.filter(([k]) => k !== "nick").map(([k, l]) => { const v = d.txt[k] || {}, on = v.f || v.c || (v.s && v.s !== 100);
          return e9More("f_" + k, `${e9Fonts(`txt.${k}.f`, v.f)}${e9Range(`txt.${k}.s`, "Размер", 60, 220, 10, csNum(v.s, 60, 220, 100), "%")}${e9Row(e9Color(`txt.${k}.c`, csCol(v.c) || "#ffffff", "цвет") + (on ? e9Btn("del:txt." + k, "Сбросить") : ""))}`, esc(l) + (on ? " · изменён" : "")); }).join("")}`; }],
      ["stk", "Стикеры", d.stk.length ? `${d.stk.length} шт.` : "нет", () => `${e9Hint("Нажми на стикер — он встанет в шапку. Потом тащи по странице куда хочешь; колесо мыши — размер, Shift + колесо — поворот.")}
        <div class="st-emo">${STK_EMO.map(e => `<button type="button" data-e9emo="${e}">${e}</button>`).join("")}</div>
        <div class="e9-drop sm" data-e9drop="stk" data-e9do="stkpick">Своя картинка: перетащи, Ctrl+V или нажми</div>
        ${bgLibHTML("stk")}${d.stk.length ? e9Row(e9Btn("stkclr", "Убрать все стикеры", "red")) : ""}`],
      ["fx", "Эффект на странице", (CS_FX.find(f => f.id === d.fx) || CS_FX[0]).t, () => `${e9Chips("fx", CS_FX.map(f => [f.id, f.id ? f.t : "Нет"]), d.fx)}
        ${e9More("fx", `<label class="cs-sw"><input type="checkbox" data-e9fxoff="1" ${lsGet("nexus_fx_off") === "1" ? "checked" : ""}><span><b>Не показывать мне эффекты у других</b><small>настройка только для твоего экрана</small></span></label>`)}`],
      ["snd", "Звук профиля", d.snd ? "есть" : "нет", () => `${e9Hint("MP3 или M4A до 3,4 МБ. Сам не играет — гость жмёт кнопку, если хочет послушать.")}
        ${e9Row(e9Btn("sndpick", d.snd ? "Другой файл" : "Выбрать файл", "main") + (d.snd ? e9Btn("del:snd", "Убрать", "red") : ""))}
        ${d.snd ? `<input class="in" maxlength="60" placeholder="Подпись" data-e9i="snd.t" value="${esc(d.snd.t || "")}">${e9Range("snd.v", "Громкость", 5, 100, 5, d.snd.v || 60, "%")}` : ""}`],
    ];
  }

  // ---- полка 3: раскладка
  function e9ShelfLay(){
    const g = ED7.d.grid || e9GridFrom(ED7.d), have = new Set(g.b.map(b => b.k)), free = Object.keys(LY_NAME).filter(k => !have.has(k));
    const lay = LY_LAYS.find(l => l[0] === g.lay);
    return [
      ["preset", "Готовая раскладка", lay ? lay[1] : "своя", () => `<div class="e9-grid">${LY_LAYS.map(([k, l, dsc]) => `<button type="button" class="lyb-lay" data-e9lay="${k}" aria-pressed="${g.lay === k}">${lySk(k)}<b>${esc(l)}</b><small>${esc(dsc)}</small></button>`).join("")}</div>`],
      ["head", "Что где в шапке", g.hd.mini ? "полоска" : {left: "аватарка слева", center: "по центру", right: "аватарка справа", over: "над ником"}[g.hd.a], () => `${e9Lbl("Аватарка")}${e9Chips("grid.hd.a", [["left", "Слева"], ["center", "По центру"], ["right", "Справа"], ["over", "Над ником"]], g.hd.a)}
        ${e9Lbl("Ник")}${e9Chips("grid.hd.n", [["h", "Горизонтально"], ["v", "Вдоль края"]], g.hd.n)}
        ${e9Check("grid.hd.mini", "Компактная полоска", "вместо большой шапки — тонкая строка", g.hd.mini)}`],
      ["blocks", "Блоки", `${g.b.length} на странице`, () => `${e9Hint("Блоки можно таскать и прямо на странице за ручку над блоком.")}
        ${["m", "s"].map(z => { const list = g.b.filter(b => b.z === z); if (!list.length) return ""; return e9Lbl(z === "m" ? "Основная часть" : "Колонка сбоку") + list.map((b, i) => `<div class="e9-bl"><b>${esc(e9Name(b.k))}</b>
            <button type="button" data-e9do="bup:${b.k}" ${i ? "" : "disabled"} title="Выше" aria-label="Выше">↑</button><button type="button" data-e9do="bdn:${b.k}" ${i < list.length - 1 ? "" : "disabled"} title="Ниже" aria-label="Ниже">↓</button>
            ${z === "m" ? `<button type="button" data-e9do="bw:${b.k}" title="Ширина">${["¼", "½", "¾", "1"][b.w - 1]}</button>` : ""}<button type="button" data-e9do="bz:${b.k}" title="${z === "m" ? "Убрать в колонку сбоку" : "Вернуть в основную часть"}">${z === "m" ? "→" : "←"}</button><button type="button" data-e9do="bx:${b.k}" title="Спрятать" aria-label="Спрятать">✕</button></div>`).join(""); }).join("")}
        ${free.length ? `${e9Lbl("Спрятаны — нажми, чтобы вернуть")}<div class="e9-chips">${free.map(k => `<button type="button" data-e9do="badd:${k}">+ ${esc(e9Name(k))}</button>`).join("")}</div>` : ""}
        ${have.has("track") || have.has("cnt") ? e9Row((have.has("track") ? `<button type="button" class="e9-b" data-lytrack="1">Настроить трек дня</button>` : "") + (have.has("cnt") ? `<button type="button" class="e9-b" data-lycnt="1">Настроить счётчики</button>` : "")) : ""}`],
    ];
  }

  // ---- полка 4: мои темы
  // обложка темы: её картинка шапки или фона, иначе цвета, иначе вид стиля
  function e9ThCover(l){
    const h = l.hdr && l.hdr.img ? (l.hdr.v ? l.hdr.pst : l.hdr.img) : null, img = h || (l.pg && l.pg.bg), sw = stSw(l);
    if (typeof img === "string" && !/^(data|https?):/i.test(img)) return {cls: "", st: `background:url('${esc(stMed(img))}') center/cover`};
    if (sw.length) return {cls: "", st: `background:linear-gradient(135deg,${sw.join(",")}${sw.length < 2 ? "," + sw[0] : ""})`};
    return {cls: /^[a-z]+$/.test(l.theme || "") ? " v6t-pv-" + l.theme : "", st: ""};
  }
  function e9ShelfThemes(){
    const list = e9Saved(), look = e9Look();
    const same = t => e9Stable(t) === e9Stable(Object.fromEntries(Object.entries(look).filter(([k]) => k in t || ST_LOOK.includes(k))));
    return `<div class="e9-themes">${e9Btn("save", "+ Сохранить то, что на экране", "main wide")}
      ${list.length ? list.map(t => { const cv = e9ThCover(t.look), on = same(t.look), lay = LY_LAYS.find(l => l[0] === (t.look.grid && t.look.grid.lay));
        return `<div class="e9-th${on ? " on" : ""}"><button type="button" class="e9-th-pv${cv.cls}" data-e9do="thtry:${esc(t.id)}" title="Примерить" style="${cv.st}"><b>${esc(t.name || "Без названия")}</b><small>${esc(lay ? lay[1] : "Лаунчер")}${on ? " · на экране" : ""}</small></button>
          ${e9Row(e9Btn("thtry:" + t.id, "Примерить") + e9Btn("thset:" + t.id, "Поставить", "main"))}
          <div class="e9-th-ft"><label><input type="checkbox" data-e9share="${esc(t.id)}" ${t.share !== false ? "checked" : ""}> Поделиться</label><button type="button" data-e9do="thren:${esc(t.id)}">Переименовать</button><button type="button" data-e9do="thdel:${esc(t.id)}">Удалить</button></div></div>`; }).join("")
        : `<div class="e9-empty"><b>Тем пока нет</b>Собери вид, который нравится, и сохрани. Потом переключаешь одним нажатием «Поставить».</div>`}
      ${e9Btn("gal", "Посмотреть темы друзей", "wide")}</div>`;
  }

  // ---- сама панель
  // панель перерисовывается целиком — запоминаем, что было в фокусе (список шрифтов, ползунок), и возвращаем его
  function e9FocusKey(a){
    if (!a || !a.getAttributeNames) return "";
    const at = a.getAttributeNames().filter(n => /^data-(e9|bgl|bgopen|val)/.test(n) || n === "id");
    return at.length ? a.tagName.toLowerCase() + at.map(n => `[${n}="${CSS.escape(a.getAttribute(n))}"]`).join("") : "";
  }
  function e9Panel(){
    if (!ED7) return;
    let el = document.getElementById("ed7");
    if (!el){ el = document.createElement("div"); el.id = "ed7"; el.setAttribute("role", "complementary"); el.setAttribute("aria-label", "Оформление профиля"); document.body.appendChild(el); e9Wire(el); }
    const old = el.querySelector(".e9-body"), scroll = old && old.dataset.shelf === ED7.shelf ? old.scrollTop : 0;
    const focus = el.contains(document.activeElement) ? e9FocusKey(document.activeElement) : "";
    const dirty = e9Dirty(), shelf = E9_SHELVES.find(s => s[0] === ED7.shelf);
    let body;
    if (ED7.shelf === "th") body = e9ShelfThemes();
    else body = (ED7.shelf === "me" ? e9ShelfMe() : ED7.shelf === "look" ? e9ShelfLook() : e9ShelfLay()).map(([k, t, sum, html]) => { const on = ED7.open === k;
      return `<section class="e9-sec${on ? " on" : ""}"><button type="button" class="e9-h" data-e9sec="${k}" aria-expanded="${on}"><b>${t}</b><small>${esc(sum || "")}</small><i></i></button>${on ? `<div class="e9-c">${html()}</div>` : ""}</section>`; }).join("");
    el.className = ED7.min ? "min" : "";
    document.body.classList.toggle("ed7-min", ED7.min);
    el.innerHTML = `<div class="e9-top"><button type="button" class="e9-b" data-e9="cancel">Отмена</button><b>Оформление<small>${dirty ? "это примерка, профиль не менялся" : "меняй — увидишь сразу"}</small></b>
        <button type="button" class="e9-b e9-min" data-e9="min" aria-label="${ED7.min ? "Развернуть" : "Свернуть"}">${ED7.min ? "▲" : "▼"}</button><button type="button" class="e9-b main" data-e9="apply" ${ED7.busy ? "disabled" : ""}>${ED7.busy ? "Сохраняю…" : "Применить"}</button></div>
      <nav class="e9-rail">${E9_SHELVES.map(([k, t, short, ic]) => `<button type="button" data-e9shelf="${k}" aria-pressed="${ED7.shelf === k}" title="${t}">${ic === "grid" ? E9_GRID : ICON[ic] || ""}<span>${short}</span></button>`).join("")}</nav>
      <div class="e9-body" data-shelf="${ED7.shelf}"><h2>${shelf[1]}</h2>${body}</div>
      <div class="e9-foot"><button type="button" data-e9="undo" ${ED7.hist.length ? "" : "disabled"}>↶ Шаг назад</button><button type="button" data-e9="reset">Сбросить вид</button><button type="button" data-e9="save">Сохранить как тему</button></div>`;
    el.querySelector(".e9-body").scrollTop = scroll;
    if (focus){ const f = el.querySelector(focus); if (f) f.focus({preventScroll: true}); }
    el.querySelectorAll("[data-e9drop]").forEach(z => z.dataset.e9drop === "media" ? e9DropMedia(z) : bindDrop(z, e9DropFn(z.dataset.e9drop)));
    if (!sheets.length) pasteTarget = e9PasteFn();
  }
  const e9DropFn = k => ({ava: e9Ava, hdr: e9Hdr, pg: e9PageBg, media: e9Media, stk: e9StkFile, bb: e9BbFile})[k];
  function e9DropMedia(z){
    z.addEventListener("dragover", e => { e.preventDefault(); z.classList.add("drop"); });
    z.addEventListener("dragleave", () => z.classList.remove("drop"));
    z.addEventListener("drop", e => { e.preventDefault(); z.classList.remove("drop"); const f = [...(e.dataTransfer?.files || [])].find(f => /^(video|image)\//.test(f.type)); if (f) e9Media(f); else toast("Перетащи файл видео или GIF"); });
  }
  const e9PasteFn = () => { const k = ED7.shelf === "me" && ED7.open === "ava" ? "ava" : ED7.shelf === "look" ? {hdr: "hdr", bg: e9BgKind() === "video" ? "media" : "pg", stk: "stk", box: ED7.bb ? "bb" : null}[ED7.open] : null; return k ? e9DropFn(k) : null; };

  function e9Reset(){
    const d = ED7.d;
    Object.assign(d, {theme: "base", sty: {}, pal: null, nk: {}, bgx: null, grid: null, bb: {}, stk: [], fx: "", frame: "", txt: {}, hdr: null, layout: CS_FLOORS.map(f => f[0]), hide: []});
    ED7.auto = null; ED7.theme = ""; stSel = null; if (e9P().bg) Object.assign(ED7.prof, {bg: null, bg_m: null});
    if (e9Needs(ED7.shelf, ED7.open)) e9NeedGrid();
    e9Redo(); toast("Вид сброшен к обычному. Передумал — «Шаг назад»");
  }

  // значение по адресу вида "sty.rad" / "bgx.ly.0.x" / "pg.bg_dim"
  function e9Set(path, v){
    if (path.startsWith("pg.")){ ED7.prof[path.slice(3)] = v; return; }
    if (path.startsWith("grid.")) e9NeedGrid();
    const ks = path.split("."), last = ks.pop(); let o = ED7.d;
    ks.forEach((k, i) => { if (o[k] == null || typeof o[k] !== "object") o[k] = /^\d+$/.test(ks[i + 1] ?? last) ? [] : {}; o = o[k]; });
    if (v === undefined) delete o[last]; else o[last] = v;
  }
  // связанные настройки: чтобы одна кнопка не оставляла профиль в странном состоянии
  function e9Side(path){
    const d = ED7.d, nk = d.nk;
    if (path === "nk.c"){ delete d.sty.ng; if (d.txt.nick) delete d.txt.nick.c; }
    if (path === "nk.s" && !nk.sw) nk.sw = 2; if (path === "nk.sw" && !nk.s) nk.s = "#000000";
    if (path === "nk.sh" && !nk.shb) nk.shb = 14; if (path === "nk.shb" && !nk.sh) nk.sh = "#ff375f";
    if (path === "nk.o" && nk.o && !nk.sw){ nk.sw = 2; nk.s = nk.s || "#ffffff"; }
    if (/^bgx\.c[123]$/.test(path)) d.bgx.grad = true;
    // фон окошка: первый раз включённый градиент получает цвета; «затемнение» из старых настроек заменяется яркостью
    const m = path.match(/^bb\.([^.]+)\.(grad|br)$/), b = m && d.bb[m[1]];
    if (b && m[2] === "grad" && b.grad){ b.c1 = b.c1 || "#2a0845"; b.c2 = b.c2 || "#6441a5"; }
    if (b && m[2] === "br") delete b.dim;
  }
  function e9Choose(path, v){
    const d = ED7.d;
    if (path === "nkmode"){
      const c = csCol(d.nk.c) || csCol(d.txt.nick && d.txt.nick.c) || "#ffffff";
      delete d.nk.c; if (d.txt.nick) delete d.txt.nick.c;
      if (v === "grad") d.sty.ng = d.sty.ng || [...E9_NG]; else delete d.sty.ng;
      if (v === "own") d.nk.c = c;
    } else if (path === "hdrh"){
      if (d.hdr) d.hdr.h = v;
      if (!d.hdr || (d.grid && JSON.stringify(d.grid) !== ED7.auto)){ e9NeedGrid(); d.grid.hd.s = v; }
    } else if (path === "bgkind"){
      if (v === "img"){ if (!e9P().bg) return e9Pick("image/*", e9PageBg); if (d.bgx){ delete d.bgx.media; delete d.bgx.grad; } }
      else if (v === "video"){ if (!(d.bgx && d.bgx.media)) return e9Pick("video/mp4,video/webm,image/gif,image/webp", e9Media); }
      else if (v === "grad"){ const x = d.bgx = d.bgx || {}; delete x.media; x.grad = true; }
      else { if (d.bgx){ delete d.bgx.media; delete d.bgx.grad; } if (e9P().bg) Object.assign(ED7.prof, {bg: null, bg_m: null}); }
    } else if (path === "accent"){ d.sty.ac = v; if (d.pal) d.pal.ac = v; }
    else { e9Set(path, v === "" && path !== "frame" && path !== "fx" ? undefined : v); e9Side(path); }
    e9Redo();
  }
  function e9Act(act){
    const [a, arg] = [act.split(":")[0], act.slice(act.indexOf(":") + 1)], d = ED7.d, saved = e9Saved(), t = saved.find(x => x.id === arg);
    const blockOp = fn => { e9NeedGrid(); const i = d.grid.b.findIndex(b => b.k === arg); fn(d.grid.b, i); d.grid.lay = "custom"; e9Redo(); };
    const swap = dir => (b, i) => { const same = b.map((x, n) => x.z === b[i].z ? n : -1).filter(n => n >= 0), j = same[same.indexOf(i) + dir]; if (j != null) [b[i], b[j]] = [b[j], b[i]]; };
    const acts = {
      ava: () => e9Ava(),
      steam: () => bgSheet(),
      fradd: () => csAdmin("frame", () => e9Panel()),
      thadd: () => csAdmin("theme", () => e9Panel()),
      fradj: () => csFrameAdjust([d.frame], () => e9Redo()),
      hdrpick: () => e9Pick("image/*", e9Hdr),
      bbpick: () => e9Pick("image/*", e9BbFile),
      bbclr: () => { delete d.bb[ED7.bb]; e9Redo(); },
      pgbg: () => e9PageBg(),
      pgpick: () => e9Pick("image/*", e9PageBg),
      mediapick: () => e9Pick("video/mp4,video/webm,image/gif,image/webp", e9Media),
      lyadd: () => e9Pick("image/*", e9Layer),
      lydel: () => { d.bgx.ly.splice(+arg, 1); e9Redo(); },
      del: () => { if (arg === "hdr" || arg === "pal" || arg === "snd") d[arg] = null; else e9Set(arg, undefined); e9Redo(); },
      colreset: () => { delete d.sty.ac; d.pal = null; e9Redo(); },
      palnew: () => { d.pal = {bg: "#0d0d12", card: "#17171f", text: "#f5f5f7", ac: csCol(d.sty.ac) || "#ff375f", ac2: "#64d2ff"}; ED7.more.pal = true; e9Redo(); },
      palfrom: async () => { const P = e9P(), src = [P.avatar_full || P.avatar, d.hdr && !d.hdr.v ? d.hdr.img : null, P.bg].filter(Boolean)[+arg];
        try { const pal = await stPalFrom(stMed(src)); if (ED7){ ED7.d.pal = pal; e9Redo(); } } catch(err){ toast("Не получилось прочитать цвета с картинки"); logErr("палитра с картинки", err); } },
      stkpick: () => e9Pick("image/png,image/gif,image/webp,image/*", e9StkFile),
      stkclr: () => { d.stk = []; stSel = null; document.querySelectorAll(".stk-tb").forEach(x => x.remove()); e9Redo(); },
      sndpick: () => e9Pick("audio/mpeg,audio/mp4,audio/x-m4a,audio/aac,audio/ogg,audio/wav,audio/*", e9Sound),
      bup: () => blockOp(swap(-1)),
      bdn: () => blockOp(swap(1)),
      bw: () => blockOp((b, i) => { b[i].w = b[i].w % 4 + 1; }),
      bz: () => blockOp((b, i) => { b[i].z = b[i].z === "m" ? "s" : "m"; if (b[i].z === "m") b[i].w = 4; }),
      bx: () => blockOp((b, i) => { b.splice(i, 1); }),
      badd: () => blockOp(b => { b.push({k: arg, w: ["track", "cnt"].includes(arg) ? 2 : 4, z: LY_SIDE.includes(arg) || arg === "lvl" || arg === "lst" ? "s" : "m"}); }),
      save: () => e9SaveTheme(),
      gal: () => stGallery(),
      thtry: () => { if (t){ ED7.theme = t.id; e9ApplyLook(t.look); toast(`Примерил «${t.name}». Нравится — «Применить»`); } },
      thset: () => { if (t){ ED7.theme = t.id; e9ApplyLook(t.look); e9Apply(); } },
      thren: () => { if (t) e9NameSheet("Переименовать тему", t.name || "", null, name => e9SaveList(e9Saved().map(x => x.id === arg ? {...x, name} : x))); },
      thdel: () => { if (t && confirm(`Удалить тему «${t.name}»?`)) e9SaveList(saved.filter(x => x.id !== arg)); },
    };
    if (acts[a]) acts[a]();
  }
  function e9Lay(k){
    const d = ED7.d, keep = d.grid && d.grid.hd;
    // «Steam» — не только расстановка, но и свой стиль; уходя с неё, возвращаем прежний
    if (k === "steam") d.theme = "valve";
    else if (d.theme === "valve"){ const was = MEP && MEP.cosm && MEP.cosm.theme; d.theme = was && was !== "valve" ? was : "base"; }
    d.grid = lyNorm(LY_PRESET[k]()); if (k === "launcher" && keep && Object.keys(keep).length) d.grid.hd = keep; ED7.auto = null; e9Redo();
  }

  function e9Wire(el){
    el.addEventListener("click", e => {
      if (!ED7) return; const t = e.target.closest("button,[data-e9do]"); if (!t || t.disabled) return; const a = t.dataset;
      if (a.e9){ ({cancel: e9Cancel, apply: e9Apply, undo: e9Undo, reset: e9Reset, save: e9SaveTheme, min: () => { ED7.min = !ED7.min; e9Panel(); }})[a.e9](); return; }
      if (a.e9shelf){ e9Shelf(a.e9shelf); return; }
      if (a.e9sec){ const was = ED7.open === a.e9sec; ED7.open = was ? "" : a.e9sec; if (e9Needs(ED7.shelf, ED7.open)) e9NeedGrid(); else e9DropAuto(); e9View(); e9Panel(); if (!was){ e9Reveal(); e9Focus(); } return; }
      if (a.e9v){ e9Choose(a.e9v, a.val); return; }
      if (a.e9bb){ ED7.bb = a.e9bb; e9Redo(); e9BbShow(true); return; }
      if (a.e9lay){ e9Lay(a.e9lay); return; }
      if (a.e9emo){ e9AddStk({e: a.e9emo}); return; }
      if (a.bgopen){ bgSheet(); return; }
      if (a.bgl != null){ const k = ED7.open === "stk" ? "stk" : "bg", it = bgLib()[k][+a.bgl]; if (!it) return;
        if (k === "stk") e9AddStk({img: it.img});
        else if (ED7.open === "hdr"){ ED7.d.hdr = {h: "l", dim: 25, blur: 0, ...(ED7.d.hdr || {}), img: it.id, v: it.v || undefined, pst: it.pst || undefined, s: 1, x: 50, y: 50}; e9Redo(); }
        else { const x = ED7.d.bgx = ED7.d.bgx || {}; x.media = {id: it.id, v: it.v || undefined, pst: it.pst || undefined}; delete x.grad; e9Redo(); }
        return; }
      if (a.e9do) e9Act(a.e9do);
    });
    // ползунки и цвета: профиль меняется на ходу, панель не перерисовываем, чтобы не выдернуть ползунок из-под пальца
    el.addEventListener("input", e => {
      if (!ED7) return; const t = e.target, a = t.dataset;
      if (a.e9r){ const em = t.closest(".e9-r").querySelector("em"); if (em) em.textContent = t.value + a.u; e9Set(a.e9r, +t.value); e9Side(a.e9r); e9CropPaint(); e9Live(); }
      else if (a.e9c){ if (a.e9c === "accent"){ ED7.d.sty.ac = t.value; if (ED7.d.pal) ED7.d.pal.ac = t.value; } else { e9Set(a.e9c, t.value); e9Side(a.e9c); } e9Live(); }
      else if (a.e9i){ e9Set(a.e9i, t.value.slice(0, 60)); e9Live(); }
    });
    el.addEventListener("change", e => {
      if (!ED7) return; const t = e.target, a = t.dataset;
      if (a.e9s){ e9Set(a.e9s, t.value || undefined); e9Redo(); }
      else if (a.e9t){ e9Set(a.e9t, t.checked || (a.e9t.startsWith("grid.") ? false : undefined)); e9Side(a.e9t); e9Redo(); }
      else if (a.e9c){ ED7.hold = false; e9Redo(); }
      else if (a.e9fxoff) lsSet("nexus_fx_off", t.checked ? "1" : "0");
      else if (a.e9share){ const id = a.e9share, on = t.checked; e9SaveList(e9Saved().map(x => x.id === id ? {...x, share: on} : x)).then(ok => { if (ok) toast(on ? "Тему видят друзья" : "Тема скрыта от друзей"); else e9Panel(); }); }
    });
    el.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.e9more; if (k && ED7) ED7.more[k] = e.target.open; }, true);
    // кадр шапки: тянем и крутим колесо прямо по картинке
    let drag = null;
    el.addEventListener("pointerdown", e => {
      if (!ED7) return;
      if (e.target.matches("input[type=range],input[type=color]")) ED7.hold = true;
      const f = e.target.closest("[data-e9crop]"), o = f && e9CropObj(f.dataset.e9crop); if (!o) return; e.preventDefault(); ED7.hold = true;
      drag = {f, x: e.clientX, y: e.clientY, px: csNum(o.x, 0, 100, 50), py: csNum(o.y, 0, 100, 50)};
      try { f.setPointerCapture(e.pointerId); } catch(_){ /* ожидаемо: указатель уже отпущен */ }
    });
    el.addEventListener("pointermove", e => {
      const o = drag && e9CropObj(drag.f.dataset.e9crop); if (!o) return; const r = drag.f.getBoundingClientRect();
      o.x = +Math.max(0, Math.min(100, drag.px - (e.clientX - drag.x) / r.width * 100)).toFixed(1);
      o.y = +Math.max(0, Math.min(100, drag.py - (e.clientY - drag.y) / r.height * 100)).toFixed(1);
      e9CropPaint(); e9Live();
    });
    const up = () => { drag = null; if (ED7 && ED7.hold){ ED7.hold = false; e9Soon(); } };
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", e => {
      const f = e.target.closest("[data-e9crop]"), k = f && f.dataset.e9crop, o = f && e9CropObj(k); if (!o) return; e.preventDefault();
      o.s = +Math.max(1, Math.min(3, csNum(o.s, 1, 3, 1) - e.deltaY * .0015)).toFixed(2);
      const z = el.querySelector(`[data-e9r="${e9CropPath(k)}.s"]`); if (z){ z.value = o.s; z.closest(".e9-r").querySelector("em").textContent = z.value; }
      e9CropPaint(); e9Live();
    }, {passive: false});
  }
  // ---- пока редактор открыт, профиль — это макет: нажатие по нему открывает нужную настройку, а не уводит со страницы
  function e9PickPlace(t){
    let to = null;
    if (t.closest(".pf-ava")) to = ["me", "ava"];
    else if (t.closest(".pf-id")) to = ["me", "nk"];
    else if (t.closest(".pf-head")) to = ["look", "hdr"];
    else if (t.closest(".ly-b, .pf-box, .pf-floor, .pf-card")){ if (ED7.shelf !== "lay"){ const b = t.closest(".ly-b[data-lyk]"); if (b){ e9BbOpen(b.dataset.lyk); return; } to = ["look", "box"]; } }
    else if (ED7.shelf !== "lay") to = ["look", "bg"];
    if (to) e9Shelf(to[0], to[1]);
  }
  window.addEventListener("click", e => {
    if (!ED7) return; const t = e.target; if (!t.closest) return;
    if (t.closest("#ed7, .sh-wrap, .ce, .stk-tb, #stSnd, .hx-b, .toast, input[type=file]")) return;
    if (t.closest("#aMain")){
      if (t.closest("[data-lyw],[data-lyz],[data-lyhide],[data-lyadd],[data-stbb],[data-lytrack],[data-lycnt],[data-lydrag],.stk")) return;
      e.preventDefault(); e.stopPropagation(); e9PickPlace(t); return;
    }
    if (t.closest(".gh, .tabbar")){ e.preventDefault(); e.stopPropagation(); toast("Сначала «Применить» или «Отмена»"); }
  }, true);
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-e9open]"); if (b) e9Open(b.dataset.e9open); });
