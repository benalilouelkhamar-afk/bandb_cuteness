(() => {
  const { products, categories, sizes, whatsapp } = window.BB;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const img = n => `img/${n}.jpg`;
  const money = p => (p == null ? null : `${p} Dh`);
  const isLingerie = p => p.cat !== "pyjamas";

  const waLink = msg => `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
  const openWA = msg => window.open(waLink(msg), "_blank", "noopener");

  // ---------- Intro ----------
  window.addEventListener("load", () => setTimeout(() => document.body.classList.add("open"), 250));
  setTimeout(() => document.body.classList.add("open"), 3000);

  // ---------- Nav ----------
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#year").textContent = new Date().getFullYear();

  // ---------- WhatsApp links ----------
  $$(".js-wa").forEach(a => { a.href = waLink(a.dataset.msg || "Salam"); a.target = "_blank"; a.rel = "noopener"; });

  // ---------- Reveal ----------
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 90}ms`; io.observe(el); });

  // ---------- Counters ----------
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); cio.unobserve(el);
  }));
  $$("[data-count]").forEach(el => cio.observe(el));

  // ---------- Parallax hero ----------
  const stage = $(".hero__stage");
  if (stage && matchMedia("(pointer:fine)").matches) {
    addEventListener("mousemove", e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      $$("[data-depth]", stage).forEach(el => { const d = +el.dataset.depth; el.style.transform = `translate(${x * d}px, ${y * d}px)`; });
    });
  }

  // ---------- Collection ----------
  let cat = "all";
  const chips = $("#chips"), grid = $("#grid");
  chips.innerHTML = categories.map(c => `<button class="chip${c.id === cat ? " on" : ""}" data-cat="${c.id}" role="tab">${c.label}</button>`).join("");
  const render = () => {
    const list = products.filter(p => cat === "all" || p.cat === cat);
    grid.innerHTML = list.map((p, i) => `
      <article class="card" data-id="${p.id}" style="animation-delay:${i * 60}ms">
        <div class="card__img">
          ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}
          <img src="${img(p.img[0])}" alt="${p.name} ${p.color}" loading="lazy">
          ${p.img[1] ? `<img src="${img(p.img[1])}" alt="" loading="lazy">` : ""}
          <span class="card__quick">Choisir ma taille</span>
        </div>
        <div class="card__meta">
          <div><h4>${p.name}</h4><small>${p.color} · ${p.fabric}</small></div>
          ${p.price != null ? `<span class="card__price">${money(p.price)}</span>` : `<span class="card__price ask">Prix sur<br>WhatsApp</span>`}
        </div>
      </article>`).join("");
  };
  const setCat = c => { cat = c; $$(".chip").forEach(b => b.classList.toggle("on", b.dataset.cat === c)); render(); };
  chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) setCat(b.dataset.cat); });
  $$("[data-cat]").forEach(a => { if (!a.classList.contains("chip")) a.addEventListener("click", () => setCat(a.dataset.cat)); });
  grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openSheet(c.dataset.id); });
  render();

  // ---------- Insta strip ----------
  const strip = products.map(p => `<img src="${img(p.img[0])}" alt="" loading="lazy">`).join("");
  $("#instaRow").innerHTML = strip + strip;

  // ---------- Product sheet ----------
  const sheet = $("#sheet");
  let cur = null, size = null, qty = 1;
  const lock = on => document.body.classList.toggle("lock", on);
  function openSheet(id) {
    cur = products.find(p => p.id === id); size = null; qty = 1;
    $("#pImg").src = img(cur.img[0]); $("#pImg").alt = `${cur.name} ${cur.color}`;
    $("#pThumbs").innerHTML = cur.img.length > 1 ? cur.img.map((n, i) => `<img src="${img(n)}" data-n="${n}" class="${i ? "" : "on"}" alt="">`).join("") : "";
    $("#pFabric").textContent = cur.fabric;
    $("#pName").textContent = cur.name;
    $("#pColor").textContent = `Couleur : ${cur.color}`;
    $("#pPrice").textContent = cur.price != null ? money(cur.price) : "Prix sur WhatsApp";
    $("#pSizes").innerHTML = sizes.map(s => `<button data-s="${s}">${s}</button>`).join("");
    $("#qVal").textContent = qty; $("#pErr").textContent = "";
    $("#pPolicy").textContent = isLingerie(cur)
      ? "⚠️ Lingerie : ni échange ni remboursement. Merci de bien choisir votre taille."
      : "🔁 Pyjama : échange possible. Livraison partout au Maroc.";
    sheet.classList.add("on"); sheet.setAttribute("aria-hidden", "false"); lock(true);
  }
  const closeSheet = () => { sheet.classList.remove("on"); sheet.setAttribute("aria-hidden", "true"); lock(false); };
  sheet.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeSheet(); });
  $("#pThumbs").addEventListener("click", e => { const t = e.target.closest("img"); if (!t) return; $("#pImg").src = img(t.dataset.n); $$("#pThumbs img").forEach(i => i.classList.toggle("on", i === t)); });
  $("#pSizes").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; size = b.dataset.s; $$("#pSizes button").forEach(x => x.classList.toggle("on", x === b)); $("#pErr").textContent = ""; });
  $("#qMinus").onclick = () => { qty = Math.max(1, qty - 1); $("#qVal").textContent = qty; };
  $("#qPlus").onclick = () => { qty = Math.min(10, qty + 1); $("#qVal").textContent = qty; };
  const needSize = () => {
    if (size) return false;
    $("#pErr").textContent = "Choisissez votre taille 🙏";
    const s = $("#pSizes"); s.classList.remove("shake"); void s.offsetWidth; s.classList.add("shake");
    return true;
  };
  $("#addBag").onclick = () => {
    if (needSize()) return;
    addToBag(cur, size, qty); closeSheet(); toast(`Ajouté à votre pochette 💕`);
  };
  $("#buyNow").onclick = () => {
    if (needSize()) return;
    const price = cur.price != null ? ` — ${money(cur.price)}` : "";
    openWA(`Salam B&B Cuteness 💕\nJe veux commander :\n• ${cur.name} (${cur.color}) — Taille ${size} × ${qty}${price}\n\nMerci !`);
  };

  // ---------- Bag ----------
  const KEY = "bb_bag";
  let bag = JSON.parse(localStorage.getItem(KEY) || "[]");
  const bagEl = $("#bag");
  const save = () => { localStorage.setItem(KEY, JSON.stringify(bag)); drawBag(); };
  function addToBag(p, s, q) {
    const ex = bag.find(l => l.id === p.id && l.size === s);
    ex ? ex.qty += q : bag.push({ id: p.id, size: s, qty: q });
    save(); const b = $("#bagBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  }
  function drawBag() {
    const n = bag.reduce((a, l) => a + l.qty, 0);
    $("#bagCount").textContent = n;
    const items = bag.map((l, i) => ({ ...l, p: products.find(p => p.id === l.id), i })).filter(l => l.p);
    $("#bagItems").innerHTML = items.length ? items.map(l => `
      <div class="line-item">
        <img src="${img(l.p.img[0])}" alt="">
        <div><h5>${l.p.name}</h5><small>${l.p.color} · Taille ${l.size} · × ${l.qty}</small><button class="rm" data-i="${l.i}">Retirer</button></div>
        <b>${l.p.price != null ? money(l.p.price * l.qty) : "—"}</b>
      </div>`).join("")
      : `<p class="bag__empty">Votre pochette est vide.<br>Choisissez une pièce qui vous ressemble ✨</p>`;
    const total = items.reduce((a, l) => a + (l.p.price || 0) * l.qty, 0);
    const unknown = items.some(l => l.p.price == null);
    $("#bagTotal").textContent = `${total} Dh${unknown ? " +" : ""}`;
  }
  $("#bagItems").addEventListener("click", e => { const b = e.target.closest(".rm"); if (b) { bag.splice(+b.dataset.i, 1); save(); } });
  const openBag = () => { bagEl.classList.add("on"); bagEl.setAttribute("aria-hidden", "false"); lock(true); };
  const closeBag = () => { bagEl.classList.remove("on"); bagEl.setAttribute("aria-hidden", "true"); lock(false); };
  $("#bagBtn").onclick = openBag;
  bagEl.addEventListener("click", e => { if (e.target.closest("[data-bagclose]")) closeBag(); });
  $("#bagForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!bag.length) { toast("Votre pochette est vide"); return; }
    const f = new FormData(e.target);
    const lines = bag.map(l => { const p = products.find(x => x.id === l.id); return p ? `• ${p.name} (${p.color}) — Taille ${l.size} × ${l.qty}${p.price != null ? ` — ${money(p.price * l.qty)}` : ""}` : ""; }).filter(Boolean);
    const total = bag.reduce((a, l) => a + ((products.find(p => p.id === l.id) || {}).price || 0) * l.qty, 0);
    openWA(`Salam B&B Cuteness 💕\nNouvelle commande :\n${lines.join("\n")}\n\nTotal : ${total} Dh (hors livraison)\n\nNom : ${f.get("nom")}\nVille : ${f.get("ville")}\nAdresse : ${f.get("adresse")}`);
  });
  drawBag();

  addEventListener("keydown", e => { if (e.key === "Escape") { closeSheet(); closeBag(); } });

  // ---------- Toast ----------
  let tt;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2200); }
})();
