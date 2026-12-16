// Смоук-тест NEXUS: открывает сайт в Chrome на подменной базе и проверяет, что ни одна страница не падает с ошибкой.
// Запуск: node tests/smoke.mjs  (нужен пакет playwright; в GitHub Actions ставится автоматически)
import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url"; import {createRequire} from "node:module";
const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let pw; try { pw = require("playwright"); } catch { pw = require(process.env.PW_PATH || "playwright-core"); }
const fs_index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const ORIGIN = "https://nexus.test", BASE = ORIGIN + "/YONNER/";
const MIME = {".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".webp": "image/webp"};
const UID = "00000000-0000-0000-0000-000000000001", FUID = "00000000-0000-0000-0000-000000000002";
const now = new Date().toISOString();
function fixtures(nItemsFriend) {
  const items = []; for (let i = 0; i < nItemsFriend; i++) items.push({id: "f" + i, user_id: FUID, data: {title: "Игра " + i, kind: "game", status: "done", added: now}, updated_at: now});
  return {
    profiles: [{user_id: UID, nick: "TESTER", created_at: now}, {user_id: FUID, nick: "FRIEND", created_at: now}],
    public_items: items, public_items_lite: items.map(x => ({...x, data: {...x.data, desc: undefined}})), public_items_of: items, is_nexus_admin: true,
    // живая лента: всё от друга, свежее
    events: [{id: "e1", owner: FUID, title: "Шашлыки", created_at: now, kind: "meet"}, {id: "e2", owner: FUID, title: "ДР СК", created_at: now, kind: "meet", starts_at: new Date(Date.now() + 3 * 864e5).toISOString()}, {id: "e3", owner: UID, title: "Прошлая встреча", created_at: now, kind: "meet", starts_at: new Date(Date.now() - 5 * 864e5).toISOString()}],
    item_reactions: [{owner: FUID, item_id: "x", user_id: UID, kind: "base", created_at: now}],
    event_members: [{event_id: "e1", user_id: UID, status: "going", updated_at: now}],
    event_posts: [{id: "ep1", event_id: "e1", user_id: FUID, body: "Беру мангал", created_at: now}],
    event_post_likes: [],
    wall_posts: [{id: "w1", user_id: UID, body: "Мой пост", created_at: now}],
    wall_comments: [{id: "wc1", post_id: "w1", user_id: FUID, body: "Годно", created_at: now}],
    wall_reactions: [{post_id: "w1", user_id: FUID, kind: "fire", created_at: now}], wall_comment_likes: [],
    feedback: [{id: "f1", user_id: FUID, body: "Сделайте тёмную тему темнее", created_at: now}],
    feedback_comments: [{id: "fc1", feedback_id: "f1", user_id: FUID, body: "и ещё", created_at: now}], feedback_votes: [], feedback_comment_likes: [],
    slop_games: [{id: "g1", user_id: UID, title: "Lethal Company", created_at: now, genres: [], screenshots: []}],
    slop_plans: [{id: "sp1", game_id: "g1", user_id: FUID, day: "2026-12-01", created_at: now}], slop_plan_members: [], slop_tiers: [{game_id: "g1", tier: 0, updated_by: FUID, updated_at: now}],
    tierlists: [{id: "t1", user_id: UID, title: "Лучшие шутеры", tiers: [], pool: [], created_at: now}], tierlist_likes: [{tierlist_id: "t1", user_id: FUID, created_at: now}],
    places: [{id: "pl1", user_id: FUID, name: "Тамерлан", kind: "bar", created_at: now, menu: []}, {id: "pl2", user_id: UID, name: "Кофе Шоп", kind: "coffee", created_at: now, menu: []}],
    place_visits: [{id: "v1", place_id: "pl1", user_id: FUID, day: "2026-11-01", created_at: now}, {id: "v2", place_id: "pl1", user_id: FUID, day: "2026-11-15", created_at: now}, {id: "v3", place_id: "pl2", user_id: UID, day: "2026-11-10", created_at: now}],
    place_visit_members: [{visit_id: "v1", user_id: FUID}, {visit_id: "v2", user_id: FUID}, {visit_id: "v2", user_id: UID}, {visit_id: "v3", user_id: UID}, {visit_id: "v3", user_id: FUID}],
    place_reviews: [{id: "r1", place_id: "pl1", visit_id: "v1", user_id: FUID, taste: 9, service: 8, vibe: 8, value: 8, alco: 9, price_lvl: 2, back: true, tags: ["Уютно"], comment: "Было топ", created_at: "2026-11-01T10:00:00Z", updated_at: now},
      {id: "r2", place_id: "pl1", visit_id: "v2", user_id: FUID, taste: 4, service: 3, vibe: 6, value: 5, price_lvl: 2, back: false, tags: ["Долго ждали", "Хамят"], comment: "Испортились", created_at: now, updated_at: now},
      {id: "r3", place_id: "pl1", visit_id: "v2", user_id: UID, taste: 9, service: 9, vibe: 9, value: 9, price_lvl: 3, back: true, tags: ["Уютно"], created_at: now, updated_at: now},
      {id: "r4", place_id: "pl2", visit_id: "v3", user_id: FUID, taste: 10, service: 10, vibe: 9, value: 7, price_lvl: 1, back: true, tags: [], created_at: now, updated_at: now}],
    place_dishes: [{id: "d1", place_id: "pl1", user_id: FUID, name: "Крылья", kind: "food", created_at: now}, {id: "d2", place_id: "pl1", user_id: FUID, name: "Борщ", kind: "food", created_at: now}],
    place_dish_rates: [{dish_id: "d1", user_id: FUID, score: 9, updated_at: now}, {dish_id: "d2", user_id: FUID, score: 3, updated_at: now}], place_wants: [], items: [{id: "m1", user_id: UID, data: {title: "Моя игра", kind: "game", status: "playing", added: now}}],
  };
}
const routes = ["#home", "#games", "#games-future", "#kino", "#kino-future", "#read", "#slop", "#places", "#people", "#more", "#calendar", "#events", "#event:e1", "#event:e2", "#vacation", "#patch", "#user:" + FUID];
async function run() {
  const exe = process.env.CHROME_PATH || undefined;
  const browser = await pw.chromium.launch({executablePath: exe, args: ["--no-sandbox"]});
  const fails = [];
  async function page(session, fx, label, opts = {}) {
    const ctx = await browser.newContext({serviceWorkers: "block", ...opts}); const p = await ctx.newPage();
    const errs = []; p.on("pageerror", e => errs.push("pageerror: " + e.message)); p.on("console", m => { if (m.type() === "error" && !/Failed to load resource|net::ERR/.test(m.text())) errs.push("console: " + m.text()); });
    await ctx.route("**/*", async r => {
      const u = new URL(r.request().url());
      // настоящую библиотеку Supabase (своя копия в vendor/ или CDN) подменяем на тестовую базу
      if (/supabase-js|vendor\/supabase\.min\.js/.test(u.pathname)) return r.fulfill({status: 200, contentType: "text/javascript", body: fs.readFileSync(path.join(ROOT, "tests/mock-supabase.js"))});
      if (u.origin === ORIGIN) { let f = decodeURIComponent(u.pathname.replace(/^\/YONNER\//, "")) || "index.html"; const fp = path.join(ROOT, f);
        if (fs.existsSync(fp) && fs.statSync(fp).isFile()) return r.fulfill({status: 200, body: fs.readFileSync(fp), contentType: MIME[path.extname(f)] || "application/octet-stream"});
        return r.fulfill({status: 404, body: ""}); }
      if (/supabase-js/.test(u.pathname)) return r.fulfill({status: 200, contentType: "text/javascript", body: fs.readFileSync(path.join(ROOT, "tests/mock-supabase.js"))});
      return r.fulfill({status: 200, contentType: /\.css/.test(u.pathname) || u.host.includes("fonts") ? "text/css" : "text/javascript", body: ""});
    });
    await p.addInitScript(([s, fx]) => { window.__SESSION = s; window.__FX = fx; try { localStorage.setItem("nexus_patch_seen", "9999"); localStorage.setItem("nexus_patch_pop", "9999"); } catch (e) {} }, [session, fx]);
    await p.goto(BASE + "index.html#games"); await p.waitForTimeout(1500);
    return {p, ctx, errs, label};
  }
  // 1. гость: экран входа
  { const {p, ctx, errs} = await page(null, {}, "guest");
    const authShown = await p.evaluate(() => !document.getElementById("auth").hidden);
    if (!authShown) fails.push("гость: не показан экран входа"); errs.forEach(e => fails.push("гость: " + e)); await ctx.close(); }
  // 2. вошедший: обходим все разделы
  { const sess = {user: {id: UID, email: "t@t.t"}, access_token: "x"};
    const {p, ctx, errs} = await page(sess, fixtures(1500), "user");
    const ver = await p.evaluate(() => NEXUS_VER), want = (/js\/01-core\.js\?v=([^"&]+)/.exec(fs_index) || [])[1];
    if (ver !== want) fails.push(`версия сайта не считалась: ${ver} вместо ${want}`);
    // при входе на полку игр не должно грузиться всё сразу
    const early = await p.evaluate(() => window.__SBLOG.length); console.log("запросов при входе (первые 1.5 с):", early);
    if (early > 30) fails.push(`при входе сразу ${early} запросов — ленивая загрузка не работает`);
    await p.waitForTimeout(4000);
    // realtime: лайк под постом мероприятия вписывается на месте, без перезагрузки таблиц
    const rt = await p.evaluate(async () => { const before = window.__SBLOG.length; const n0 = EV ? EV.likes.length : -1;
      window.__RTEMIT("event_post_likes", {eventType: "INSERT", new: {post_id: "p1", user_id: "u9"}, old: {}});
      await new Promise(r => setTimeout(r, 600)); return {extra: window.__SBLOG.slice(before).filter(x => /^event/.test(x.name)).length, grew: (EV ? EV.likes.length : -1) - n0}; });
    if (rt.extra || rt.grew !== 1) fails.push(`realtime: лайк не вписался на месте (${JSON.stringify(rt)})`);
    // живая лента: комменты, лайки, встречи, заведения, книга жалоб, тир-листы
    const feed = await p.evaluate(async () => { location.hash = "#people"; await new Promise(r => setTimeout(r, 800)); actTab = "feed"; renderPeople(); await new Promise(r => setTimeout(r, 300));
      return FGROUPS.flatMap(g => g.ev).map(e => e.verb + " " + (e.title || "")).join("\n"); });
    for (const w of ["написал на встрече", "прокомментировал твой пост", "написал в книгу жалоб", "запланировал катку", "лайкнул твой тир-лист", "добавил заведение", "оценил", "отреагировал на твой пост", "общий тир-лист"])
      if (!feed.includes(w)) fails.push(`живая лента: нет «${w}»`);
    if (process.env.DEBUG) console.log(feed);
    const jump = await p.evaluate(async () => { const b = document.createElement("button"); b.dataset.actref = "place:pl1"; document.body.appendChild(b); b.click(); b.remove(); await new Promise(r => setTimeout(r, 500)); return location.hash; });
    if (!/place/.test(jump)) fails.push("живая лента: клик по заведению не открыл его (" + jump + ")");
    // заведения 5.4: подсчёт, топы, форма оценки
    const pl = await p.evaluate(async () => { location.hash = "#places"; await new Promise(r => setTimeout(r, 600));
      const out = {score: num1(plScore("pl1")), raw: num1(plRaw("pl1")), few: plFew("pl1"), back: plBack("pl1"), price: plPrice("pl1"), hit: (plHitFlop("pl1").hit || {}).d?.name, flop: (plHitFlop("pl1").flop || {}).d?.name, hist: plHist("pl1", "00000000-0000-0000-0000-000000000002").length};
      plS.view = "top"; renderPlaces(); await new Promise(r => setTimeout(r, 300)); out.top = ($("plTop") || {}).innerText || "";
      plOpenSheet("pl1"); await new Promise(r => setTimeout(r, 400)); const sh = document.querySelector(".pl-sh");
      out.sheet = sh ? sh.innerText : ""; const before = window.__SBLOG.length;
      sh.querySelector('[data-plrate="service:7"]').click(); sh.querySelector('[data-pla="tag"][data-t="Громко"]').click(); sh.querySelector('[data-pla="rsave"]').click(); await new Promise(r => setTimeout(r, 400));
      out.saved = window.__SBLOG.slice(before).some(x => x.name === "place_reviews" && (x.ops.includes("update") || x.ops.includes("insert")));
      const db = sh.querySelector('[data-pldrate="d1:8"]'); if (db){ db.click(); await new Promise(r => setTimeout(r, 300)); out.dish = window.__SBLOG.slice(before).some(x => x.name === "place_dish_rates"); }
      return out; });
    if (process.env.DEBUG) console.log(JSON.stringify({...pl, top: pl.top.slice(0, 600), sheet: pl.sheet.slice(0, 900)}, null, 1));
    if (!pl.saved) fails.push("заведения: оценка не сохранилась");
    if (!pl.dish) fails.push("заведения: оценка блюда не сохранилась");
    if (pl.hit !== "Крылья" || pl.flop !== "Борщ") fails.push("заведения: хит/провал посчитаны неверно");
    if (!/Расхождения/i.test(pl.top) || !/Позорная доска/i.test(pl.top)) fails.push("заведения: нет топов");
    await p.evaluate(() => { document.querySelectorAll(".sh-wrap").forEach(x => x.remove()); plS.view = "map"; });
    // «Кто смотрел / играл»: блок есть в карточке друга и в своей карточке, статусы разложены по рядам
    const who = await p.evaluate(async fid => { const w = ms => new Promise(r => setTimeout(r, ms)), out = {};
      friendItemSheet(fid + "/f1"); await w(700);
      out.friend = (document.querySelector(".sh .kw") || {}).innerText || "";
      document.querySelectorAll(".sh-wrap").forEach(x => x.remove()); sheets.length = 0;
      const box = document.createElement("div"); document.body.appendChild(box);
      box.innerHTML = whoHTML({title: "Игра 2", kind: "game", type: undefined}); out.own = box.innerText; box.remove();
      return out; }, FUID);
    if (!/FRIEND/.test(who.friend) || !/FRIEND/.test(who.own)) fails.push("кто смотрел: нет друга в блоке " + JSON.stringify(who));
    // брошенное не висит на полках «Смотрю» / «Сейчас играю» / «Сейчас читаю», даже если метка «сейчас» осталась
    const shelves = await p.evaluate(() => { const ids = (k, list) => shelfOf(k, list).map(x => x.id).join();
      return {k: ids("know", [{id: "a", type: "series", status: "playing", now: true}, {id: "b", type: "series", status: "dropped", now: true}, {id: "c", type: "anime", status: "dropped", now: true}]),
        g: ids("gnow", [{id: "a", kind: "game", type: "game", status: "playing", now: true}, {id: "b", kind: "game", type: "game", status: "dropped", now: true}]),
        r: ids("rnow", [{id: "a", status: "reading", now: true}, {id: "b", status: "dropped", now: true}])}; });
    for (const [k, v] of Object.entries(shelves)) if (v !== "a") fails.push(`брошенное осталось на полке «сейчас» (${k}: ${v})`);
    for (const r of routes) { await p.evaluate(h => { location.hash = h; }, r); await p.waitForTimeout(400); }
    const fr = await p.evaluate(fid => { try { return typeof frItems === "function" ? frItems(fid).length : -1; } catch (e) { return -2; } }, FUID);
    if (fr !== 1500) fails.push(`полка друга: загружено ${fr} из 1500 записей`);
    const log = await p.evaluate(() => window.__SBLOG.length); console.log("запросов к базе за сессию:", log);
    // журнал ошибок: ошибка уходит в client_errors, окно журнала открывается
    const sent = await p.evaluate(async () => { logErr("тест", new Error("проверка журнала")); await new Promise(r => setTimeout(r, 300)); return window.__SBLOG.some(x => x.name === "client_errors" && x.ops.includes("insert")); });
    if (!sent) fails.push("журнал ошибок: ошибка не отправилась в базу");
    await p.evaluate(() => { location.hash = "#more"; }); await p.waitForTimeout(400);
    const tile = await p.evaluate(async () => { document.querySelector('[data-fold="site"]').click(); await new Promise(r => setTimeout(r, 600)); const b = document.querySelector("[data-errlog]"); if (!b) return false; b.click(); await new Promise(r => setTimeout(r, 400)); return !!document.getElementById("elList"); });
    if (!tile) fails.push("журнал ошибок: нет плитки или окна у владельца");
    // 7.11: оформление из Steam — превью, импорт в шапку (видео), стикер, рамка, вкладка «Из Steam»
    const st = await p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = {};
      window.__FN = {"gallery-import": b => b.action === "preview"
        ? {type: "movie", targets: ["header", "bg"], title: "Тест-видео", animated: true, files: {mp4: "https://x.test/a.mp4", poster: "https://x.test/a.jpg"}}
        : {target: b.target, type: "movie", title: "Тест", path: "u/bg_a." + (b.target === "sticker" ? "png" : "mp4"), poster_path: "u/bg_a.jpg", media: b.target === "sticker" ? "image" : "video", cosmetic_id: b.target === "frame" ? "fr_st_test" : undefined}};
      document.querySelectorAll(".sh-wrap").forEach(x => x.remove()); sheets.length = 0; location.hash = "#home"; await w(600);
      bgSheet("https://backgrounds.gallery/item/730/123-test"); await w(500);
      const sh = document.querySelectorAll(".sh")[document.querySelectorAll(".sh").length - 1];
      out.btns = [...sh.querySelectorAll("[data-bgt]")].map(b => b.dataset.bgt).join(",");
      out.vid = !!sh.querySelector(".bgi-pv video");
      sh.querySelector('[data-bgt="header"]').click(); await w(700);
      out.hdr = MEP && MEP.cosm && MEP.cosm.hdr; out.hdrVideo = !!document.querySelector(".pf-head .d7-hb video");
      out.lib = MEP.cosm.lib && MEP.cosm.lib.bg.length;
      await bgApply({target: "sticker", path: "u/bg_s.png", title: "Стикер", media: "image"}); await w(300);
      out.stk = (MEP.cosm.stk || []).length; out.libS = MEP.cosm.lib.stk.length;
      out.bad = (bgSheet("https://example.com/x"), await w(300), !!document.querySelector(".bgi-err"));
      document.querySelectorAll(".sh-wrap").forEach(x => x.remove()); sheets.length = 0;
      csTab = "steam"; csSheet(); await w(400); out.tut = !!document.querySelector(".bgi-tut");
      document.querySelectorAll(".sh-wrap").forEach(x => x.remove()); sheets.length = 0; csTab = "theme";
      return out; });
    if (st.btns !== "header,bg" || !st.vid) fails.push("импорт из Steam: окно превью без кнопок или видео " + JSON.stringify(st));
    if (!st.hdr || !st.hdr.v || st.hdr.img !== "u/bg_a.mp4" || !st.hdrVideo) fails.push("импорт из Steam: видео не встало в шапку " + JSON.stringify(st));
    if (st.lib !== 1 || st.stk !== 1 || st.libS !== 1) fails.push("импорт из Steam: «Мои фоны/стикеры» не пополнились " + JSON.stringify(st));
    if (!st.bad) fails.push("импорт из Steam: чужая ссылка не отбилась");
    if (!st.tut) fails.push("импорт из Steam: нет туториала во вкладке «Из Steam»");
    // редактор «Оформление»: примерка не пишет в базу, «Отмена» возвращает всё, «Применить» и темы сохраняются
    const ed = await p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = {};
      const q = s => document.querySelector(s), cls = () => q("#aMain .pf").className;
      const writes = () => window.__SBLOG.filter(x => x.name === "profiles" && x.ops.some(o => ["upsert", "update", "insert"].includes(o))).length;
      window.confirm = () => true; location.hash = "#home"; await w(700);
      out.btn = !!q('.pf-head [data-e9open]') && !q('.pf-head [data-cosm]');
      const me = JSON.stringify(MEP), cls0 = cls(), n0 = writes();
      if (!q('.pf-head [data-e9open]')) return out;
      q('.pf-head [data-e9open]').click(); await w(600);
      out.open = !!q("#ed7");
      q('#ed7 [data-e9v="theme"][data-val="goth"]').click(); await w(500);
      out.tried = /v6t-goth/.test(cls());
      q('#ed7 [data-e9="cancel"]').click(); await w(600);
      out.cancel = !q("#ed7") && cls() === cls0 && JSON.stringify(MEP) === me && writes() === n0;
      q('.pf-head [data-e9open]').click(); await w(600);
      q('#ed7 [data-e9v="theme"][data-val="neon"]').click(); await w(500);
      q('#ed7 [data-e9="save"]').click(); await w(400); q("#e9Nm").value = "Тест"; q("#e9Ok").click(); await w(900);
      out.theme = MEP.cosm.saved && MEP.cosm.saved.length === 1 && MEP.cosm.saved[0].look.theme === "neon" && MEP.cosm.theme !== "neon";
      q('#ed7 [data-e9="apply"]').click(); await w(1000);
      out.apply = !q("#ed7") && MEP.cosm.theme === "neon" && MEP.cosm.saved.length === 1;
      return out; });
    for (const [k, t] of [["btn", "нет единой кнопки у владельца"], ["open", "не открылся"], ["tried", "стиль не примерился"], ["cancel", "«Отмена» не вернула профиль"], ["theme", "тема не сохранилась"], ["apply", "«Применить» не сработало"]])
      if (!ed[k]) fails.push("редактор оформления: " + t);
    // окошки: кнопки «Изменить» на самих окошках, свой фон/шрифт/цвет, фон с backgrounds.gallery, сброс и сохранение
    const wn = await p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), q = s => document.querySelector(s), out = {};
      const tap = async (s, ms = 500) => { const el = q(s); if (!el) throw new Error("нет элемента " + s); el.click(); await w(ms); };
      const ev = () => q("#aMain .pf .v6-evn"), title = () => (q("#ed7 .e9-win h4") || {}).textContent;
      document.querySelectorAll(".sh-wrap").forEach(x => x.remove()); sheets.length = 0; location.hash = "#home"; await w(800);
      await tap('.pf-head [data-e9open]', 700);
      out.btns = ["ev", "tasks", "games", "head", "s:gfav"].filter(k => !q(`#aMain [data-e9win="${k}"]`)).join(",");
      await tap('#aMain [data-e9win="ev"]', 700); out.sel = title();
      await tap('#ed7 [data-e9wp="neon"]');
      out.color = ev() && getComputedStyle(ev().querySelector("h3")).color;
      await tap('#ed7 [data-e9wt="text"]');
      const f = q('#ed7 [data-e9s="win.ev.hf"]'); f.value = "Russo One"; f.dispatchEvent(new Event("change", {bubbles: true})); await w(500);
      out.font = getComputedStyle(ev().querySelector("h3")).fontFamily;
      bgSheet("https://backgrounds.gallery/item/730/123-test", {win: "ev", name: "Мероприятия"}); await w(500);
      const sh = [...document.querySelectorAll(".sh")].pop(); out.gal = [...sh.querySelectorAll("[data-bgt]")].map(b => b.dataset.bgt).join(",");
      sh.querySelector("[data-bgt]").click(); await w(900);
      out.galImg = ED7.d.bb.ev && ED7.d.bb.ev.img; out.galVideo = !!q("#aMain .pf .v6-evn.has-bbs > .bb-bg > video");
      const cv = document.createElement("canvas"); cv.width = 400; cv.height = 200;
      await e9BbFile(new File([await new Promise(r => cv.toBlob(r, "image/png"))], "a.png", {type: "image/png"})); await w(500);
      out.file = !!q("#aMain .pf .v6-evn.has-bbs > .bb-bg > i") && !!q('#ed7 [data-e9crop="bb"], #ed7 .e9-win [data-e9t], #ed7 [data-e9r="bb.ev.s"]');
      await tap('#aMain [data-e9win="s:gfav"]', 700); await tap('#ed7 [data-e9wp="gold"]');
      out.sub = !!q('#aMain .pf-box[data-wk="s:gfav"].cw-bd') && !q('#aMain .pf-box[data-wk="s:gdone"].cw');
      await tap('#ed7 [data-e9bb="*"]'); await tap('#ed7 [data-e9wp="term"]');
      out.all = !!q('#aMain .pf-box[data-wk="s:gdone"].cw-bg') && ED7.d.win.ev.bd === "#ff3cc7" && getComputedStyle(ev().querySelector("h3")).color === out.color;
      await tap('#ed7 [data-e9bb="ev"]'); await tap('#ed7 [data-e9do="wall"]');
      out.wall = !ED7.d.win.ev && !!ED7.d.win["*"] && ED7.d.win["*"].bd === "#ff3cc7";
      await tap('#ed7 [data-e9="undo"]'); out.undo = !!ED7.d.win.ev;
      await tap('#ed7 [data-e9bb="*"]'); await tap('#ed7 [data-e9do="wresetall"]');
      out.reset = !q("#aMain .pf .cw") && !q("#aMain .pf .bb-bg");
      await tap('#ed7 [data-e9bb="ev"]'); await tap('#ed7 [data-e9wp="blood"]'); await tap('#ed7 [data-e9="apply"]', 1200);
      out.saved = !!(MEP.cosm.win && MEP.cosm.win.ev && MEP.cosm.grid) && !!q("#aMain .pf .v6-evn.cw-bd") && !q("#aMain .e9-wbtn");
      return out; });
    if (wn.btns) fails.push("окошки: нет кнопки «Изменить» на " + wn.btns);
    for (const [k, ok] of [["sel", wn.sel === "Ближайшие мероприятия"], ["color", wn.color === "rgb(125, 249, 255)"], ["font", /Russo One/.test(wn.font)], ["gal", wn.gal === "bg"], ["galImg", wn.galImg === "u/bg_a.mp4"], ["galVideo", wn.galVideo], ["file", wn.file], ["sub", wn.sub], ["all", wn.all], ["wall", wn.wall], ["undo", wn.undo], ["reset", wn.reset], ["saved", wn.saved]])
      if (!ok) fails.push("окошки: не прошла проверка «" + k + "» " + JSON.stringify(wn));
    errs.forEach(e => fails.push("вошедший: " + e)); await ctx.close(); }
  // 3. друг (не владелец): тот же редактор, но без загрузки своих рамок и стилей; фон раздела — своё окно, а не Steam
  { const sess = {user: {id: UID, email: "t@t.t"}, access_token: "x"};
    const {p, ctx, errs} = await page(sess, {...fixtures(1), is_nexus_admin: false}, "friend");
    await p.evaluate(() => { location.hash = "#home"; }); await p.waitForTimeout(900);
    const fr = await p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), q = s => document.querySelector(s), out = {};
      window.confirm = () => true;
      out.btn = !!q(".pf-head [data-e9open]") && !q(".pf-head [data-cosm]") && !q(".pf-head [data-lyedit]");
      if (!out.btn) return out;
      q(".pf-head [data-e9open]").click(); await w(700);
      q('#ed7 [data-e9shelf="me"]').click(); await w(300); q('#ed7 [data-e9sec="frame"]').click(); await w(300);
      out.noAdmin = !q('#ed7 [data-e9do="fradd"]');
      q('#ed7 [data-e9shelf="look"]').click(); await w(300); q('#ed7 [data-e9sec="box"]').click(); await w(500);
      q('#ed7 [data-e9bb="games"]').click(); await w(500);
      q('#ed7 [data-e9t="bb.games.grad"]').click(); await w(700);
      out.box = !!q('#aMain .ly-b[data-lyk="games"].has-bb > .bb-bg');
      q('#ed7 [data-e9="cancel"]').click(); await w(600);
      out.cancel = !q("#ed7") && !q("#aMain .bb-bg");
      location.hash = "#games"; await w(800); q("#bgBtn").click(); await w(600);
      out.secbg = !!q("#sbP") && !!q("#sbS");
      return out; });
    for (const [k, t] of [["btn", "нет единой кнопки оформления"], ["noAdmin", "видна загрузка своих рамок"], ["box", "фон окошка не примерился"], ["cancel", "«Отмена» не убрала фон окошка"], ["secbg", "кнопка фона раздела открыла не то окно"]])
      if (!fr[k]) fails.push("друг: " + t);
    errs.forEach(e => fails.push("не владелец: " + e)); await ctx.close(); }
  // 4. чужой профиль: настройки окошек друга видны, кнопок редактирования нет
  { const sess = {user: {id: UID, email: "t@t.t"}, access_token: "x"}, fx = fixtures(1);
    fx.profiles[1].cosm = {win: {"*": {bg: "#102030", hc: "#ffcc00"}}, bb: {"*": {grad: true, c1: "#220033", c2: "#003344"}}};
    const {p, ctx, errs} = await page(sess, fx, "look");
    await p.evaluate(h => { location.hash = h; }, "#user:" + FUID); await p.waitForTimeout(1500);
    const v = await p.evaluate(() => ({box: !!document.querySelector("#aMain .pf .pf-box.cw-bg.has-bbs > .bb-bg"), btn: !!document.querySelector("#aMain .e9-wbtn")}));
    if (!v.box || v.btn) fails.push("чужой профиль: окошки друга не оформлены или видны кнопки " + JSON.stringify(v));
    errs.forEach(e => fails.push("чужой профиль: " + e)); await ctx.close(); }
  // 5. лента: тир-лист, закрепы и порядок на полках не выдают старое за свежее
  { const sess = {user: {id: UID, email: "t@t.t"}, access_token: "x"}, fx = fixtures(1), old = "2026-01-05T10:00:00.000Z";
    const stamp = x => ({...x, updated_at: now, data: {...x.data, updatedAt: old, createdAt: old}}); // строку в базе «дёрнули» сегодня, а саму запись не меняли
    fx.items = fx.items.map(stamp); fx.public_items = fx.public_items_lite = fx.public_items_of = fx.public_items.map(stamp);
    const {p, ctx, errs} = await page(sess, fx, "feed");
    await p.evaluate(() => { location.hash = "#people"; }); await p.waitForTimeout(1500);
    const f = await p.evaluate(async () => { const mine = () => MYITEMS.find(i => i.id === "m1")._upd, out = {friend: FR.items.find(i => i.id === "f0")._upd, load: mine()};
      await db.doc("items/m1").update({tier: "A", tierOrder: 1000}); await new Promise(r => setTimeout(r, 300)); out.tier = mine();
      await write("m1", {rating: 8}); await new Promise(r => setTimeout(r, 300)); out.edit = mine(); return out; });
    for (const k of ["friend", "load", "tier"]) if (f[k] !== old) fails.push(`лента: старая запись выглядит свежей (${k}: ${f[k]})`);
    if (!(f.edit > old)) fails.push("лента: настоящая правка не поднялась " + f.edit);
    errs.forEach(e => fails.push("лента: " + e)); await ctx.close(); }
  // 6. фото заведения: кадр, ориентация, форма; при любом масштабе страница не разъезжается
  { const sess = {user: {id: UID, email: "t@t.t"}, access_token: "x"};
    const {p, ctx, errs} = await page(sess, fixtures(1), "frame");
    await p.setViewportSize({width: 390, height: 800});
    await p.evaluate(() => { location.hash = "#places"; }); await p.waitForTimeout(1500);
    await p.evaluate(() => plForm(plById("pl2")));
    await p.setInputFiles("#plfF", path.join(ROOT, "icon-512.png")); await p.waitForTimeout(300);
    const size = () => p.evaluate(() => { const sh = [...document.querySelectorAll(".sh")].pop(), r = sh.querySelector(".plfr").getBoundingClientRect(); return {w: Math.round(r.width), h: Math.round(r.height), over: sh.scrollWidth - sh.clientWidth}; });
    for (const o of ["h", "s", "v"]) for (const s of ["r", "o", "c", "e"]) {
      await p.click(`#plfPh [data-f="o"][data-v="${o}"]`); await p.click(`#plfPh [data-f="sh"][data-v="${s}"]`);
      await p.evaluate(() => { const z = document.querySelector("#plfZ"); z.value = 1; z.dispatchEvent(new Event("input", {bubbles: true})); }); const a = await size();
      await p.evaluate(() => { const z = document.querySelector("#plfZ"); z.value = 3; z.dispatchEvent(new Event("input", {bubbles: true})); }); const b = await size();
      if (a.w !== b.w || a.h !== b.h || b.over > 0) fails.push(`фото заведения: масштаб ломает страницу (${o}.${s}) ${JSON.stringify([a, b])}`);
    }
    await p.locator("#plfP").scrollIntoViewIfNeeded(); const bb = await p.locator("#plfP").boundingBox();
    await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.mouse.move(bb.x + bb.width / 2 + 60, bb.y + bb.height / 2 + 40, {steps: 5}); await p.mouse.up();
    const pos = await p.evaluate(() => document.querySelector("#plfP img").style.objectPosition);
    if (pos === "50% 50%") fails.push("фото заведения: не двигается перетаскиванием");
    const rt = await p.evaluate(() => { const ph = "u/a.jpg#f=v.e.20.80.250", f = plFrame({photo: ph}); return {back: "u/a.jpg" + plFrameStr(f), url: plImg({photo: ph}), old: plFrame({photo: "u/a.jpg"})}; });
    if (rt.back !== "u/a.jpg#f=v.e.20.80.250" || /#|%23/.test(rt.url) || rt.old !== null) fails.push("фото заведения: кадр не читается " + JSON.stringify(rt));
    await p.evaluate(() => { document.querySelectorAll(".sh-wrap").forEach(x => x.remove()); sheets.length = 0; plById("pl2").photo = "u/a.jpg#f=v.e.20.80.300"; const d = document.createElement("div"); d.id = "frT"; d.style.width = "360px"; d.innerHTML = plHero(plById("pl2"), false, [], 8, 2, false); document.body.appendChild(d); });
    const hero = await p.evaluate(() => { const d = document.querySelector("#frT"), r = d.querySelector(".plfr").getBoundingClientRect(); return {w: Math.round(r.width), h: Math.round(r.height), over: d.scrollWidth - d.clientWidth}; });
    if (hero.w !== 270 || hero.h !== 360 || hero.over > 0) fails.push("фото заведения: рамка на странице неверная " + JSON.stringify(hero));
    errs.forEach(e => fails.push("фото заведения: " + e)); await ctx.close(); }
  // 7. лента: крестик только у своих действий, убранное не показывается; календарь на телефоне открывает список дня
  { const sess = {user: {id: UID, email: "t@t.t"}, access_token: "x"}, fx = fixtures(3), d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    fx.profiles[0].birthday = "1995-01-01"; // иначе поверх календаря всплывает вопрос про день рождения
    fx.items = [1, 2, 3].map(n => ({id: "m" + n, user_id: UID, data: {title: "Моя игра " + n, type: "game", status: "playing", date: day, createdAt: now}, updated_at: now}));
    const {p, ctx, errs} = await page(sess, fx, "hide");
    await p.evaluate(() => { location.hash = "#people"; }); await p.waitForTimeout(1500);
    const f = await p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = {}; window.confirm = () => true; actTab = "feed"; feedN = 99; renderPeople(); await w(500);
      const all = () => FGROUPS.flatMap(g => g.ev), mine = () => all().filter(e => e.uid === ME.id).length;
      out.foreign = [...document.querySelectorAll("#aMain [data-fdel]")].length !== mine() - FGROUPS.filter(g => g.uid === ME.id).reduce((a, g) => a + Math.max(0, g.ev.length - 5), 0);
      const b = document.querySelector('#aMain [data-fdel^="i|m2|"]'); if (!b) return {...out, noBtn: true};
      const n0 = mine(), t0 = all().length; b.click(); await w(800);
      out.gone = mine() === n0 - 1 && all().length === t0 - 1 && !all().some(e => e.it && e.it.id === "m2");
      out.kept = MYITEMS.some(i => i.id === "m2"); out.stored = (MEP.cosm.fhide || []).length === 1;
      await saveProf({cosm: {theme: "base"}}); out.merge = (MEP.cosm.fhide || []).length === 1;
      return out; });
    if (f.noBtn || f.foreign || !f.gone || !f.kept || !f.stored || !f.merge) fails.push("лента: удаление своего действия " + JSON.stringify(f));
    errs.forEach(e => fails.push("лента (удаление): " + e)); await ctx.close();
    const m = await page(sess, fx, "phone", {viewport: {width: 390, height: 800}, hasTouch: true, isMobile: true});
    await m.p.evaluate(() => { location.hash = "#calendar"; }); await m.p.waitForTimeout(1500);
    const cell = m.p.locator(`#cGrid .c-day[data-day="${day}"]`); await cell.scrollIntoViewIfNeeded();
    await cell.locator(".c-t").first().tap(); await m.p.waitForTimeout(600);
    const list = await m.p.evaluate(() => ({rows: document.querySelectorAll(".cdl [data-cdl]").length, card: !document.getElementById("view").hidden}));
    if (list.rows < 3 || list.card) fails.push("календарь на телефоне: нажатие на обложку не открыло список дня " + JSON.stringify(list));
    else { if (process.env.SHOT) await m.p.screenshot({path: process.env.SHOT}); await m.p.locator(".cdl [data-cdl]").filter({hasText: "Моя игра 2"}).tap(); await m.p.waitForTimeout(900);
      const card = await m.p.evaluate(() => ({sheet: !!document.querySelector(".cdl"), text: document.body.innerText.includes("Моя игра 2"), open: !document.getElementById("view").hidden || !document.getElementById("ce").hidden || !!document.querySelector(".sh")}));
      if (card.sheet || !card.open) fails.push("календарь на телефоне: из списка не открылась карточка " + JSON.stringify(card)); }
    m.errs.forEach(e => fails.push("календарь на телефоне: " + e)); await m.ctx.close(); }
  await browser.close();
  if (fails.length) { console.error("ПРОВАЛ:\n - " + [...new Set(fails)].join("\n - ")); process.exit(1); }
  console.log("OK: все разделы открылись без ошибок");
}
run().catch(e => { console.error(e); process.exit(1); });
