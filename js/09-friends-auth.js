  // ================= друзья =================
  const AVA = ["#0a84ff","#30d158","#ff9f0a","#ff375f","#bf5af2","#64d2ff","#ff453a","#ffd60a","#5e5ce6","#00c7be"];
  const avaColor = uid => AVA[[...String(uid)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % AVA.length];
  const AVA_COLORS = ["#ff453a","#ff9f0a","#ffd60a","#30d158","#00c7be","#64d2ff","#0a84ff","#5e5ce6","#bf5af2","#ff375f","#a2845e","#3a3a3c"];
  // простые мордочки: белая голова, тёмные черты, фон — цвет пользователя
  const K = "#1d1d1f", Wh = "#fff";
  const ANIMALS = {
    cat:   ["Кот", `<path d="M17 25 15 11l12 8M47 25l2-14-12 8" fill="${Wh}"/><circle cx="32" cy="35" r="17" fill="${Wh}"/><circle cx="25.5" cy="33" r="2.4" fill="${K}"/><circle cx="38.5" cy="33" r="2.4" fill="${K}"/><path d="M30 39h4l-2 2.5z" fill="#ff8fa3"/><path d="M32 41.5c-1 2-3 2.5-4.5 1.5M32 41.5c1 2 3 2.5 4.5 1.5M14 38l8 1M14 42l8-1M50 38l-8 1M50 42l-8-1" stroke="${K}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`],
    dog:   ["Пёс", `<circle cx="32" cy="34" r="16" fill="${Wh}"/><ellipse cx="16.5" cy="31" rx="5.5" ry="11" fill="${K}" transform="rotate(15 16.5 31)"/><ellipse cx="47.5" cy="31" rx="5.5" ry="11" fill="${K}" transform="rotate(-15 47.5 31)"/><circle cx="26" cy="31" r="2.3" fill="${K}"/><circle cx="38" cy="31" r="2.3" fill="${K}"/><ellipse cx="32" cy="41" rx="7" ry="5.5" fill="#f2f2f2"/><ellipse cx="32" cy="38.5" rx="3.2" ry="2.3" fill="${K}"/><path d="M32 41v2.5M29 44.5c1.5 1 4.5 1 6 0" stroke="${K}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`],
    fox:   ["Лиса", `<path d="M14 14l9 13M50 14l-9 13" stroke="${Wh}" stroke-width="7" stroke-linecap="round"/><path d="M12 24c4-2 14 0 20 2 6-2 16-4 20-2-1 12-8 23-20 26C20 47 13 36 12 24z" fill="#ff7a1a"/><path d="M14 30c5 0 11 4 18 12 7-8 13-12 18-12-3 10-9 16-18 18-9-2-15-8-18-18z" fill="${Wh}"/><circle cx="25" cy="31" r="2.3" fill="${K}"/><circle cx="39" cy="31" r="2.3" fill="${K}"/><circle cx="32" cy="44.5" r="2.4" fill="${K}"/>`],
    bear:  ["Медведь", `<circle cx="19" cy="20" r="6.5" fill="#8a5a3c"/><circle cx="45" cy="20" r="6.5" fill="#8a5a3c"/><circle cx="32" cy="34" r="17" fill="#a0694a"/><ellipse cx="32" cy="40" rx="8" ry="6.5" fill="#e8c9a8"/><circle cx="25.5" cy="31" r="2.3" fill="${K}"/><circle cx="38.5" cy="31" r="2.3" fill="${K}"/><ellipse cx="32" cy="37.5" rx="3" ry="2.2" fill="${K}"/><path d="M32 39.5v2.5M29.5 43c1.5 1 3.5 1 5 0" stroke="${K}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`],
    panda: ["Панда", `<circle cx="19" cy="20" r="6.5" fill="${K}"/><circle cx="45" cy="20" r="6.5" fill="${K}"/><circle cx="32" cy="34" r="17" fill="${Wh}"/><ellipse cx="25" cy="32" rx="4.5" ry="5.8" fill="${K}" transform="rotate(-25 25 32)"/><ellipse cx="39" cy="32" rx="4.5" ry="5.8" fill="${K}" transform="rotate(25 39 32)"/><circle cx="25.5" cy="31.5" r="1.4" fill="${Wh}"/><circle cx="38.5" cy="31.5" r="1.4" fill="${Wh}"/><ellipse cx="32" cy="39" rx="2.8" ry="2" fill="${K}"/><path d="M29.5 42.5c1.5 1 3.5 1 5 0" stroke="${K}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`],
    bunny: ["Заяц", `<ellipse cx="24.5" cy="15" rx="4.6" ry="12" fill="${Wh}"/><ellipse cx="39.5" cy="15" rx="4.6" ry="12" fill="${Wh}"/><ellipse cx="24.5" cy="15" rx="2" ry="8" fill="#ffb3c1"/><ellipse cx="39.5" cy="15" rx="2" ry="8" fill="#ffb3c1"/><circle cx="32" cy="37" r="15" fill="${Wh}"/><circle cx="26" cy="35" r="2.3" fill="${K}"/><circle cx="38" cy="35" r="2.3" fill="${K}"/><path d="M30 40h4l-2 2z" fill="#ff8fa3"/><path d="M32 42v2M30 46h4" stroke="${K}" stroke-width="1.5" stroke-linecap="round"/>`],
    frog:  ["Жаба", `<circle cx="22" cy="22" r="8" fill="#5ed36a"/><circle cx="42" cy="22" r="8" fill="#5ed36a"/><ellipse cx="32" cy="37" rx="19" ry="14" fill="#5ed36a"/><circle cx="22" cy="21.5" r="4.5" fill="${Wh}"/><circle cx="42" cy="21.5" r="4.5" fill="${Wh}"/><circle cx="22.5" cy="22" r="2.3" fill="${K}"/><circle cx="42.5" cy="22" r="2.3" fill="${K}"/><path d="M19 38c6 6 20 6 26 0" stroke="${K}" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="18" cy="35" r="2.2" fill="#ff8fa3" opacity=".7"/><circle cx="46" cy="35" r="2.2" fill="#ff8fa3" opacity=".7"/>`],
    owl:   ["Сова", `<path d="M15 16l8 8M49 16l-8 8" stroke="#8a5a3c" stroke-width="5" stroke-linecap="round"/><ellipse cx="32" cy="35" rx="18" ry="17" fill="#a0694a"/><circle cx="24.5" cy="31" r="7.5" fill="${Wh}"/><circle cx="39.5" cy="31" r="7.5" fill="${Wh}"/><circle cx="24.5" cy="31" r="3.4" fill="${K}"/><circle cx="39.5" cy="31" r="3.4" fill="${K}"/><path d="M29 38l3 5 3-5z" fill="#ffb21a"/><path d="M22 46c3 2 6 2 10 0 4 2 7 2 10 0" stroke="#e8c9a8" stroke-width="2" fill="none" stroke-linecap="round"/>`],
    peng:  ["Пингвин", `<ellipse cx="32" cy="35" rx="18" ry="18" fill="${K}"/><path d="M32 26c-4-5-13-4-13 4 0 9 6 16 13 18 7-2 13-9 13-18 0-8-9-9-13-4z" fill="${Wh}"/><circle cx="26" cy="32" r="2.3" fill="${K}"/><circle cx="38" cy="32" r="2.3" fill="${K}"/><path d="M28 37h8l-4 4.5z" fill="#ffb21a"/>`],
    pig:   ["Свин", `<path d="M17 24l-1-11 10 6M47 24l1-11-10 6" fill="#ffb3c1"/><circle cx="32" cy="35" r="17" fill="#ffc8d3"/><circle cx="25" cy="31" r="2.3" fill="${K}"/><circle cx="39" cy="31" r="2.3" fill="${K}"/><ellipse cx="32" cy="40" rx="7.5" ry="5.5" fill="#ff9fb3"/><ellipse cx="29.3" cy="40" rx="1.6" ry="2.3" fill="#c25d73"/><ellipse cx="34.7" cy="40" rx="1.6" ry="2.3" fill="#c25d73"/>`],
    mouse: ["Мышь", `<circle cx="17" cy="22" r="10" fill="#c9c9d0"/><circle cx="47" cy="22" r="10" fill="#c9c9d0"/><circle cx="17" cy="22" r="6" fill="#ffb3c1"/><circle cx="47" cy="22" r="6" fill="#ffb3c1"/><circle cx="32" cy="37" r="15" fill="#dcdce2"/><circle cx="26.5" cy="35" r="2.3" fill="${K}"/><circle cx="37.5" cy="35" r="2.3" fill="${K}"/><circle cx="32" cy="41" r="2.4" fill="#ff8fa3"/><path d="M20 40l7 1M20 44l7-1M44 40l-7 1M44 44l-7-1" stroke="${K}" stroke-width="1.3" stroke-linecap="round"/>`],
    racc:  ["Енот", `<path d="M15 24l2-11 9 7M49 24l-2-11-9 7" fill="#8e8e93"/><circle cx="32" cy="35" r="17" fill="#aeaeb2"/><path d="M15 31c5-5 12-5 17 0 5-5 12-5 17 0-2 6-9 8-17 4-8 4-15 2-17-4z" fill="${K}"/><circle cx="25" cy="32" r="2.2" fill="${Wh}"/><circle cx="39" cy="32" r="2.2" fill="${Wh}"/><path d="M24 42c4 6 12 6 16 0z" fill="${Wh}"/><ellipse cx="32" cy="41" rx="2.6" ry="1.9" fill="${K}"/>`],
  };
  const animalSVG = k => ANIMALS[k] ? `<svg viewBox="0 0 64 64" aria-hidden="true">${ANIMALS[k][1]}</svg>` : "";
  const avaBg = p => p.ava_color || avaColor(p.user_id);
  // 7.21: гиф-аватарка — только на компе (мышь + нет «экономии движения») и только в крупных местах; на телефоне всегда обычное фото
  const AVA_PC = (() => { try { return matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches; } catch(e){ return false; /* ожидаемо: старый браузер без matchMedia */ } })();
  const avaGif = (p, size) => AVA_PC && p && p.avatar && p.ava_cfg && p.ava_cfg.gif && (size === "big" || size === "md") ? p.ava_cfg.gif : null;

  // 7.42: функция Яндекса не отдаёт ответ больше ~3,5 МБ, поэтому тяжёлые картинки через прокси качаем кусками и склеиваем
  const BIG_STEP = 1800000, BIG_URL = new Map(), BIG_JOB = new Map(), BIG_KEY = "nexus_big", BIG_BOX = "nexus-media";
  const AVA_BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  let bigSet = null;
  const bigKnown = () => { if (!bigSet){ try { bigSet = new Set(JSON.parse(lsGet(BIG_KEY) || "[]")); } catch(_){ bigSet = new Set(); /* ожидаемо: испорченная запись в localStorage */ } } return bigSet; };
  // весь файл одним блобом: из своего кэша или из сети по кускам
  async function bigBlob(path){
    if (/^blob:/.test(path)) return (await fetch(path)).blob();
    const url = `${SB_BASE}/storage/v1/object/public/media/${String(path).split("/").map(encodeURIComponent).join("/")}`;
    let box = null;
    try { box = await caches.open(BIG_BOX); const hit = await box.match(url); if (hit) return await hit.blob(); } catch(_){ /* ожидаемо: кэш недоступен */ }
    const parts = []; let from = 0, total = 0, type = "", whole = null;
    if (!pxOn()){ // напрямую ограничения на размер нет — берём файл одним запросом
      const r = await fetch(url); if (!r.ok) throw new Error("файл: ответ " + r.status); whole = await r.blob();
    } else do {
      const r = await pxFetch(url, {headers: {Range: `bytes=${from}-${from + BIG_STEP - 1}`}, cache: "no-store"});
      if (r.status === 200){ whole = await r.blob(); break; } // отдали всё сразу
      const m = r.status === 206 && /\/(\d+)\s*$/.exec(r.headers.get("content-range") || "");
      if (!m) throw new Error("кусок файла: ответ " + r.status);
      const part = await r.blob(); if (!part.size) throw new Error("кусок файла пустой");
      total = +m[1]; if (total > 20 * 1024 * 1024) throw new Error("файл больше 20 МБ");
      type = type || part.type; parts.push(part); from += part.size;
    } while (from < total);
    const blob = whole || new Blob(parts, {type});
    if (box) box.put(url, new Response(blob, {headers: {"content-type": blob.type}})).catch(() => {}); // ожидаемо: кончилось место
    return blob;
  }
  // то же, но ссылкой для <img>; готовую подставляет во все картинки, которые её ждут
  function bigLoad(path){
    if (!BIG_JOB.has(path)) BIG_JOB.set(path, bigBlob(path).then(blob => {
      const u = URL.createObjectURL(blob); BIG_URL.set(path, u);
      if (blob.size > 2500000 && !bigKnown().has(path)){ bigKnown().add(path); lsSet(BIG_KEY, JSON.stringify([...bigKnown()].slice(-40))); }
      document.querySelectorAll("img[data-big]").forEach(i => { if (i.dataset.big === path){ i.src = u; i.style.cssText = i.dataset.css || ""; delete i.dataset.failed; } });
      return u;
    }).catch(e => { logErr("большая картинка кусками", e); throw e; }));
    return BIG_JOB.get(path);
  }
  // что поставить в src прямо сейчас; "" — файл заведомо тяжёлый и ещё качается
  function bigSrc(path){
    if (BIG_URL.has(path)) return BIG_URL.get(path);
    if (pxOn() && bigKnown().has(path)){ bigLoad(path).catch(() => { /* ожидаемо: уже записано в журнал */ }); return ""; }
    return publicUrl(path);
  }
  // <img> аватарки: main — что хотим показать, still — первый кадр на случай, если main ещё не скачался
  function avaImg(main, still, css = "", stillCss = "", extra = ""){
    const src = bigSrc(main), alt = still && still !== main ? publicUrl(still) : "";
    return `<img alt="" src="${src || alt || AVA_BLANK}" style="${src ? css : alt ? stillCss : ""}" data-big="${esc(main)}" data-css="${esc(css)}" data-still="${esc(alt)}" data-scss="${esc(stillCss)}" ${extra} onerror="avaFail(this)">`;
  }
  // картинка не открылась: скорее всего тяжёлая для прокси — показываем первый кадр и качаем кусками
  function avaFail(i){
    const path = i.dataset.big;
    if (!path || i.dataset.failed || i.getAttribute("src") !== publicUrl(path)){ i.remove(); return; }
    i.dataset.failed = "1";
    i.src = i.dataset.still || AVA_BLANK; i.style.cssText = i.dataset.still ? i.dataset.scss || "" : "";
    bigLoad(path).catch(() => { if (!i.dataset.still) i.remove(); });
  }
  const avaHTML = (p, size) => { p = p || {}; size = size === true ? "big" : (size || "");
    const gif = avaGif(p, size), inner = p.avatar ? avaImg(gif || p.avatar, p.avatar, gif && p.ava_cfg.gp ? posStyle(p.ava_cfg.gp) : "", "", `loading="lazy"`) : p.ava_animal && ANIMALS[p.ava_animal] ? animalSVG(p.ava_animal) : esc((p.nick || "?").slice(0, 1).toUpperCase());
    return `<span class="fr-ava${size ? " " + size : ""}" style="background:${avaBg(p)}" title="${esc(p.nick || "")}">${inner}</span>`; };
  // 6.1: большой аватар в профиле — своя форма и свой кадр; везде ещё остаётся маленький квадрат
  const avaShape = p => { const c = p && p.ava_cfg; return c && ["square", "round", "circle", "portrait", "free"].includes(c.shape) ? c.shape : "square"; };
  // 7.29: своя форма и размер аватарки в профиле — ширина, высота и скругление, тянутся мышкой
  const AVA_BOX = {w: 132, h: 132, r: 6};
  const avaBox = c => { const b = c && c.box || {}; const n = (v, a, z, d) => Number.isFinite(+v) ? Math.max(a, Math.min(z, +v)) : d; return {w: n(b.w, 80, 240, 132), h: n(b.h, 80, 300, 132), r: n(b.r, 0, 50, 6)}; };
  const avaBoxStyle = p => { const c = p && p.ava_cfg; if (!c || c.shape !== "free") return ""; const b = avaBox(c); return `--aw:${b.w}px;--ah:${b.h}px;--arad:${b.r}%`; };
  const avaBigHTML = p => { p = p || {}; const c = p.ava_cfg, sh = avaShape(p); if (!c) return avaHTML(p, "big");
    const src = p.avatar ? (p.avatar_full || p.avatar) : null;
    if (!src) return avaHTML(p, "big").replace('class="fr-ava big"', `class="fr-ava big v6-shape-${sh}"`);
    const gif = avaGif(p, "big"), crop = p.avatar_full && c.big ? posStyle(c.big) : "";
    return `<span class="fr-ava big v6-shape-${sh}" style="background:${avaBg(p)}" title="${esc(p.nick || "")}">${avaImg(gif || src, src, gif ? posStyle(c.gp) : crop, crop)}</span>`; };
  // 7.27: статус профиля (cosm.st) — для строк в «Активности», в ленте и в списке друзей
  const stOf = p => { const s = p && p.cosm && p.cosm.st; return s && (!s.until || s.until > Date.now()) && (s.t || s.m) ? s : null; };
  const stLine = p => { const s = stOf(p); return s ? `<span class="st-ln">${s.t ? `${s.e ? esc(s.e) + " " : ""}${esc(s.t)}` : ""}${s.t && s.m ? " · " : ""}${s.m ? `🎧 ${esc(s.m)}` : ""}</span>` : ""; };
  let MEP = null; // мой профиль: ник, фото, зверь, цвет
  const myProf = () => ({user_id: ME ? ME.id : "", nick: NICK, ...(MEP || {})});
  const profOf = uid => uid === (ME && ME.id) ? myProf() : (FR && FR.profiles.find(x => x.user_id === uid)) || {user_id: uid, nick: "?"};
  const avaStack = (uids, max = 5) => `<span class="ava-stack">${uids.slice(0, max).map(u => avaHTML(profOf(u), "sm")).join("")}${uids.length > max ? `<span class="more">+${uids.length - max}</span>` : ""}</span>`;
  // 7.42: аватарка одна. Гифка играет на компе, а на телефоне и в мелких местах показывается её первый кадр.
  async function avaIsAnim(f){
    if (/gif|apng/.test(f.type)) return true;
    if (!/webp|png/.test(f.type)) return false;
    return new TextDecoder("latin1").decode(await f.slice(0, 65536).arrayBuffer()).includes(f.type.includes("webp") ? "ANIM" : "acTL");
  }
  async function firstFrame(blob){
    const bm = await createImageBitmap(blob), c = document.createElement("canvas"); c.width = bm.width; c.height = bm.height;
    c.getContext("2d").drawImage(bm, 0, 0); bm.close();
    return new Promise(ok => c.toBlob(ok, "image/png"));
  }
  const avaPos = p => ({x: 50, y: 50, s: 1, ...(p || {})});
  // анимированный файл, который уже лежит в базе (например, из Steam) → полный набор полей профиля
  async function avaFromAnim(path, P, put = (b, o) => assets.upload(b, o)){
    const still = await firstFrame(await bigBlob(path)), c0 = (P && P.ava_cfg) || {};
    const cfg = {...c0, gif: path, gp: avaPos(), big: avaPos(), sm: avaPos(), one: 1};
    return {avatar: await squareUpload(still, cfg.sm, put), avatar_full: await fullUpload(still, put), ava_cfg: cfg};
  }
  // ---- прошлые аватарки (profiles.cosm.avah), чтобы не загружать заново
  const AVA_HIST_MAX = 12;
  const avaKey = e => e.g || e.f || e.a;
  // то, что сейчас стоит в профиле, в виде записей истории
  function avaEntries(P){
    if (!P || !P.avatar) return [];
    const c = P.ava_cfg || {}, still = {a: P.avatar, f: P.avatar_full || null, big: c.big || null, sm: c.sm || null};
    if (!c.gif) return [still];
    if (c.one) return [{...still, g: c.gif, big: c.gp || c.big || null}];
    // старая пара «фото + гифка» — это две разные аватарки
    return [{a: null, f: null, g: c.gif, big: c.gp || null, sm: null}, ...(P.avatar === c.gif ? [] : [still])];
  }
  const avaHist = P => { const h = P && P.cosm && P.cosm.avah; return Array.isArray(h) ? h.filter(e => e && avaKey(e)) : []; };
  const avaHistMerge = (...lists) => { const seen = new Set(); return lists.flat().filter(e => { const k = avaKey(e); if (!k || seen.has(k) || String(k).startsWith("blob:")) return false; seen.add(k); return true; }).slice(0, AVA_HIST_MAX); };
  // saveProf: меняется аватарка — запоминаем и новую, и прежнюю
  function avaKeep(patch){
    if (!["avatar", "avatar_full", "ava_cfg"].some(k => k in patch)) return patch;
    const next = {...(MEP || {}), ...patch};
    if (["avatar", "avatar_full"].every(k => (next[k] || null) === ((MEP || {})[k] || null)) && ((next.ava_cfg || {}).gif || null) === (((MEP || {}).ava_cfg || {}).gif || null)) return patch;
    const cosm = patch.cosm || (MEP && MEP.cosm) || {}, list = avaHistMerge(avaEntries(next), avaEntries(MEP), avaHist({cosm}));
    return list.length ? {...patch, cosm: {...cosm, avah: list}} : patch;
  }

  // draft = {prof, done(st), file} — из редактора оформления: ничего не уходит в базу, файлы остаются blob-ссылками
  function avaSheet(first, draft){
    return new Promise(res => {
      const M = draft ? {...(MEP || {}), ...draft.prof} : (MEP || {}), me = () => ({...myProf(), ...(draft ? draft.prof : {})});
      const put = draft ? async b => ({id: URL.createObjectURL(b)}) : (b, o) => assets.upload(b, o);
      let color = M.ava_color || AVA_COLORS[Math.floor(Math.random() * AVA_COLORS.length)], animal = M.ava_animal || null;
      const c0 = M.ava_cfg || {};
      let cfg = {shape: c0.shape || "square", box: avaBox(c0), big: avaPos(c0.gif ? c0.gp : c0.big), sm: avaPos(c0.sm)};
      // выбрано: новый файл (file) или уже загруженная аватарка (cur = {a: квадрат, f: большое фото, g: гифка})
      let cur = M.avatar ? {a: M.avatar, f: M.avatar_full || null, g: c0.gif || null} : null;
      // redo — фото надо заново сделать из первого кадра гифки (старая пара «фото + гифка»)
      let redo = !!(cur && cur.g && (!c0.one || cur.a === cur.g)), still = null, smMoved = false;
      let file = null, fileUrl = null, anim = false;
      const s = openSheet(`<h3>${first ? "Выбери аватарку" : "Аватар"}</h3><p class="sub">Видна друзьям в ленте, в профиле, у релизов и в совместной рулетке. Перетащи фото или GIF сюда, вставь через Ctrl+V или выбери файл. GIF на компе двигается, а на телефоне и в мелких местах показывается его первый кадр.</p>
        <div class="av-prev" id="avPrev"></div><p class="av-note" id="avNote" hidden></p>
        <div class="acts"><label class="ib" for="avF">Загрузить фото или GIF</label><input type="file" id="avF" accept="image/*" hidden><button class="ib" id="avRm" hidden>Убрать аватарку</button></div>
        <div id="avHw" hidden><div class="av-lb">Прошлые аватарки</div><div class="av-hist" id="avH"></div></div>
        <div id="v6Ava"></div>
        <div class="av-lb">Или зверь</div><div class="av-grid" id="avA"></div>
        <div class="av-lb">Цвет фона</div><div class="av-cols" id="avC">${AVA_COLORS.map(c => `<button style="background:${c}" data-c="${c}" aria-label="Цвет"></button>`).join("")}</div>
        <div class="acts" style="margin-top:18px"><button class="ib blue" id="avOk">${draft ? "Примерить" : first ? "Готово" : "Сохранить"}</button><button class="ib" id="avNo">${first ? "Пропустить" : "Отмена"}</button></div>`, {onClose: () => res(null)});
      const q = sel => s.el.querySelector(sel);
      const animated = () => file ? anim : !!(cur && cur.g);
      // что показывать крупно (гифка двигается) и из чего вырезать маленький квадрат (неподвижное)
      const mainPath = () => cur ? cur.g || cur.f || cur.a : null;
      const stillUrl = () => file ? (anim ? still && still.url : fileUrl) : !cur ? null : cur.g && redo ? still && still.url : cur.f ? publicUrl(cur.f) : cur.a ? publicUrl(cur.a) : null;
      const img = (css, id) => file ? `<img alt="" src="${fileUrl}" style="${css}" draggable="false">` : avaImg(mainPath(), cur.a, css, css, `draggable="false"`);
      const loadStill = () => {
        const key = file || (cur && cur.g); still = null; if (!key || (file && !anim)) return;
        (async () => firstFrame(file || await bigBlob(cur.g)))().then(blob => { if ((file || (cur && cur.g)) !== key) return; still = {blob, url: URL.createObjectURL(blob)}; draw(); })
          .catch(err => { logErr("первый кадр аватарки", err); });
      };
      const draw = () => {
        const has = !!(file || cur);
        q("#avPrev").innerHTML = has ? `<span class="fr-ava" style="background:${color}">${img(posStyle(cfg.big))}</span>` : avaHTML({...me(), avatar: null, ava_animal: animal, ava_color: color});
        q("#avNote").hidden = !(has && animated()); q("#avNote").textContent = "Это GIF: на компе двигается, на телефоне — первый кадр";
        q("#avA").innerHTML = [["", "Буква"], ...Object.entries(ANIMALS).map(([k, v]) => [k, v[0]])].map(([k, l]) => `<button data-a="${k}" title="${l}" aria-pressed="${!has && (animal || "") === k}">${avaHTML({...me(), avatar: null, ava_animal: k || null, ava_color: color})}</button>`).join("");
        q("#avC").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === color));
        q("#avRm").hidden = !has;
        const hist = avaHistMerge(avaEntries(M), avaHist(MEP)), used = new Set([...avaEntries(MEP), ...avaEntries(M)].map(avaKey)); // то, что сейчас стоит, из истории не убрать
        q("#avHw").hidden = !hist.length || (hist.length === 1 && !!cur && avaKey(hist[0]) === avaKey(cur));
        q("#avH").innerHTML = hist.map((e, i) => `<span class="av-h"><button type="button" data-hi="${i}" aria-pressed="${!file && !!cur && avaKey(e) === avaKey(cur)}" aria-label="Поставить эту аватарку" style="background:${color}">${avaImg(e.a || e.g, null, "", "", `loading="lazy" draggable="false"`)}${e.g ? "<i>GIF</i>" : ""}</button>${used.has(avaKey(e)) ? "" : `<button type="button" class="av-hx" data-hx="${i}" aria-label="Убрать из истории" title="Убрать из истории">×</button>`}</span>`).join("");
        q("#avH").hist = hist;
        const bx = cfg.box, frS = cfg.shape === "free" ? ` style="width:${Math.round(150 * Math.min(1, bx.w / bx.h))}px;height:${Math.round(150 * Math.min(1, bx.h / bx.w))}px;border-radius:${bx.r}%"` : "";
        const su = has ? stillUrl() : null, canSm = !!(file || (cur && (cur.f || (cur.g && redo))));
        q("#v6Ava").innerHTML = `<div class="av-lb">Форма в профиле</div><div class="v6-shp e7-shp">${[["square", "Квадрат"], ["round", "Скруглённый"], ["circle", "Круг"], ["portrait", "Прямоугольник"], ["free", "Своя"]].map(([k, l]) => `<button type="button" data-shp="${k}" aria-pressed="${cfg.shape === k}"><i class="v6-si ${k}"></i>${l}</button>`).join("")}</div>
          <div class="e7-asz"><div class="e7-asz-st" id="avBoxSt"><div class="e7-asz-b" id="avBox" style="width:${bx.w}px;height:${bx.h}px;border-radius:${cfg.shape === "free" ? bx.r : {square: 6, round: 22, circle: 50, portrait: 6}[cfg.shape] || 6}%;background:${color}">${has ? img("") : ""}<i class="e7-h e7-hbr" data-avh="size" title="Тяни — размер"></i><i class="e7-h e7-htr" data-avh="rad" title="Тяни — скругление"></i></div></div>
            <div class="e7-asz-i"><b>Размер и форма мышкой</b><small>Тяни <span class="e7-dot"></span> в правом нижнем углу — меняется размер (с Shift — без искажения пропорций). <span class="e7-dot e7-dtr"></span> в правом верхнем — скругление: к центру круглее.</small><span class="e7-asz-n" id="avBoxN">${bx.w}×${bx.h} · скругление ${bx.r}%</span>${cfg.shape === "free" ? `<button type="button" class="ib" data-avbr="1">Сбросить</button>` : ""}</div></div>
          ${has ? `<div class="v6-crops"><div class="v6-cw"><div class="v6-crop shape-${cfg.shape}" data-crop="big"${frS}>${img(posStyle(cfg.big))}</div><span>В профиле</span><input type="range" min="1" max="3" step=".02" value="${cfg.big.s}" data-zoom="big" aria-label="Масштаб в профиле"></div>
            <div class="v6-cw"><div class="v6-crop sq${canSm ? "" : " off"}" data-crop="sm">${su ? `<img alt="" src="${su}" style="${posStyle(canSm ? cfg.sm : {})}" draggable="false">` : ""}</div><span>Везде на сайте</span>${canSm ? `<input type="range" min="1" max="3" step=".02" value="${cfg.sm.s}" data-zoom="sm" aria-label="Масштаб на сайте">` : `<small>Чтобы выбрать кадр, загрузи фото заново</small>`}</div></div>
            <p class="v6-hint">Двигай картинку пальцем или мышкой, масштаб — ползунком или колесом. В ленте, рейтинге и комментариях аватар всегда маленький квадрат.</p>` : ""}`;
      };
      q("#v6Ava").addEventListener("click", e => { if (e.target.closest("[data-avbr]")){ cfg.shape = "square"; cfg.box = {...AVA_BOX}; draw(); return; }
        const b = e.target.closest("[data-shp]"); if (!b) return; cfg.shape = b.dataset.shp;
        if (cfg.shape !== "free") cfg.box = {...AVA_BOX, ...(cfg.shape === "portrait" ? {h: 176} : {}), r: {square: 6, round: 22, circle: 50, portrait: 6}[cfg.shape]}; draw(); });
      // 7.29: ручки размера и скругления
      let hd = null;
      q("#v6Ava").addEventListener("pointerdown", e => { const h = e.target.closest("[data-avh]"); if (!h) return; e.preventDefault(); e.stopPropagation();
        hd = {k: h.dataset.avh, x: e.clientX, y: e.clientY, b: {...cfg.box}}; try { h.setPointerCapture(e.pointerId); } catch(_){ /* ожидаемо: указатель уже отпущен */ } q("#avBox").classList.add("on"); }, true);
      q("#v6Ava").addEventListener("pointermove", e => { if (!hd) return; const b = cfg.box, dx = e.clientX - hd.x, dy = e.clientY - hd.y;
        if (hd.k === "size"){ if (e.shiftKey){ const k = Math.max((hd.b.w + dx) / hd.b.w, (hd.b.h + dy) / hd.b.h); b.w = hd.b.w * k; b.h = hd.b.h * k; } else { b.w = hd.b.w + dx; b.h = hd.b.h + dy; } }
        else b.r = hd.b.r + (dy - dx) / 2;
        b.w = Math.round(Math.max(80, Math.min(240, b.w))); b.h = Math.round(Math.max(80, Math.min(300, b.h))); b.r = Math.round(Math.max(0, Math.min(50, b.r)));
        cfg.shape = "free"; const el = q("#avBox"); el.style.width = b.w + "px"; el.style.height = b.h + "px"; el.style.borderRadius = b.r + "%";
        q("#avBoxN").textContent = `${b.w}×${b.h} · скругление ${b.r}%`; q("#v6Ava").querySelectorAll("[data-shp]").forEach(x => x.setAttribute("aria-pressed", x.dataset.shp === "free")); });
      const hEnd = () => { if (!hd) return; hd = null; draw(); };
      q("#v6Ava").addEventListener("pointerup", hEnd); q("#v6Ava").addEventListener("pointercancel", hEnd);
      q("#v6Ava").addEventListener("input", e => { const z = e.target.closest("[data-zoom]"); if (!z) return; const k = z.dataset.zoom; cfg[k].s = +z.value; if (k === "sm") smMoved = true; const im = q(`[data-crop="${k}"] img`); if (im){ im.style.cssText = posStyle(cfg[k]); im.dataset.css = im.dataset.scss = posStyle(cfg[k]); } if (k === "big"){ const pv = q("#avPrev img"); if (pv) pv.style.cssText = posStyle(cfg[k]); } });
      let drag = null;
      q("#v6Ava").addEventListener("pointerdown", e => { if (hd) return; const f = e.target.closest("[data-crop]"); if (!f || f.classList.contains("off")) return; e.preventDefault(); const k = f.dataset.crop; drag = {k, f, x: e.clientX, y: e.clientY, p: {...cfg[k]}}; f.setPointerCapture(e.pointerId); });
      q("#v6Ava").addEventListener("pointermove", e => { if (!drag) return; const r = drag.f.getBoundingClientRect(), c = cfg[drag.k];
        c.x = Math.max(0, Math.min(100, drag.p.x - (e.clientX - drag.x) / r.width * 100 / c.s * 1.6)); c.y = Math.max(0, Math.min(100, drag.p.y - (e.clientY - drag.y) / r.height * 100 / c.s * 1.6));
        if (drag.k === "sm") smMoved = true; const im = drag.f.querySelector("img"); if (im) im.style.cssText = posStyle(c); });
      q("#v6Ava").addEventListener("pointerup", () => { drag = null; });
      // 7.24: колесо мыши — масштаб прямо над картинкой (как у обложек)
      q("#v6Ava").addEventListener("wheel", e => { const f = e.target.closest("[data-crop]"); if (!f || f.classList.contains("off")) return; e.preventDefault(); const k = f.dataset.crop, c = cfg[k];
        c.s = Math.min(3, Math.max(1, +(c.s - e.deltaY * 0.0015).toFixed(3))); if (k === "sm") smMoved = true;
        const im = f.querySelector("img"); if (im) im.style.cssText = posStyle(c); const z = q(`[data-zoom="${k}"]`); if (z) z.value = c.s; }, {passive: false});
      q("#avA").onclick = e => { const b = e.target.closest("[data-a]"); if (!b) return; animal = b.dataset.a || null; cur = null; file = null; draw(); };
      q("#avC").onclick = e => { const b = e.target.closest("[data-c]"); if (!b) return; color = b.dataset.c; draw(); };
      const take = async f => {
        if (!f || !f.type.startsWith("image/")) return;
        let moving = false;
        try { moving = await avaIsAnim(f); } catch(err){ logErr("проверка аватарки", err); }
        if (moving && f.size > 6 * 1024 * 1024){ toast("GIF тяжелее 6 МБ — сожми его, иначе сайт будет тормозить"); return; }
        file = f; fileUrl = URL.createObjectURL(f); anim = moving; animal = null; cfg.big = avaPos(); cfg.sm = avaPos(); smMoved = true; draw(); loadStill();
      };
      q("#avF").onchange = e => { take(e.target.files[0]); e.target.value = ""; };
      pasteTarget = take; bindDrop(q("#avPrev"), take); bindDrop(s.el, take);
      q("#avRm").onclick = () => { cur = null; file = null; animal = null; draw(); };
      q("#avH").onclick = async e => {
        const hist = q("#avH").hist || [], x = e.target.closest("[data-hx]"), b = e.target.closest("[data-hi]");
        if (x){
          const gone = hist[+x.dataset.hx]; if (!gone || !confirm("Убрать эту аватарку из истории?")) return;
          const cosm = {...((MEP && MEP.cosm) || {}), avah: hist.filter(h => avaKey(h) !== avaKey(gone))};
          if (!(await saveProf({cosm}))) return;
          if (!file && cur && avaKey(cur) === avaKey(gone)) cur = null;
          draw(); return;
        }
        const h = b && hist[+b.dataset.hi]; if (!h) return;
        file = null; animal = null; cur = {a: h.a || null, f: h.f || null, g: h.g || null};
        cfg.big = avaPos(h.big); cfg.sm = avaPos(h.sm); smMoved = false; redo = !!(cur.g && (!cur.a || cur.a === cur.g));
        draw(); if (redo) loadStill();
      };
      q("#avNo").onclick = async () => { if (first && !MEP?.ava_color){ await saveProf({ava_color: color}); } s.close(); };
      q("#avOk").onclick = async () => {
        const btn = q("#avOk"); btn.disabled = true; btn.textContent = "Сохраняю…";
        try {
          const st = {avatar: null, avatar_full: null, ava_animal: animal, ava_color: color}, out = {...cfg};
          let gif = null, oldPair = false;
          if (file){
            const base = anim ? (still ? still.blob : await firstFrame(file)) : file;
            st.avatar = await squareUpload(base, cfg.sm, put); st.avatar_full = await fullUpload(base, put);
            if (anim) gif = (await put(file, {type: file.type || "image/gif"})).id;
          } else if (cur){
            gif = cur.g;
            if (gif && redo){
              try {
                const base = still ? still.blob : await firstFrame(await bigBlob(gif));
                st.avatar = await squareUpload(base, cfg.sm, put); st.avatar_full = await fullUpload(base, put);
              } catch(err){ if (!cur.a) throw err; logErr("первый кадр аватарки", err); st.avatar = cur.a; st.avatar_full = cur.f; oldPair = true; } // гифка не скачалась — оставляем прежнее фото
            } else {
              st.avatar = cur.a; st.avatar_full = cur.f;
              if (smMoved && cur.f){ try { st.avatar = await squareUpload(publicUrl(cur.f), cfg.sm, put); } catch(err){ logErr("кадр аватарки", err); toast("Кадр для сайта не обновился — загрузи фото заново"); } }
            }
          }
          if (gif) Object.assign(out, {gif, gp: {...cfg.big}, ...(oldPair ? {} : {one: 1})});
          st.ava_cfg = out.shape === "free" ? out : (({box, ...r}) => r)(out);
          if (draft){ draft.done(st); res(st); s.close(); }
          else if (await saveProf(st)){ toast("Аватар обновлён"); res(st); s.close(); }
        } catch(e){ logErr("аватарка: сохранить", e); toast("Не получилось загрузить фото"); }
        btn.disabled = false; btn.textContent = draft ? "Примерить" : first ? "Готово" : "Сохранить";
      };
      draw(); if (redo) loadStill();
      if (draft && draft.file) take(draft.file);
    });
  }
  async function squareUpload(file, pos, put = (b, o) => assets.upload(b, o)){
    const img = await new Promise((ok, no) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = no; i.src = file instanceof Blob ? URL.createObjectURL(file) : file; });
    const S = 320, c = document.createElement("canvas"); c.width = c.height = S;
    const p = {x: 50, y: 50, s: 1, ...(pos || {})}, iw = img.naturalWidth, ih = img.naturalHeight, k = Math.max(S / iw, S / ih), dw = iw * k, dh = ih * k;
    const ox = (S - dw) * p.x / 100, oy = (S - dh) * p.y / 100, cx = S * p.x / 100, cy = S * p.y / 100, x = c.getContext("2d"); x.imageSmoothingQuality = "high";
    x.drawImage(img, cx + (ox - cx) * p.s, cy + (oy - cy) * p.s, dw * p.s, dh * p.s); // 6.1: кадр, выбранный вручную (как у обложек)
    const blob = await new Promise(ok => c.toBlob(ok, "image/jpeg", .88));
    return (await put(blob, {type: "image/jpeg"})).id;
  }
  // 6.1: большая копия аватарки для профиля (до 1200 px по длинной стороне)
  async function fullUpload(file, put = (b, o) => assets.upload(b, o)){
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(file); });
    const k = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise(ok => c.toBlob(ok, "image/jpeg", .9));
    return (await put(blob, {type: "image/jpeg"})).id;
  }
  // ---- 7.26: свои действия, убранные из ленты (profiles.cosm.fhide). Прячется только строчка в ленте: игра, пост, оценка остаются
  const FH_MAX = 300;
  const fhList = c => c && Array.isArray(c.fhide) ? c.fhide : [];
  // ключ действия: правка обложки или оценки его не меняет, а новый статус, дата или серия — это уже новое действие
  function actKey(e){
    if (e.soc || e.slop) return `${e.soc ? "s|" + e.ref : "l|" + e.slop}|${new Date(e.ts).toISOString()}`;
    if (e.rd) return `r|${e.rd.id}|${e.rd.status || ""}|${e.rd.doneAt || ""}`;
    const it = e.it; if (!it) return `j|${e.uid}`;
    return `i|${it.id}|${it.status || ""}|${String(it.finishedAt || it.date || "").slice(0, 10)}|${!isGame(it) && it.status === "playing" ? +it.epWatched || 0 : ""}`;
  }
  const fhOf = uid => { const p = FR && FR.profiles.find(x => x.user_id === uid), a = fhList(p && p.cosm); return ME && uid === ME.id ? [...a, ...fhList(MEP && MEP.cosm)] : a; };
  // возвращает проверку «показывать ли действие»; наборы считаются один раз на отрисовку
  function actShown(){ const c = new Map(); return (uid, e) => { let s = c.get(uid); if (!s) c.set(uid, s = new Set(fhOf(uid))); return !s.size || !s.has(actKey(e)); }; }
  const actHide = key => saveProf({cosm: {...((MEP && MEP.cosm) || {}), fhide: [...new Set([...fhOf(ME.id), key])].slice(-FH_MAX)}});
  async function saveProf(patch){
    patch = avaKeep(patch);
    // оформление пишется целиком — не затираем то, что убрали из ленты с другого устройства
    if (patch.cosm){ const {data} = await SB.from("profiles").select("cosm").eq("user_id", ME.id).maybeSingle();
      const all = [...new Set([...fhList(data && data.cosm), ...fhOf(ME.id), ...fhList(patch.cosm)])].slice(-FH_MAX);
      if (all.length) patch = {...patch, cosm: {...patch.cosm, fhide: all}}; }
    const row = {user_id: ME.id, nick: NICK, ...patch};
    let {error} = await SB.from("profiles").upsert(row);
    if (error && /avatar_full|ava_cfg|cosm/.test(error.message || "")){ const onlyCosm = Object.keys(patch).every(k => k === "cosm"); ["avatar_full", "ava_cfg", "cosm"].forEach(k => { delete row[k]; delete patch[k]; });
      if (onlyCosm){ toast("Оформление заработает после обновления базы — напиши админу"); return false; }
      ({error} = await SB.from("profiles").upsert(row)); if (!error) toast("Сохранено, а новые настройки заработают после обновления базы"); }
    if (error){ toast("Не сохранилось: " + error.message); return false; }
    MEP = {...(MEP || {}), ...patch};
    if (FR){ const p = FR.profiles.find(x => x.user_id === ME.id); if (p) Object.assign(p, patch); else FR.profiles.push(row); }
    render(); return true;
  }
  const normT = t => String(t || "").toLowerCase().replace(/[™®©]/g, "").replace(/\b(the|game of the year|goty|definitive|remastered|remaster|deluxe|complete|enhanced|ultimate|director'?s cut|final cut|edition)\b/g, " ").replace(/(^|[^\p{L}])(издание|издания|изд)(?=[^\p{L}]|$)/gu, " ").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const frKeys = it => { const p = isGame(it) ? "g|" : "k|", out = [p + normT(it.title)]; if (it.originalTitle) out.push(p + normT(it.originalTitle)); if (it.steamId) out.push("g|s:" + it.steamId); if (it.kpId) out.push("k|kp:" + it.kpId); return [...new Set(out.filter(k => k.length > 2))]; };
  const frKey = it => frKeys(it)[0];
  const sameIt = (a, b) => { const kb = frKeys(b); return frKeys(a).some(k => kb.includes(k)); };
  const frNick = uid => { const p = FR && FR.profiles.find(x => x.user_id === uid); return p ? p.nick : "кто-то"; };
  async function loadFriends(force){
    if (!SB || !ME) return null;
    if (FR && !force && Date.now() - FR.at < 60000) return FR;
    if (frLoading) return frLoading;
    frLoading = (async () => {
      try {
        let [pr, it, rd, sc, tq] = await Promise.all([fetchAll(() => SB.from("profiles").select(PF_COLS_FULL), ["user_id"]), frItemsQuery(), fetchAll(() => SB.from("reads").select("id,user_id,data,updated_at"), ["user_id", "id"]), fetchAll(() => SB.from("showcases").select("*"), ["id"]), fetchAll(() => SB.from("tierlists").select("*").order("updated_at", {ascending: false}), ["id"])]);
        if (pr.error) pr = await fetchAll(() => SB.from("profiles").select(PF_COLS), ["user_id"]);
        if (pr.error) pr = await fetchAll(() => SB.from("profiles").select("user_id,nick,avatar,ava_animal,ava_color,birthday,created_at"), ["user_id"]);
        if (pr.error) throw pr.error; if (it.error) throw it.error;
        const lite = !!it.lite, full = FR && FR.full ? FR.full : new Set(); if (FR && FR.full && lite) full.clear();
        FR = {at: Date.now(), full, profiles: pr.data || [], items: (it.data || []).map(r => ({...(r.data || {}), id: r.id, uid: r.user_id, _upd: rowUpd(r), ...(lite ? {_lite: 1} : {})})), reads: rd && !rd.error ? (rd.data || []).map(r => ({...(r.data || {}), id: r.id, uid: r.user_id, _upd: r.updated_at})) : [], showcases: sc && !sc.error ? (sc.data || []).map(x => ({...x, entries: Array.isArray(x.entries) ? x.entries : []})) : [], tierlists: tq && !tq.error ? (tq.data || []).map(x => ({...x, tiers: Array.isArray(x.tiers) ? x.tiers : [], pool: Array.isArray(x.pool) ? x.pool : []})) : []};
        if (FV){ items = frItems(FV); frFull(FV).then(ok => { if (ok) render(); }); }
      } catch(e){ logErr("загрузка друзей", e); if (force || !FR) toast("Не получилось загрузить друзей: " + (e.message || e)); if (!FR) FR = {at: Date.now(), profiles: [], items: [], failed: true}; }
      frLoading = null; render(); return FR;
    })();
    return frLoading;
  }
  // 7.29: записи друзей грузятся без длинных описаний (так в разы меньше данных и сайт открывается быстрее);
  // полные записи человека догружаются, когда открываешь его полку или карточку. Пока в базе нет новой функции — грузим как раньше.
  let FR_LITE_OFF = false;
  async function frItemsQuery(){
    if (!FR_LITE_OFF){
      const r = await fetchAll(() => SB.rpc("public_items_lite"), ["user_id", "id"]);
      if (!r.error){ r.lite = true; return r; }
      if (/public_items_lite|PGRST202|42883|schema cache|not find/i.test((r.error.message || "") + (r.error.code || ""))) FR_LITE_OFF = true; else logErr("записи друзей (лёгкие)", r.error);
    }
    return fetchAll(() => SB.rpc("public_items"), ["user_id", "id"]);
  }
  const frFullP = new Map();
  function frFull(uid){
    if (!FR || !uid || FR_LITE_OFF || !FR.full || FR.full.has(uid) || !FR.items.some(i => i.uid === uid && i._lite)) return Promise.resolve(false);
    if (frFullP.has(uid)) return frFullP.get(uid);
    const p = (async () => {
      const r = await fetchAll(() => SB.rpc("public_items_of", {p_uid: uid}), ["id"]);
      frFullP.delete(uid);
      if (r.error){ if (/public_items_of|PGRST202|42883/i.test((r.error.message || "") + (r.error.code || ""))) FR_LITE_OFF = true; else logErr("полные записи друга", r.error); return false; }
      const by = new Map((r.data || []).map(x => [x.id, x]));
      FR.items = FR.items.map(i => { if (i.uid !== uid) return i; const x = by.get(i.id); return x ? {...(x.data || {}), id: x.id, uid: x.user_id, _upd: rowUpd(x)} : i; });
      FR.full.add(uid); if (FV === uid) items = frItems(uid);
      return true;
    })();
    frFullP.set(uid, p); return p;
  }
  const frItems = uid => FR ? FR.items.filter(i => i.uid === uid) : [];
  const myKeys = () => { const s = new Set(); MYITEMS.forEach(i => frKeys(i).forEach(k => s.add(k))); s.hasIt = it => frKeys(it).some(k => s.has(k)); return s; };
  function compat(uid){
    const mine = new Map(); MYITEMS.filter(inLib).filter(i => typeof i.rating === "number").forEach(i => frKeys(i).forEach(k => { if (!mine.has(k)) mine.set(k, i); }));
    const hit = f => { const k = frKeys(f).find(x => mine.has(x)); return k ? mine.get(k) : null; };
    const common = frItems(uid).filter(inLib).filter(i => typeof i.rating === "number" && hit(i))
      .map(f => { const m = hit(f); return {f, m, d: Math.abs(f.rating - m.rating)}; });
    const pct = common.length >= 2 ? Math.max(0, Math.round(100 - common.reduce((s, c) => s + c.d, 0) / common.length * 12)) : null;
    return {common, pct};
  }
  const pctCls = p => p == null ? "" : p >= 75 ? "hi" : p >= 50 ? "mid" : "lo";
  function feedEvents(uid){
    const ev = [];
    for (const it of FR ? FR.items : []){
      if (it.uid === ME.id || (uid && it.uid !== uid)) continue;
      const add = (d, verb) => { if (d) ev.push({it, d: String(d).slice(0, 10), verb}); };
      if (isGame(it)){
        const s = gStatus(it.status);
        if (it.status === "future") add(it.createdAt, "хочет поиграть в");
        else if (it.status === "soon") add(it.createdAt, "ждёт релиз");
        else if (s === "done") add(it.finishedAt || it.date, "прошёл");
        else if (s === "dropped") add(it.finishedAt || it.date, "дропнул");
        else if (s === "endless") add(it.date || it.createdAt, "залип в");
        else add(it.date || it.createdAt, "начал играть в");
      } else {
        if (it.status === "future") add(it.createdAt, "хочет посмотреть");
        else if (it.status === "soon") add(it.createdAt, "ждёт премьеру");
        else if (it.status === "done" || it.status === "played") add(it.date || it.updatedAt, "посмотрел");
        else if (it.status === "dropped") add(it.updatedAt || it._upd, "бросил");
        else if (it.status === "paused") add(it.updatedAt || it._upd, "отложил");
        else add(it.date || it.createdAt, "смотрит");
      }
    }
    return ev.sort((a, b) => b.d.localeCompare(a.d));
  }
  const agoTxt = d => { const n = Math.round((parseD(today()) - parseD(d)) / 864e5); return n <= 0 ? "сегодня" : n === 1 ? "вчера" : n < 30 ? `${n} ${plural(n, "день", "дня", "дней")} назад` : fmtDate(d); };
  const feedRow = (e, showNick = true) => {
    const r = typeof e.it.rating === "number" && /прошёл|дропнул|посмотрел|бросил/.test(e.verb) ? `<span class="r ${rateCls(e.it.rating)}">${num1(e.it.rating)}</span>` : "";
    return `<button class="fd-row" data-fi="${esc(e.it.uid + "/" + e.it.id)}">${posterHTML(e.it, {rate:false, tgt:false, badge:false})}${showNick ? avaHTML(profOf(e.it.uid), "sm") : ""}<span class="t">${showNick ? `<b>${esc(frNick(e.it.uid))}</b> ` : ""}${e.verb} <b>${esc(e.it.title)}</b><small>${agoTxt(e.d)}${isGame(e.it) ? " · игра" : " · " + esc(KTYPES[e.it.type] || "кино")}</small></span>${r}</button>`;
  };

  function fvBanner(kind){
    if (!FV) return "";
    const p = profOf(FV), c = FR ? compat(FV) : {pct: null};
    return `<div class="fv-ban">${avaHTML(p, "md")}<div class="t"><b>Полка ${esc(p.nick || "")}</b><small>${c.pct != null ? `совпадение вкусов ${c.pct}% · ` : ""}только просмотр, нажми на карточку, чтобы взять к себе</small></div>
      <div class="seg"><a href="#fv:${esc(FV)}:games" ${kind === "games" ? 'aria-current="page"' : ""}>Игры</a><a href="#fv:${esc(FV)}:kino" ${kind === "kino" ? 'aria-current="page"' : ""}>Кино</a></div>
      <a class="fv-back" href="#user:${esc(FV)}">‹ Профиль</a></div>`;
  }
  function friendItemSheet(key){
    const [uid, id] = key.split("/");
    if (ME && uid === ME.id && !FV && items.some(i => i.id === id)){ openItem(id); return; } // своя запись из ленты — открываем как свою
    const it = FR && FR.items.find(i => i.uid === uid && i.id === id); if (!it) return;
    if (it._lite && !FR_LITE_OFF){ frFull(uid).then(ok => { if (ok) friendItemSheet(key); else friendItemSheet2(it, uid); }); return; }
    friendItemSheet2(it, uid);
  }
  function friendItemSheet2(it, uid){
    const g = isGame(it), have = myKeys().hasIt(it);
    const st = isFuture(it) ? "На будущее" : isSoon(it) ? (g ? "Ждёт релиз" : "Ждёт премьеру") : g ? GSTATUS[gStatus(it.status)] : kLab(it).l;
    const dates = [it.date && !isFuture(it) ? `начал ${fmtDate(it.date)}` : "", it.finishedAt ? `закончил ${fmtDate(it.finishedAt)}` : "", it.releaseDate ? `выход ${relLabel(it)}` : (it.release ? `выход ${it.release}` : "")].filter(Boolean).join(" · ");
    const s = openSheet(`<div class="qa-top"><div class="fi-pc">${posterHTML(it, {tgt:false})}<button type="button" class="ib fi-open" id="fiOpen">Открыть карточку</button></div><div><h3>${esc(it.title)}</h3>
        <p class="sub">${esc([g ? "Игра" : KTYPES[it.type], it.year, genres(it).slice(0, 3).join(", ")].filter(Boolean).join(" · "))}</p>
        <p class="sub" style="margin-top:8px">${avaHTML(profOf(uid), "xs")} <b style="color:inherit">${esc(frNick(uid))}</b>: ${esc(st)}${typeof it.rating === "number" ? ` · оценка <b style="color:inherit">${num1(it.rating)}</b>` : ""}${it.tier ? ` · тир ${esc(it.tier)}` : ""}</p>
        ${dates ? `<p class="sub" style="margin-top:4px">${esc(dates)}</p>` : ""}
        </div></div>
      <div style="margin-top:14px">${whoHTML(it)}</div>
      ${it.desc ? `<p class="sub" style="margin:14px 0 0;max-height:150px;overflow:auto;white-space:pre-line">${esc(it.desc.slice(0, 900))}</p>` : ""}
      ${have ? `<div class="acts" style="margin-top:16px"><button class="ib full" disabled>Уже есть у тебя</button></div>`
        : isSoon(it) ? `<div class="acts" style="margin-top:16px"><button class="ib blue full" data-take="soon">Жду вместе</button></div>`
        : `<div class="av-lb" id="fiTakeLb" style="margin-top:16px">Взять к себе как</div><div class="fi-take">${(g ? [["done", "Прошёл", ICON.medal], ["old", "Играл давно", ICON.medal], ["playing", "Играю", ICON.pad], ["dropped", "Дропнул", ICON.blood], ["future", "Буду проходить", ICON.clock]] : [["done", "Посмотрел сейчас", ICON.film], ["old", "Смотрел давно", ICON.film], ...(isSerT(it.type) ? [["playing", "Смотрю", ICON.kino]] : []), ["future", "Буду смотреть", ICON.clock]]).map(([k, l, ic]) => `<button class="fi-t ${k}" data-take="${k}">${ic}<span>${l}</span></button>`).join("")}</div>
        <div class="fi-drop" id="fiDrop" hidden><label class="f">Почему дропнул <small style="text-transform:none;letter-spacing:0;opacity:.7">по желанию</small><textarea class="in" id="fiDR" rows="2" maxlength="300" placeholder="Надоел гринд, сломался сюжет…"></textarea></label><div class="acts"><button class="ib red" data-take="dropped!">Дропнул</button><button class="ib" id="fiDN">Отмена</button></div></div>
        ${g ? "" : `<div id="fiRateBox" style="margin-top:16px" hidden><div class="av-lb" id="fiRateLb"></div><div id="fiRateW"></div><div class="acts" style="margin-top:14px"><button class="ib blue" id="fiRateOk">Добавить к себе</button><button class="ib" id="fiRateNo">Отмена</button></div></div>`}`}`);
    s.el.querySelector(".qa-top .poster").classList.add("qa-poster");
    s.el.querySelector("#fiOpen").onclick = () => openCardFrom(uid, it);
    s.el.querySelector(".qa-poster").addEventListener("click", e => { if (!e.target.closest(".ln,a,button")) openCardFrom(uid, it); });
    const fdN = s.el.querySelector("#fiDN"); if (fdN) fdN.onclick = () => { s.el.querySelector("#fiDrop").hidden = true; s.el.querySelector(".fi-take").hidden = false; };
    // 7.23: кино «посмотрел / смотрел давно» — сразу шкала оценки, та же, что на странице фильма
    let rateMode = "";
    const rBox = s.el.querySelector("#fiRateBox");
    if (rBox){
      rBox.querySelector("#fiRateNo").onclick = () => { rBox.hidden = true; s.el.querySelector(".fi-take").hidden = s.el.querySelector("#fiTakeLb").hidden = false; };
      rBox.querySelector("#fiRateOk").onclick = async e => {
        const b = e.currentTarget; b.disabled = true;
        if (await takeFromFriend(it, rateMode, null, wheelVal("fiRate"))) s.close(); else b.disabled = false; };
    }
    s.el.querySelectorAll("[data-take]").forEach(b => b.onclick = async () => {
      if (rBox && (b.dataset.take === "done" || b.dataset.take === "old")){
        rateMode = b.dataset.take; s.el.querySelector(".fi-take").hidden = s.el.querySelector("#fiTakeLb").hidden = true; rBox.hidden = false;
        rBox.querySelector("#fiRateLb").textContent = (rateMode === "old" ? "Смотрел давно" : "Посмотрел сейчас") + " — твоя оценка";
        rBox.querySelector("#fiRateW").innerHTML = wheelHTML("fiRate", null); wireWheel("fiRate"); return; }
      if (b.dataset.take === "dropped"){ s.el.querySelector(".fi-take").hidden = true; s.el.querySelector("#fiDrop").hidden = false; setTimeout(() => s.el.querySelector("#fiDR").focus(), 30); return; }
      s.el.querySelectorAll("[data-take]").forEach(x => x.disabled = true); b.classList.add("busy");
      const mode = b.dataset.take === "dropped!" ? "dropped" : b.dataset.take, reason = mode === "dropped" ? s.el.querySelector("#fiDR").value.trim() : "";
      const id = await takeFromFriend(it, mode, reason); if (id){ s.close(); if (b.dataset.take === "done" || b.dataset.take === "old") setTimeout(() => { if (!FV) openItem(id); else toast("Оценку поставишь в своей карточке"); }, 120); } else s.el.querySelectorAll("[data-take]").forEach(x => x.disabled = false); });
  }
  // 7.24: из мини-окна — на полную карточку. Есть у тебя — своя, нет — карточка друга (только просмотр), «Назад» вернёт туда, где был
  function openCardFrom(uid, it){
    const mine = MYITEMS.find(x => sameIt(x, it)), kind = isGame(it) ? "games" : "kino", id = mine ? mine.id : it.id;
    const hash = mine ? (FV ? "#" + kind : "") : (FV === uid ? "" : `#fv:${uid}:${kind}`);
    sheets.slice().forEach(x => x.close());
    if (!hash){ openFull(id); return; }
    window.addEventListener("hashchange", () => { openFull(id); cardBack = location.hash; }, {once: true});
    location.hash = hash;
  }
  async function takeFromFriend(it, mode, reason, rating){
    if (!db) return false;
    if (myKeys().hasIt(it)){ toast("Уже есть у тебя"); return false; }
    const keep = ["title", "type", "genre", "desc", "year", "release", "coverPos", "epTotal", "seasons", "seasonEps", "originalTitle", "director", "country", "duration", "steamId", "kpId"];
    const soon = isSoon(it) && it.releaseDate;
    const old = mode === "old"; if (old) mode = "done";
    const st = soon ? "soon" : mode === "done" ? "done" : mode === "playing" ? "playing" : mode === "dropped" && isGame(it) ? "dropped" : "future";
    const body = {status: st, createdAt: now(), updatedAt: now(), via: "friend:" + frNick(it.uid)};
    if (st === "done" || st === "dropped"){ if (isGame(it)) body.addedDone = true;
      if (old) body.noDate = true; else { body.date = today(); if (isGame(it)) body.finishedAt = today(); } }
    if (st === "dropped") body.dropReason = reason || null;
    if (rating != null) body.rating = rating;
    if (st === "playing") body.date = today();
    if (soon){ body.releaseDate = it.releaseDate; if (it.releasePrec) body.releasePrec = it.releasePrec; }
    keep.forEach(k => { if (it[k] != null) body[k] = it[k]; });
    if (it.cover && assets){
      try { const r = await fetch(publicUrl(it.cover)); if (!r.ok) throw 0; const bl = await r.blob(); body.cover = (await assets.upload(bl, {type: bl.type || "image/jpeg"})).id; } catch(e){ delete body.coverPos; }
    }
    try { const {id} = await db.collection("items").add(body); toast(soon ? `${it.title} — ждёшь вместе` : st === "done" ? `${it.title} — ${isGame(it) ? "в пройденных" : "в просмотренных"}${rating != null ? `, оценка ${num1(rating)}` : ""}` : st === "dropped" ? `${it.title} — в дропе` : st === "playing" ? `${it.title} — ${isGame(it) ? "играешь" : "смотришь"}` : `${it.title} — в «${isGame(it) ? "Список желаемого" : "На будущее"}»`); return id; } catch(e){ toast("Не сохранилось"); return false; }
  }

  function coopRoulette(kind){
    const p = FR && FR.profiles.find(x => x.user_id === viewUid); if (!p) return;
    const g = kind === "games", pick = list => list.filter(i => (g ? isGame(i) : !isGame(i)) && isFuture(i));
    const mineL = pick(MYITEMS), theirL = pick(frItems(p.user_id)), tk = new Set(theirL.flatMap(frKeys));
    const both = mineL.filter(i => frKeys(i).some(k => tk.has(k))).map(i => ({it: i, who: "оба хотите", uids: [ME.id, p.user_id]}));
    const pool = both.length ? both : [...mineL.map(i => ({it: i, who: "из твоего списка", uids: [ME.id]})), ...theirL.map(i => ({it: i, who: `из списка ${p.nick}`, uids: [p.user_id]}))];
    const title = g ? "Во что поиграть вместе" : "Что посмотреть вместе";
    if (!pool.length){ openSheet(`<h3>${title}</h3><p class="sub">У вас обоих пусто в «${g ? "Список желаемого" : "На будущее"}»${g ? "" : " для кино"}. Добавьте что-нибудь, и будет из чего крутить.</p>`); return; }
    const s = openSheet(`<h3>${title}</h3><div style="display:flex;justify-content:center;margin:4px 0 8px"><span class="ava-stack" style="--av-ring:#1c1c1e">${avaHTML(myProf(), "md")}${avaHTML(p, "md")}</span></div><p class="sub">${both.length ? `Крутим из общего: ${both.length} ${plural(both.length, "позиция", "позиции", "позиций")} есть в «${g ? "Список желаемого" : "На будущее"}» у обоих.` : `Общего нет, крутим из обоих списков: ${pool.length} ${plural(pool.length, "позиция", "позиции", "позиций")}.`}</p>
      <div class="cr-box" id="crBox"><div id="crP"></div><div class="t" id="crT"></div><div class="w" id="crW"></div></div>
      <div class="acts" style="margin-top:14px"><button class="ib blue" id="crGo">Крутить</button><span id="crX"></span></div>`);
    const show = x => { s.el.querySelector("#crP").innerHTML = posterHTML(x.it, {rate:false, tgt:false, badge:false}); s.el.querySelector("#crT").textContent = x.it.title; s.el.querySelector("#crW").innerHTML = `${avaStack(x.uids)} ${esc(x.who)}`; };
    let busy = false;
    const spin = () => {
      if (busy) return; busy = true; const box = s.el.querySelector("#crBox"); box.classList.remove("win"); box.classList.add("spin"); s.el.querySelector("#crX").innerHTML = "";
      const win = pool[Math.floor(Math.random() * pool.length)]; let n = 0; const total = pool.length > 1 ? 22 : 1;
      const step = () => { n++; show(n >= total ? win : pool[Math.floor(Math.random() * pool.length)]);
        if (n < total) setTimeout(step, 40 + n * n * .55); else { box.classList.remove("spin"); box.classList.add("win"); busy = false; s.el.querySelector("#crGo").textContent = "Ещё раз";
          if (win.it.uid && !myKeys().hasIt(win.it)){ s.el.querySelector("#crX").innerHTML = `<button class="ib" id="crTake">Взять к себе</button>`; s.el.querySelector("#crTake").onclick = async e => { e.target.disabled = true; if (await takeFromFriend(win.it)) e.target.textContent = "Добавлено"; else e.target.disabled = false; }; } } };
      step();
    };
    s.el.querySelector("#crGo").onclick = spin; spin();
  }

  // ================= бэкап: записи + картинки в одном zip =================
  const imgIds = it => [it.cover, it.wallpaper, ...(Array.isArray(it.shots) ? it.shots : [])].filter(x => typeof x === "string" && x);
  const MIME = {png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif"};
  const extMime = p => MIME[(p.split(".").pop() || "").toLowerCase()] || "image/png";
  const needZip = async () => { for (let i = 0; i < 50 && !window.JSZip; i++) await new Promise(r => setTimeout(r, 100)); if (!window.JSZip) throw new Error("nozip"); };
  function saveBlob(blob, name){
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
  async function exportZip(onProg){
    await needZip();
    const zip = new JSZip(), ids = [...new Set(MYITEMS.flatMap(imgIds))];
    let done = 0, ok = 0, i = 0;
    const worker = async () => { while (i < ids.length){ const id = ids[i++];
      try { const r = await fetch(publicUrl(id), {cache: "force-cache"}); if (!r.ok) throw 0; zip.file("media/" + id, await r.blob()); ok++; } catch(e){ /* ожидаемо: картинку удалили — бэкап идёт без неё */ }
      done++; onProg && onProg(done, ids.length); } };
    await Promise.all([worker(), worker(), worker(), worker()]);
    zip.file("nexus.json", JSON.stringify({nexus: 2, nick: NICK, exportedAt: now(), items: MYITEMS, theme}, null, 2));
    const blob = await zip.generateAsync({type: "blob", compression: "STORE"});
    saveBlob(blob, `${NICK}-nexus-${today()}.zip`);
    const info = {at: now(), items: MYITEMS.length, files: ok, missing: ids.length - ok};
    lastBackup = info; try { await db.doc("meta/backup").set(info); } catch(e){ logErr("бэкап: отметка", e); }
    return info;
  }
  async function runBackup(btn){
    if (backupBusy || !ME) return; backupBusy = true;
    const label = btn ? btn.textContent : "";
    try {
      const info = await exportZip((d, n) => { if (btn) btn.textContent = `Картинки ${d}/${n}…`; });
      toast(`Бэкап готов: ${info.items} ${plural(info.items, "запись", "записи", "записей")}, ${info.files} ${plural(info.files, "картинка", "картинки", "картинок")}` + (info.missing ? `. Не скачалось: ${info.missing}` : ""));
    } catch(e){ toast(e && e.message === "nozip" ? "Не загрузился модуль архива. Обнови страницу" : "Бэкап не получился"); }
    backupBusy = false; if (btn) btn.textContent = label; if (route === "more") render();
  }
  async function importBackup(f, onProg){
    let j, zip = null;
    if (/\.zip$/i.test(f.name) || /zip/.test(f.type)){ await needZip(); zip = await JSZip.loadAsync(f); const jf = zip.file("nexus.json"); if (!jf) throw 0; j = JSON.parse(await jf.async("string")); }
    else j = JSON.parse(await f.text());
    const list = Array.isArray(j) ? j : j && j.items; if (!Array.isArray(list)) throw 0;
    const k = i => (i.title || "").toLowerCase() + "|" + i.type, have = new Set(MYITEMS.map(k));
    const map = {}, mine = ME.id + "/";
    const remap = async id => {
      if (typeof id !== "string" || !id) return null; if (id in map) return map[id];
      let nid = null; const zf = zip && zip.file("media/" + id);
      if (zf){ try { const type = extMime(id); const b = await zf.async("blob"); nid = (await assets.upload(new Blob([b], {type}), {type})).id; } catch(e){ logErr("бэкап: загрузка картинки", e); } }
      else if (id.startsWith(mine)) nid = id; // картинка ещё лежит на сервере
      return map[id] = nid;
    };
    let n = 0, skip = 0, pics = 0, idx = 0;
    for (const raw of list){
      idx++; onProg && onProg(idx, list.length);
      const {id, ...body} = raw || {}; if (!body.title){ continue; } if (have.has(k(body))){ skip++; continue; }
      if (body.cover){ body.cover = await remap(body.cover); if (body.cover) pics++; else { delete body.cover; delete body.coverPos; } }
      if (body.wallpaper){ body.wallpaper = await remap(body.wallpaper); if (body.wallpaper) pics++; else delete body.wallpaper; }
      if (Array.isArray(body.shots)){ const out = []; for (const sId of body.shots){ const x = await remap(sId); if (x){ out.push(x); pics++; } } body.shots = out; } else delete body.shots;
      await db.collection("items").add(body); have.add(k(body)); n++;
    }
    return {n, skip, pics};
  }
  function backupBanner(){
    if (!ME) return "";
    const at = [lastBackup && lastBackup.at, autoBackup && autoBackup.at].filter(Boolean).sort().pop();
    const days = at ? Math.max(0, Math.floor((Date.now() - Date.parse(at)) / 864e5)) : null;
    const warn = days == null || days >= 30;
    const auto = at && autoBackup && autoBackup.at === at;
    const when = days == null ? "Бэкапа ещё не было" : days === 0 ? "Бэкап сделан сегодня" : `Последний бэкап ${days} ${plural(days, "день", "дня", "дней")} назад`;
    const sub = days == null ? "Скачай архив: записи, обложки, обои и скриншоты в одном файле"
      : warn ? "Давно не сохранялся. Скачай свежий архив, чтобы ничего не потерять"
      : auto ? "Автоматический, на GitHub. Можно скачать и свой архив" : "Записи и картинки сохранены в архив";
    return `<div class="bk${warn ? " warn" : ""}"><span class="bk-ic">${warn ? "!" : "✓"}</span><div class="bk-t"><b>${when}</b><small>${sub}</small></div>
      <button class="ib${warn ? " blue" : ""}" data-backup="1">${backupBusy ? "Собираю…" : "Скачать бэкап"}</button></div>`;
  }

  function profileSheet(){
    const s = openSheet(`<h3>Профиль</h3><p class="sub">${esc(ME.email || "")}</p>
      <div class="acts" style="align-items:center">${avaHTML(myProf(), "md")}<button class="ib" id="pfAva">Аватар</button><button class="ib" id="pfNick" style="flex:1">Ник: <b style="margin-left:6px">${esc(NICK)}</b></button></div>
      <div class="acts" style="margin-top:10px"><button class="ib" id="pfBd" style="flex:1">День рождения: <b style="margin-left:6px">${MEP && MEP.birthday ? bdLabel(MEP.birthday) : "не указан"}</b></button></div>
      <div class="acts" style="margin-top:10px"><button class="ib" data-impopen="all" style="flex:1">Перенести списки: <b style="margin-left:6px">Кинопоиск · MyShows · MangaLib</b></button></div>
      <div class="acts" style="margin-top:10px"><button class="ib" data-worksheet="1" style="flex:1">Рабочий день: <b style="margin-left:6px">${(() => { const W = workCfg(); return W.on ? `${W.start}–${W.end}` : "таймер скрыт"; })()}</b></button></div>
      <div class="av-lb">Фоны разделов</div>
      <div class="sb-grid">${Object.entries(SEC_NAMES).map(([k, l]) => { const c = SECBG && SECBG[k]; return `<button data-secbg="${k}" class="${c && c.img ? "on" : ""}" style="${c && c.img ? `background-image:linear-gradient(rgba(0,0,0,.15),rgba(0,0,0,.55)),url('${publicUrl(c.img)}')` : ""}">${l}</button>`; }).join("")}</div>
      <div class="acts" style="margin-top:12px"><button class="ib" data-theme-open="1">Цвета сайта</button><button class="ib" id="pfPw">Сменить пароль</button></div>
      <div class="av-lb">Бэкап</div>
      <div class="acts" style="margin-top:8px"><button class="ib" id="pfExp">Скачать бэкап</button><label class="ib" for="pfImpF">Загрузить бэкап</label><input type="file" id="pfImpF" accept=".zip,.json,application/zip,application/json" hidden></div>
      <p class="sub" style="margin:12px 0 0">Бэкап — это zip-архив: все записи, обложки, обои и скриншоты. При загрузке записи, которые уже есть на полке, пропускаются. Старые бэкапы .json тоже подходят.</p>
      <div class="acts" style="margin-top:16px"><button class="ib red" id="pfOut">Выйти из аккаунта</button></div>`);
    s.el.querySelector("#pfNick").onclick = () => { s.close(); nickSheet(false); };
    s.el.querySelector("#pfAva").onclick = () => { s.close(); avaSheet(false); };
    s.el.querySelector("#pfPw").onclick = () => { s.close(); passwordSheet(false); };
    s.el.querySelector("#pfBd").onclick = () => { s.close(); bdaySheet(); };
    s.el.querySelectorAll("[data-secbg],[data-theme-open],[data-worksheet],[data-impopen]").forEach(b => b.addEventListener("click", () => s.close()));
    s.el.querySelectorAll("[data-secbg]").forEach(b => bindDrop(b, f => { s.close(); secBgSheet(b.dataset.secbg, f); }));
    s.el.querySelector("#pfExp").onclick = e => runBackup(e.currentTarget);
    s.el.querySelector("#pfImpF").onchange = async e => {
      const f = e.target.files[0]; if (!f) return; const lb = s.el.querySelector('label[for="pfImpF"]');
      try { const r = await importBackup(f, (i, n) => { lb.textContent = `Загружаю ${i}/${n}…`; });
        toast(`Загружено записей: ${r.n}` + (r.pics ? `, картинок: ${r.pics}` : "") + (r.skip ? `. Уже были: ${r.skip}` : "")); s.close();
      } catch(err){ lb.textContent = "Загрузить бэкап"; toast("Не похоже на бэкап NEXUS"); }
    };
    s.el.querySelector("#pfOut").onclick = async () => { await SB.auth.signOut(); try { if (window.caches) await caches.delete("nexus-data"); } catch(e){ logErr("выход: очистка кэша", e); } location.reload(); };
  }

  // ================= хранилище на Supabase =================
  const CFG = window.NEXUS_CONFIG || {};
  // прокси к базе (proxy.js): в России Supabase режут, а сервер Яндекса — нет. Пусто — ходим напрямую.
  const PROXY = String(window.NEXUS_PROXY || "").trim().replace(/\/$/, "");
  const SB_BASE = String(CFG.SUPABASE_URL || "").replace(/\/$/, "");
  let pxDownUntil = 0;
  // прокси выключен вручную (?px=0 — насовсем, ?px=1 — снова включить) или сайт сам ушёл напрямую после неудачной загрузки (до конца вкладки)
  try { const q = /[?&]px=([01])/.exec(location.search); if (q) localStorage.setItem("nexus_px", q[1]); } catch(_){ /* ожидаемо: localStorage закрыт (приватный режим) */ }
  const pxOff = () => { try { return localStorage.getItem("nexus_px") === "0" || sessionStorage.getItem("nexus_px_off") === "1"; } catch(_){ return false; } };
  const pxOn = () => !!PROXY && !pxOff() && Date.now() >= pxDownUntil;
  const viaPx = url => pxOn() && SB_BASE && url.startsWith(SB_BASE + "/") ? PROXY + "?p=" + encodeURIComponent(url.slice(SB_BASE.length)) : url;
  // очередь к прокси: не больше PX_MAX запросов одновременно. Функция Яндекса на всплеске из 20–30 запросов
  // при входе иногда зависала на 10 с на отдельных запросах; по 8 за раз они идут ровно и не теряются.
  const PX_MAX = 8; let pxBusy = 0; const pxQ = [];
  const pxTake = () => pxBusy < PX_MAX ? (pxBusy++, Promise.resolve()) : new Promise(ok => pxQ.push(ok));
  const pxGive = () => { const n = pxQ.shift(); if (n) n(); else pxBusy--; };
  // таймаут одной попытки + сигнал отмены от вызывающего кода
  function pxSignal(outer, ms){
    const c = new AbortController(), t = setTimeout(() => c.abort(new DOMException("timeout", "TimeoutError")), ms);
    if (outer){ if (outer.aborted) c.abort(outer.reason); else outer.addEventListener("abort", () => c.abort(outer.reason), {once: true}); }
    return {signal: c.signal, done: () => clearTimeout(t)};
  }
  const pxSleep = ms => new Promise(ok => setTimeout(ok, ms));
  // для клиента Supabase: всё через прокси. Чтение при зависании или сбое повторяем через прокси (до 3 попыток),
  // и только потом пробуем напрямую. Запись не повторяем, чтобы не создать запись дважды.
  async function pxFetch(input, init){
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (!pxOn() || !url.startsWith(SB_BASE + "/")) return fetch(input, init);
    const outer = init && init.signal;
    const method = String((init && init.method) || (input instanceof Request ? input.method : "GET")).toUpperCase();
    const safe = method === "GET" || method === "HEAD";
    const upload = /\/storage\/v1\/object\//.test(url) && !safe;
    // шлюз Яндекса принимает заголовок Authorization за свой токен и отвечает 403, поэтому токен идёт под другим именем, а функция возвращает его обратно
    const hd = new Headers((init && init.headers) || (input instanceof Request ? input.headers : undefined));
    if (hd.has("authorization")){ hd.set("x-nx-auth", hd.get("authorization")); hd.delete("authorization"); }
    const tries = safe ? 3 : 1;
    let err = null;
    for (let i = 0; i < tries; i++){
      if (i) await pxSleep(400 * i);
      await pxTake();
      const sg = pxSignal(outer, upload ? 60000 : safe ? 7000 : 20000);
      try {
        const r = await fetch(viaPx(url), {...(init || {}), headers: hd, signal: sg.signal});
        if (r.status === 429 || r.status === 502 || r.status === 503 || r.status === 504) throw new Error("прокси ответил " + r.status);
        return r;
      } catch(e){
        if (outer && outer.aborted) throw e;
        err = e;
      } finally { sg.done(); pxGive(); }
    }
    // прокси не ответил — пробуем напрямую (с VPN сработает). «Прокси лежит» запоминаем, только если напрямую сработало,
    // иначе в России без VPN отрежем себе единственный путь
    const sg = pxSignal(outer, 8000);
    try {
      const r = await fetch(input, {...(init || {}), signal: sg.signal});
      pxDownUntil = Date.now() + 60e3; logErr("прокси к базе", err);
      return r;
    } catch(e){
      if (outer && outer.aborted) throw e;
      logErr("прокси к базе (и напрямую не вышло)", err);
      throw err;
    } finally { sg.done(); }
  }
  const publicUrl = path => /^blob:/.test(String(path)) ? String(path) : viaPx(`${SB_BASE}/storage/v1/object/public/media/${String(path).split("/").map(encodeURIComponent).join("/")}`);
  // когда запись меняли по делу: updatedAt внутри записи; время строки в базе — только если его нет
  const rowUpd = r => (r.data && r.data.updatedAt) || r.updated_at;
  function makeBackend(sb, uid){
    const map = new Map(), upd = new Map(), listeners = []; let loaded = false;
    // 7.29: _upd — время правки строки в базе. Друзья считают очки по нему, значит и свои считаем так же, иначе у тебя и у друга выходили разные цифры
    const noUpd = o => { if (o && typeof o === "object" && "_upd" in o){ const {_upd, ...r} = o; return r; } return o; };
    const snap = () => ({metadata: {fromCache: !loaded, hasPendingWrites: false}, docs: [...map].map(([id, d]) => ({id, exists: true, data: () => upd.has(id) ? {...d, _upd: upd.get(id)} : d}))});
    const emit = () => listeners.forEach(f => { try { f(snap()); } catch(e){ console.error(e); } });
    async function loadAll(){
      const rows = []; let from = 0;
      for (;;){ const {data, error} = await sb.from("items").select("id,data,updated_at").eq("user_id", uid).order("id", {ascending: true}).range(from, from + 999); if (error) throw error; rows.push(...data); if (data.length < 1000) break; from += 1000; }
      map.clear(); upd.clear(); rows.forEach(r => { map.set(r.id, noUpd(r.data)); const u = rowUpd(r); if (u) upd.set(r.id, u); }); loaded = true; emit();
    }
    sb.channel("items-" + uid).on("postgres_changes", {event: "*", schema: "public", table: "items", filter: `user_id=eq.${uid}`}, p => {
      if (p.eventType === "DELETE"){ if (p.old && p.old.id){ map.delete(p.old.id); upd.delete(p.old.id); } } else if (p.new && p.new.id){ map.set(p.new.id, noUpd(p.new.data)); const u = rowUpd(p.new); if (u) upd.set(p.new.id, u); }
      emit();
    }).subscribe();
    const metaCache = {}, metaL = {};
    const metaNotify = key => (metaL[key] || []).forEach(fn => fn({exists: metaCache[key] != null, data: () => metaCache[key]}));
    const fail = e => ({code: "unavailable", message: (e && e.message) || String(e)});
    const db = {
      collection(name){
        return {
          onSnapshot(next, err){ listeners.push(next); if (loaded) next(snap()); else loadAll().catch(e => err && err(fail(e))); return () => {}; },
          async add(body){ body = noUpd(body); const id = crypto.randomUUID(), at = new Date().toISOString(); map.set(id, body); upd.set(id, at); emit();
            const {error} = await sb.from("items").insert({id, user_id: uid, data: body});
            if (error){ map.delete(id); emit(); throw fail(error); } return {id}; }
        };
      },
      doc(path){
        const [col, id] = path.split("/");
        if (col === "items") return {
          async get(){ const d = map.get(id); return {id, exists: !!d, data: () => d}; },
          async update(patch){ const cur = map.get(id); if (!cur) throw {code: "invalid_argument", message: "нет записи"};
            // 7.21: тир-лист, закрепы и порядок на полках не присылают updatedAt — время записи не трогаем, иначе лента считает это свежим действием
            const next = noUpd({...cur, ...patch}), at = new Date().toISOString(), was = upd.get(id), edit = "updatedAt" in patch; map.set(id, next); if (edit) upd.set(id, at); emit();
            const {error} = await sb.from("items").update(edit ? {data: next, updated_at: at} : {data: next}).eq("id", id).eq("user_id", uid);
            if (error){ map.set(id, cur); if (was) upd.set(id, was); else upd.delete(id); emit(); throw fail(error); } },
          async delete(){ const cur = map.get(id); map.delete(id); emit();
            const {error} = await sb.from("items").delete().eq("id", id).eq("user_id", uid);
            if (error){ if (cur) map.set(id, cur); emit(); throw fail(error); } }
        };
        const key = id;
        return {
          async get(){ if (!(key in metaCache)){ const {data, error} = await sb.from("meta").select("data").eq("user_id", uid).eq("key", key).maybeSingle(); if (error) throw fail(error); metaCache[key] = data ? data.data : null; }
            return {exists: metaCache[key] != null, data: () => metaCache[key]}; },
          async set(d){ metaCache[key] = d; metaNotify(key); const {error} = await sb.from("meta").upsert({user_id: uid, key, data: d}); if (error) throw fail(error); },
          async delete(){ metaCache[key] = null; metaNotify(key); const {error} = await sb.from("meta").delete().eq("user_id", uid).eq("key", key); if (error) throw fail(error); },
          onSnapshot(fn){ (metaL[key] = metaL[key] || []).push(fn); this.get().then(fn).catch(e => logErr("настройки: " + key, e)); return () => {}; }
        };
      }
    };
    const assets = {
      async upload(blob, opts = {}){
        const type = opts.type || blob.type || "image/png";
        if (blob.size > 20 * 1024 * 1024) throw {code: "too_large"};
        const ext = (type.split("/")[1] || "png").replace("jpeg", "jpg").replace("svg+xml", "svg");
        const path = `${uid}/${crypto.randomUUID()}.${ext}`;
        const {error} = await sb.storage.from("media").upload(path, blob, {contentType: type, cacheControl: "31536000", upsert: false});
        if (error) throw {code: /size|large|exceed/i.test(error.message) ? "too_large" : "upstream_error", message: error.message};
        return {id: path, url: publicUrl(path), sizeBytes: blob.size, contentType: type};
      }
    };
    return {db, assets};
  }

  // ================= вход =================
  function authScreen(msg){
    const el = $("auth"); el.hidden = false; document.body.classList.add("ov-open");
    const invH = /^#(event|watch):/.test(location.hash) ? (location.hash.startsWith("#watch:") ? "Тебя зовут на совместный просмотр." : "Тебя зовут на мероприятие.") : "";
    el.innerHTML = `<div class="au-box"><div class="au-logo">NEXUS</div><p class="au-sub">${invH ? `<b class="au-inv">${invH}</b> Войди или создай аккаунт — и оно сразу откроется.` : "Твоя полка игр и кино. Войди или создай аккаунт."}</p>
      <form id="auF"><label class="f">Почта<input class="in" id="auE" type="email" autocomplete="email" required></label>
        <label class="f">Пароль<span class="pw"><input class="in" id="auP" type="password" autocomplete="current-password" minlength="6" required><button type="button" class="eye" data-eye="auP" aria-label="Показать пароль"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button></span></label>
        <label class="f" id="auP2w" hidden>Повтори пароль<span class="pw"><input class="in" id="auP2" type="password" autocomplete="new-password" minlength="6"><button type="button" class="eye" data-eye="auP2" aria-label="Показать пароль"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button></span></label>
        <p class="au-hint" id="auH"></p>
        <div class="acts"><button class="ib blue" type="submit" id="auIn">Войти</button><button class="ib" type="button" id="auUp">Создать аккаунт</button></div>
        <button type="button" class="au-forgot" id="auFg">Забыли пароль?</button>
        <p class="au-msg" id="auM">${esc(msg || "")}</p></form></div>`;
    const hint = () => { const a = $("auP").value, b = $("auP2").value, out = [];
      if (/[а-яё]/i.test(a)) out.push("В пароле русские буквы. Проверь раскладку");
      if (!$("auP2w").hidden && b) out.push(a === b ? "✓ Пароли совпадают" : "✗ Пароли не совпадают");
      $("auH").textContent = out.join(" · "); $("auH").className = "au-hint" + (out.some(x => x.startsWith("✗") || x.includes("русские")) ? " bad" : b && a === b ? " ok" : ""); };
    $("auP").addEventListener("input", hint); $("auP2").addEventListener("input", hint);
    $("auIn").addEventListener("click", () => { $("auP2w").hidden = true; $("auUp").textContent = "Создать аккаунт"; hint(); });
    const go = async signUp => {
      const email = $("auE").value.trim(), password = $("auP").value;
      if (!email || password.length < 6){ $("auM").textContent = "Почта и пароль от 6 символов"; return; }
      if (signUp && $("auP2w").hidden){ $("auP2w").hidden = false; $("auUp").textContent = "Готово, создать"; $("auM").textContent = "Повтори пароль ещё раз"; $("auP2").focus(); hint(); return; }
      if (signUp && $("auP2").value !== password){ $("auM").textContent = "Пароли не совпадают"; $("auP2").focus(); return; }
      $("auM").textContent = signUp ? "Создаю аккаунт…" : "Вхожу…";
      const r = signUp ? await SB.auth.signUp({email, password}) : await SB.auth.signInWithPassword({email, password});
      if (r.error){ $("auM").textContent = /invalid login/i.test(r.error.message) ? "Неверная почта или пароль" : /already registered/i.test(r.error.message) ? "Такой аккаунт уже есть, жми «Войти»" : r.error.message; return; }
      if (!r.data.session){ $("auM").textContent = "Проверь почту и подтверди адрес, потом войди"; return; }
      el.hidden = true; el.innerHTML = ""; document.body.classList.remove("ov-open");
      start(r.data.session.user);
    };
    $("auF").onsubmit = e => { e.preventDefault(); go(false); };
    $("auUp").onclick = () => go(true);
    $("auFg").onclick = async () => {
      const email = $("auE").value.trim();
      if (!/\S+@\S+\.\S+/.test(email)){ $("auM").textContent = "Впиши почту выше, и я пришлю ссылку для нового пароля"; $("auE").focus(); return; }
      $("auM").textContent = "Отправляю письмо…";
      const {error} = await SB.auth.resetPasswordForEmail(email, {redirectTo: location.origin + location.pathname});
      $("auM").textContent = error ? (/rate|limit|seconds/i.test(error.message) ? "Слишком часто, попробуй через минуту" : "Не отправилось: " + error.message)
        : "Если такой аккаунт есть, на почту придёт письмо со ссылкой. Не пришло (проверь «Спам») — напиши владельцу сайта, он сбросит пароль вручную.";
    };
  }
  const EYE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>', EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.7 0 3.2-.4 4.5-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-eye]"); if (!b) return; e.preventDefault();
    const inp = document.getElementById(b.dataset.eye); if (!inp) return; const show = inp.type === "password"; inp.type = show ? "text" : "password";
    b.innerHTML = show ? EYE_OFF : EYE_SVG; b.setAttribute("aria-label", show ? "Скрыть пароль" : "Показать пароль"); inp.focus(); });
  function passwordSheet(recovery){
    const s = openSheet(`<h3>${recovery ? "Новый пароль" : "Сменить пароль"}</h3><p class="sub">${recovery ? "Придумай новый пароль для входа." : "Новый пароль заработает сразу."} Минимум 6 символов.</p>
      <label class="f">Новый пароль<span class="pw"><input class="in" id="npP" type="password" autocomplete="new-password" minlength="6"><button type="button" class="eye" data-eye="npP" aria-label="Показать пароль">${EYE_SVG}</button></span></label>
      <label class="f">Повтори пароль<span class="pw"><input class="in" id="npP2" type="password" autocomplete="new-password" minlength="6"><button type="button" class="eye" data-eye="npP2" aria-label="Показать пароль">${EYE_SVG}</button></span></label>
      <div class="acts" style="margin-top:12px"><button class="ib blue" id="npOk">Сохранить</button><button class="ib" id="npNo">Отмена</button></div>`);
    const q = x => s.el.querySelector(x); setTimeout(() => q("#npP").focus(), 60);
    q("#npNo").onclick = () => s.close();
    q("#npOk").onclick = async () => { const p = q("#npP").value; if (p.length < 6){ toast("Минимум 6 символов"); return; }
      if (p !== q("#npP2").value){ toast("Пароли не совпадают"); return; } if (/[а-яё]/i.test(p) && !confirm("В пароле русские буквы. Точно так и оставить?")) return;
      q("#npOk").disabled = true; const {error} = await SB.auth.updateUser({password: p}); q("#npOk").disabled = false;
      if (error){ toast("Не получилось: " + error.message); return; } toast("Пароль обновлён"); s.close(); };
  }

  async function start(user){
    ME = user; flushErr();
    SB.rpc("is_nexus_admin").then(r => { IS_ADMIN = !!r && r.data === true; if (IS_ADMIN && (route === "more" || route === "home")) render(); }, e => logErr("проверка админа", e));
    let {data: prof, error: pe} = await SB.from("profiles").select("nick,avatar,ava_animal,ava_color,birthday,pid,bg,bg_m,bg_dim,work,cosm,avatar_full,ava_cfg").eq("user_id", user.id).maybeSingle();
    if (pe) ({data: prof, error: pe} = await SB.from("profiles").select("nick,avatar,ava_animal,ava_color,birthday,pid,bg,bg_m,bg_dim,work").eq("user_id", user.id).maybeSingle());
    if (pe) ({data: prof, error: pe} = await SB.from("profiles").select("nick,avatar,ava_animal,ava_color,birthday,pid,bg,bg_m,bg_dim").eq("user_id", user.id).maybeSingle());
    if (pe) ({data: prof, error: pe} = await SB.from("profiles").select("nick,avatar,ava_animal,ava_color,birthday").eq("user_id", user.id).maybeSingle());
    if (pe && !prof){ netFail(); return; } // база не ответила — это не «новый пользователь», ника не спрашиваем
    if (prof && prof.nick){ setNick(prof.nick); MEP = prof; setTimeout(patchPopup, 1500); setTimeout(askBday, 50); } else { lsSet("nexus_patch_seen", PATCHES[0].v); lsSet("nexus_patch_pop", PATCHES[0].v); await nickSheet(true); MEP = {nick: NICK, ...(nickSheet.bday ? {birthday: nickSheet.bday} : {})}; assets = makeBackend(SB, user.id).assets; await avaSheet(true); }
    const be = makeBackend(SB, user.id); db = be.db; assets = be.assets; canWrite = !FV;
    const timer = setTimeout(netFail, 12000);
    db.doc("meta/theme").onSnapshot(d => { theme = d.exists ? d.data() : null; applyTheme(theme); });
    db.doc("meta/bg").onSnapshot(d => { SECBG = d.exists ? d.data() : null; applySecBg(); });
    Promise.all(["backup", "autobackup"].map(x => db.doc("meta/" + x).get().then(d => d.exists ? d.data() : null).catch(() => null)))
      .then(([b, a]) => { lastBackup = b; autoBackup = a; if (route === "more") render(); });
    document.body.classList.remove("guest-tl"); if (pendingTl) setTimeout(openTlLink, 300);
    // при входе — только главное; остальное сразу, если оно нужно открытому разделу, иначе по очереди через пару секунд
    loadFriends(); loadEvents(); loadNtf(); loadSug(); loadReads().then(() => handleInbox());
    subscribeEvents(); subscribeWall(); subscribeSlop(); subscribePlaces(); subscribeVac(); subscribeNtf(); subscribeBook();
    const NEED = {people: "*", home: ["wall", "vac"], user: ["wall", "vac"], slop: ["slop"], places: ["places"], vacation: ["vac"]};
    const LATER = [["wall", loadWall], ["vac", loadVac], ["slop", loadSlop], ["places", loadPlaces], ["tl", loadTlLikes], ["tlc", loadTlComments]];
    const need = NEED[route] || [];
    const rest = LATER.filter(([k, fn]) => { if (need === "*" || need.includes(k)){ fn(); return false; } return true; });
    setTimeout(async () => { for (const [k, fn] of rest){ try { await fn(); } catch(e){ logErr("фоновая загрузка: " + k, e); } await new Promise(r => setTimeout(r, 300)); } }, 2500);
    db.collection("items").onSnapshot(snap => {
      if (!snap.metadata.fromCache){ clearTimeout(timer); itemsLoaded = true; netOk(); }
      MYITEMS = snap.docs.map(d => ({id: d.id, ...d.data()}));
      if (!FV) items = MYITEMS;
      const firstLoad = !start.loaded; start.loaded = true;
      render(); if (firstLoad) enterAnim(); if (!FV) checkAch();
      if (openId && !$("view").hidden && $("heroPoster") && $("ce").hidden && !sheets.length) openItem(openId);
    }, e => { clearTimeout(timer); netFail(); });
    render();
  }

