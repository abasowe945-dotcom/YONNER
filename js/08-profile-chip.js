  // ================= чип профиля и фоны разделов =================
  let SECBG = null;
  const SEC_NAMES = {home: "Главная", games: "Игры", kino: "Кино", read: "Читалка", slop: "СЛОП", calendar: "Календарь", people: "Активность", more: "Ещё"};
  function fillMeSlots(){
    const html = ME ? `<button class="me-chip" data-profile="1" title="Профиль и настройки"><span class="me-avw">${avaHTML(myProf(), "sm")}<i class="e7-avb sm" role="button" tabindex="-1" data-avaedit="1" title="Сменить аватарку" aria-label="Сменить аватарку">${ICON.img}</i></span><span class="nm">${esc(NICK)}</span></button>` : "";
    document.querySelectorAll(".me-slot").forEach(e => { if (e.innerHTML !== html) e.innerHTML = html; });
  }
  function applySecBg(){
    const el = $("secBg"); if (!el) return;
    const tab = (ROUTES[route] || ROUTES.games).tab, pfR = route === "home" || route === "user", c = pfR ? (PF_BG && PF_BG.img ? {img: innerWidth < 760 && PF_BG.m ? PF_BG.m : PF_BG.img, dim: PF_BG.dim, blur: 0} : null) : SECBG && SECBG[tab];
    if (!c || !c.img){ el.hidden = true; document.body.classList.remove("has-secbg"); return; }
    const url = publicUrl(c.img), i = el.querySelector("i");
    if (i.dataset.u !== url){ i.style.backgroundImage = `url('${url}')`; i.dataset.u = url; }
    i.style.filter = `blur(${c.blur ?? 0}px)`; el.style.setProperty("--sb-dim", (c.dim ?? 55) / 100);
    sbCrop(i, pfR ? null : c);
    el.classList.toggle("pf-sb", pfR); el.hidden = false; document.body.classList.add("has-secbg");
  }
  // кадр фона раздела: сдвиг и масштаб
  function sbCrop(i, c){
    const x = c && c.x != null ? c.x : 50, y = c && c.y != null ? c.y : 50, z = c && c.s > 1 ? c.s : 1;
    i.style.backgroundPosition = c ? `${x}% ${y}%` : ""; i.style.transformOrigin = z > 1 ? `${x}% ${y}%` : ""; i.style.transform = z > 1 ? `scale(${z})` : "";
  }
  // фон раздела (не путать с bgSheet — это окно «Оформление из Steam»)
  function secBgSheet(sec, initFile){
    if (!ME || !db) return;
    const cur = (SECBG && SECBG[sec]) || {};
    let file = null, fileUrl = "", img = cur.img || null, blur = cur.blur ?? 0, dim = cur.dim ?? 55;
    const c = {x: cur.x ?? 50, y: cur.y ?? 50, s: cur.s ?? 1};
    const k = Math.max(.4, innerWidth / Math.max(1, innerHeight));
    const s = openSheet(`<h3>Фон: ${esc(SEC_NAMES[sec] || sec)}</h3><p class="sub">Картинка встанет под весь раздел. Перетащи её сюда, вставь через Ctrl+V или выбери файл. Кадр двигай мышкой или пальцем, масштаб — колесом или ползунком.</p>
      <div class="sb-prev sb-crop" id="sbP" style="aspect-ratio:${k.toFixed(3)};width:min(100%, ${(46 * k).toFixed(1)}vh)"><i></i><b></b><span>Перетащи картинку или нажми Ctrl+V</span></div>
      <div class="acts"><label class="ib" for="sbF">Выбрать картинку</label><input type="file" id="sbF" accept="image/*" hidden><button class="ib red" id="sbRm">Убрать фон</button></div>
      <label class="sb-rng">Масштаб<input type="range" id="sbS" min="1" max="3" step=".01" value="${c.s}"><span id="sbSv"></span></label>
      <label class="sb-rng">Размытие<input type="range" id="sbB" min="0" max="30" value="${blur}"><span id="sbBv"></span></label>
      <label class="sb-rng">Затемнение<input type="range" id="sbD" min="0" max="90" value="${dim}"><span id="sbDv"></span></label>
      <div class="acts" style="margin-top:16px"><button class="ib blue" id="sbOk">Сохранить</button><button class="ib" id="sbNo">Отмена</button></div>`);
    const q = x => s.el.querySelector(x), pic = q("#sbP i");
    const url = () => file ? fileUrl : img ? publicUrl(img) : "";
    const draw = () => { const u = url();
      pic.style.backgroundImage = u ? `url('${u}')` : "none"; pic.style.filter = `blur(${blur * .5}px)`; sbCrop(pic, c);
      q("#sbP b").style.opacity = u ? dim / 100 : 0; q("#sbP span").hidden = !!u; q("#sbRm").hidden = !u;
      q("#sbS").value = c.s; q("#sbSv").textContent = "×" + c.s.toFixed(1); q("#sbBv").textContent = blur + "px"; q("#sbDv").textContent = dim + "%"; };
    const fresh = () => Object.assign(c, {x: 50, y: 50, s: 1});
    const take = f => { if (f && f.type.startsWith("image/")){ file = f; fileUrl = URL.createObjectURL(f); fresh(); draw(); } };
    const zoom = v => { c.s = Math.min(3, Math.max(1, +v.toFixed(2))); draw(); };
    q("#sbF").onchange = e => take(e.target.files[0]);
    pasteTarget = take; bindDrop(q("#sbP"), take);
    let drag = null;
    q("#sbP").onpointerdown = e => { if (!url()){ return; } e.preventDefault(); drag = {x: e.clientX, y: e.clientY, p: {...c}}; try { q("#sbP").setPointerCapture(e.pointerId); } catch(_){ /* ожидаемо: указатель уже отпущен */ } };
    q("#sbP").onpointermove = e => { if (!drag) return; const r = q("#sbP").getBoundingClientRect();
      c.x = Math.max(0, Math.min(100, drag.p.x - (e.clientX - drag.x) / r.width * 100 / c.s * 1.6)); c.y = Math.max(0, Math.min(100, drag.p.y - (e.clientY - drag.y) / r.height * 100 / c.s * 1.6)); draw(); };
    q("#sbP").onpointerup = q("#sbP").onpointercancel = () => { drag = null; };
    q("#sbP").onclick = () => { if (!url()) q("#sbF").click(); };
    q("#sbP").addEventListener("wheel", e => { if (!url()) return; e.preventDefault(); zoom(c.s - e.deltaY * 0.0015); }, {passive: false});
    q("#sbS").oninput = e => zoom(+e.target.value);
    q("#sbB").oninput = e => { blur = +e.target.value; draw(); };
    q("#sbD").oninput = e => { dim = +e.target.value; draw(); };
    q("#sbRm").onclick = () => { file = null; img = null; fresh(); draw(); };
    q("#sbNo").onclick = () => s.close();
    q("#sbOk").onclick = async () => { const b = q("#sbOk"); b.disabled = true; b.textContent = "Сохраняю…";
      try { if (file) img = await upload(file);
        const next = {...(SECBG || {})}; if (img) next[sec] = {img, blur, dim, x: Math.round(c.x), y: Math.round(c.y), s: c.s}; else delete next[sec];
        await db.doc("meta/bg").set(next); SECBG = next; applySecBg(); s.close(); toast(img ? "Фон сохранён" : "Фон убран");
      } catch(e){ logErr("фон раздела", e); toast("Не сохранилось"); b.disabled = false; b.textContent = "Сохранить"; } };
    draw();
    if (initFile) take(initFile);
  }

