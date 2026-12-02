  // ================= 7.18: «Кто смотрел / играл / читал» — один блок во всех карточках =================
  // whoHTML(тайтл, {kind, extra}) возвращает кусок разметки. Свои записи берём с полки, друзей — из FR.
  // Если друзья ещё не загрузились, блок сам дорисуется, когда придут.
  const KW = new Map();
  let kwSeq = 0;
  const KW_ORDER = ["done", "now", "drop", "pause", "want"];
  const KW_LBL = {
    game: {head: "Кто играл", done: "Прошли", now: "Играют", drop: "Дропнули", pause: "Отложили", want: "Хотят"},
    kino: {head: "Кто смотрел", done: "Посмотрели", now: "Смотрят", drop: "Бросили", pause: "Отложили", want: "Хотят"},
    read: {head: "Кто читал", done: "Прочитали", now: "Читают", drop: "Бросили", pause: "Отложили", want: "Хотят"}
  };
  // дата или отметка времени → местный день ГГГГ-ММ-ДД
  const kwDay = v => { if (!v) return ""; const s = String(v); if (s.length <= 10) return s; const d = new Date(s); return isNaN(d) ? "" : localDate(d); };
  const kwDate = d => { if (!d) return ""; const td = today(); if (d === td) return "сегодня"; if (d === addDays(td, -1)) return "вчера";
    const x = parseD(d), s = x.toLocaleDateString("ru-RU", {day: "numeric", month: "short"}).replace(".", "");
    return d.slice(0, 4) === td.slice(0, 4) ? s : `${s} ${d.slice(0, 4)}`; };
  // запись человека → статус, день, пометка, оценка
  function kwEntry(x, kind){
    const upd = x.updatedAt || x._upd;
    let st, day = "", note = "";
    if (kind === "read"){
      const s = rNorm(x.status);
      st = s === "reading" ? "now" : s === "done" ? "done" : s === "dropped" ? "drop" : "want";
      day = st === "done" ? (x.noDate ? "" : x.doneAt || upd) : st === "drop" ? upd : x.createdAt || upd;
      if (st === "now" && +x.chRead) note = `гл. ${+x.chRead}`;
    } else if (isFuture(x) || isSoon(x)){
      st = "want"; day = x.createdAt; if (isSoon(x)) note = "ждёт выход";
    } else if (kind === "game"){
      const s = gStatus(x.status);
      st = s === "done" || s === "youtube" ? "done" : s === "dropped" ? "drop" : "now";
      day = st === "now" ? x.date || x.createdAt : x.noDate ? "" : x.finishedAt || x.date;
      if (s === "youtube") note = "на YouTube"; else if (s === "endless") note = "онлайн-игра";
    } else {
      st = x.status === "dropped" ? "drop" : x.status === "paused" ? "pause" : kNorm(x) === "done" ? "done" : kNorm(x) === "paused" ? "pause" : "now";
      day = st === "done" ? (x.noDate ? "" : x.date) : st === "now" ? x.date || x.createdAt : upd; // дня «бросил» в записи нет — берём последнее изменение
      if (st === "now" && isSerT(x.type)) note = epInfo(x);
    }
    day = kwDay(day);
    let when = kwDate(day);
    if (st === "done" && x.noDate) when = "давно";
    else if (st === "now" && when && when !== "сегодня" && when !== "вчера") when = "с " + when;
    const r = kind === "read" ? x.myRating : x.rating;
    return {st, day, sub: [when, note].filter(Boolean).join(" · "), rating: st !== "want" && typeof r === "number" ? r : null};
  }
  function kwPeople(f, kind, extra){
    const meId = ME ? ME.id : "", by = new Map();
    const put = (uid, x) => { const old = by.get(uid); if (!old || String(x._upd || x.updatedAt || "") > old.ts) by.set(uid, {uid, ts: String(x._upd || x.updatedAt || ""), ...kwEntry(x, kind)}); };
    if (kind === "read"){
      (READS || []).filter(r => rSame(r, f)).forEach(r => put(meId, r));
      ((FR && FR.reads) || []).filter(r => r.uid !== meId && rSame(r, f)).forEach(r => put(r.uid, r));
    } else {
      const hit = i => (kind === "game") === isGame(i) && sameIt(i, f);
      MYITEMS.filter(hit).forEach(i => put(meId, i));
      ((FR && FR.items) || []).filter(i => i.uid !== meId && hit(i)).forEach(i => put(i.uid, i));
    }
    // отметки из СЛОПа — для тех, у кого игры нет на полке
    (extra || []).forEach(e => { if (!by.has(e.uid)) by.set(e.uid, e); });
    return [...by.values()].sort((a, b) => String(b.day).localeCompare(String(a.day)));
  }
  function kwInner({f, kind, extra}){
    const L = KW_LBL[kind], meId = ME ? ME.id : "";
    const wait = !FR || (kind === "read" && !READS);
    const list = kwPeople(f, kind, extra);
    const chip = p => `<span class="kw-c">${avaHTML(profOf(p.uid), "xs")}<span class="kw-t"><b>${esc(p.uid === meId ? "Ты" : profOf(p.uid).nick || "кто-то")}</b>${p.sub ? `<small>${esc(p.sub)}</small>` : ""}</span>${p.rating != null ? `<em class="${rateCls(p.rating)}">${num1(p.rating)}</em>` : ""}</span>`;
    const rows = KW_ORDER.map(k => { const g = list.filter(p => p.st === k); return g.length ? `<div class="kw-row kw-${k}"><span class="kw-l"><i></i>${L[k]}<small>${g.length}</small></span><span class="kw-p">${g.map(chip).join("")}</span></div>` : ""; }).join("");
    const tail = wait ? "Смотрю, кто из своих…" : FR.failed ? "Не получилось загрузить друзей." : !list.some(p => p.uid !== meId) ? "Из друзей пока никто." : "";
    return `<h4>${L.head}</h4>${rows}${tail ? `<p class="kw-no">${tail}</p>` : ""}`;
  }
  function kwRefresh(){
    const alive = new Set();
    document.querySelectorAll("[data-kw]").forEach(el => { const d = KW.get(+el.dataset.kw); if (!d) return; alive.add(+el.dataset.kw); el.innerHTML = kwInner(d); });
    [...KW.keys()].forEach(k => { if (!alive.has(k)) KW.delete(k); });
  }
  function whoHTML(f, {kind, extra} = {}){
    if (!ME || !f || !f.title) return "";
    const d = {f, kind: kind || (isGame(f) ? "game" : "kino"), extra};
    const id = ++kwSeq; KW.set(id, d);
    const redraw = () => { const el = document.querySelector(`[data-kw="${id}"]`); if (el && KW.has(id)) el.innerHTML = kwInner(d); };
    if (!FR){ const p = loadFriends(); if (p && p.then) p.then(redraw); }
    if (d.kind === "read" && !READS) loadReads().then(redraw);
    return `<section class="kw" data-kw="${id}">${kwInner(d)}</section>`;
  }
  // отметки СЛОПа по одной игре: «играем / прошли / дропнули» и «хочу поиграть / жду»
  function kwSlop(g){
    if (!SL) return [];
    const st = slStats(g.id).map(s => ({uid: s.user_id, st: s.status === "playing" ? "now" : s.status === "dropped" ? "drop" : "done", day: kwDay(s.updated_at), sub: [kwDate(kwDay(s.updated_at)), "СЛОП"].filter(Boolean).join(" · "), rating: null}));
    const done = new Set(st.map(s => s.uid)), seen = new Set();
    const want = SL.marks.filter(m => m.game_id === g.id && (m.kind === "want" || m.kind === "wait") && !done.has(m.user_id) && !seen.has(m.user_id) && seen.add(m.user_id))
      .map(m => ({uid: m.user_id, st: "want", day: kwDay(m.created_at), sub: [kwDate(kwDay(m.created_at)), "СЛОП"].filter(Boolean).join(" · "), rating: null}));
    return [...st, ...want];
  }
