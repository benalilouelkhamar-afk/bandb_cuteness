(() => {
  const { products, categories, sizes, whatsapp } = window.BB;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const img = n => `img/${n}.webp`;
  const thumb = n => `img/t/${n}.webp`;
  const money = p => (p == null ? null : `${p} Dh`);
  const isLingerie = p => p.cat !== "pyjamas";
  const catLabel = id => (categories.find(c => c.id === id) || {}).label || "";
  const params = new URLSearchParams(location.search);

  const waLink = msg => `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
  const openWA = msg => window.open(waLink(msg), "_blank", "noopener");

  // ---------- Intro (accueil uniquement) ----------
  if ($("#curtain")) requestAnimationFrame(() => setTimeout(() => document.body.classList.add("open"), 120));

  // ---------- Nav ----------
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30 || !$(".hero"));
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#burger").onclick = () => document.body.classList.toggle("menu-open");
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));
  $("#year").textContent = new Date().getFullYear();

  $$(".js-wa").forEach(a => { a.href = waLink(a.dataset.msg || "Salam"); a.target = "_blank"; a.rel = "noopener"; });

  // ---------- Reveal ----------
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  const observe = root => $$(".reveal", root).forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 90}ms`; io.observe(el); });
  observe(document);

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
    const layers = $$("[data-depth]", stage); let mx = 0, my = 0, raf = 0, visible = true;
    new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(stage);
    addEventListener("mousemove", e => {
      if (!visible) return;
      mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; layers.forEach(el => { const d = +el.dataset.depth; el.style.transform = `translate3d(${mx * d}px, ${my * d}px, 0)`; }); });
    }, { passive: true });
  }

  // ---------- Cards ----------
  const card = (p, i) => `
    <a class="card" href="produit.html?id=${p.id}" style="animation-delay:${i * 60}ms">
      <div class="card__img">
        ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}
        <img src="${img(p.img[0])}" alt="${p.name} ${p.color}" loading="lazy" decoding="async">
        ${p.img[1] ? `<img src="${img(p.img[1])}" alt="" loading="lazy" decoding="async">` : ""}
        <span class="card__quick">Voir la pièce</span>
      </div>
      <div class="card__meta">
        <div><h4>${p.name}</h4><small>${p.color} · ${p.fabric}</small></div>
        ${p.price != null ? `<span class="card__price">${money(p.price)}</span>` : `<span class="card__price ask">Prix sur<br>WhatsApp</span>`}
      </div>
    </a>`;

  const grid = $("#grid");
  if (grid && grid.dataset.mode === "featured") {
    const ids = ["peignoir-tulle-rouge", "satin-chocolat", "dentelle-noire", "pyjama-velours", "tulle-rose", "satin-rouge", "pyjama-3p", "peignoir-mousseline"];
    grid.innerHTML = ids.map(id => products.find(p => p.id === id)).filter(Boolean).map(card).join("");
  }

  // ---------- Boutique ----------
  if (grid && grid.dataset.mode === "all") {
    let cat = categories.some(c => c.id === params.get("cat")) ? params.get("cat") : "all";
    const chips = $("#chips"), sort = $("#sort");
    chips.innerHTML = categories.map(c => `<button class="chip" data-cat="${c.id}" role="tab">${c.label} <sup>${c.id === "all" ? products.length : products.filter(p => p.cat === c.id).length}</sup></button>`).join("");
    const render = () => {
      let list = products.filter(p => cat === "all" || p.cat === cat);
      if (sort.value) list = [...list].sort((a, b) => ((a.price ?? 9999) - (b.price ?? 9999)) * (sort.value === "asc" ? 1 : -1));
      $$(".chip").forEach(b => b.classList.toggle("on", b.dataset.cat === cat));
      $("#count").textContent = `${list.length} pièce${list.length > 1 ? "s" : ""}`;
      grid.innerHTML = list.map(card).join("");
      history.replaceState(null, "", cat === "all" ? "boutique.html" : `boutique.html?cat=${cat}`);
    };
    chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { cat = b.dataset.cat; render(); } });
    sort.onchange = render;
    render();
  }

  // ---------- Produit ----------
  if ($("#product")) {
    const cur = products.find(p => p.id === params.get("id")) || products[0];
    let size = null, qty = 1;
    document.title = `${cur.name} — ${cur.color} · B & B Cuteness`;
    $("#pImg").src = img(cur.img[0]); $("#pImg").alt = `${cur.name} ${cur.color}`;
    if (cur.tag) { $("#pTag").hidden = false; $("#pTag").textContent = cur.tag; }
    $("#pThumbs").innerHTML = cur.img.map((n, i) => `<img src="${thumb(n)}" data-n="${n}" class="${i ? "" : "on"}" alt="">`).join("");
    $("#pCatLink").textContent = catLabel(cur.cat); $("#pCatLink").href = `boutique.html?cat=${cur.cat}`;
    $("#pFabric").textContent = cur.fabric;
    $("#pName").textContent = cur.name;
    $("#pColor").textContent = `Couleur : ${cur.color}`;
    $("#pPrice").textContent = cur.price != null ? money(cur.price) : "Prix sur WhatsApp";
    $("#pSizes").innerHTML = sizes.map(s => `<button data-s="${s}">${s}</button>`).join("");
    $("#pPolicy").textContent = isLingerie(cur)
      ? "⚠️ Lingerie : ni échange ni remboursement. Merci de bien choisir votre taille."
      : "🔁 Pyjama : échange possible. Livraison partout au Maroc.";
    const desc = {
      nuisettes: "Une nuisette féminine et délicate, pour se sentir belle à chaque instant. Coupe flatteuse qui sublime la silhouette.",
      peignoirs: "Le duo signature de la maison : une nuisette assortie à son peignoir fluide, à nouer à la taille. Élégant à la maison comme au réveil.",
      satin: "L'éclat du satin de soie : une matière qui glisse sur la peau, un tombé lumineux et des finitions en dentelle.",
      pyjamas: "Un pyjama doux et confortable pour cocooner avec style. Coupe ample et finitions soignées."
    };
    $("#pDesc").textContent = `${desc[cur.cat]} Couleur ${cur.color.toLowerCase()}.`;
    $("#pCare").textContent = `Matière : ${cur.fabric}. Lavage à la main ou en cycle délicat à 30°C, ne pas sécher en machine, repasser à basse température.`;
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
    $("#addBag").onclick = () => { if (needSize()) return; addToBag(cur, size, qty); toast("Ajouté à votre pochette 💕"); openBag(); };
    $("#buyNow").onclick = () => {
      if (needSize()) return;
      openWA(`Salam B&B Cuteness 💕\nJe veux commander :\n• ${cur.name} (${cur.color}) — Taille ${size} × ${qty}${cur.price != null ? ` — ${money(cur.price * qty)}` : ""}\n\nMerci !`);
    };
    const rel = products.filter(p => p.id !== cur.id && p.cat === cur.cat);
    const more = products.filter(p => p.id !== cur.id && p.cat !== cur.cat);
    $("#grid").innerHTML = [...rel, ...more].slice(0, 4).map(card).join("");
  }

  // ---------- Insta strip ----------
  if ($("#instaRow")) {
    const strip = products.map(p => `<img src="${thumb(p.img[0])}" alt="" loading="lazy" decoding="async" width="220" height="290">`).join("");
    $("#instaRow").innerHTML = strip + strip;
  }

  // ---------- Bag (localStorage) ----------
  const KEY = "bb_bag";
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { bag = []; }
  const lines = () => bag.map((l, i) => ({ ...l, i, p: products.find(p => p.id === l.id) })).filter(l => l.p);
  const total = () => lines().reduce((a, l) => a + (l.p.price || 0) * l.qty, 0);
  const hasUnknown = () => lines().some(l => l.p.price == null);
  const save = () => { localStorage.setItem(KEY, JSON.stringify(bag)); drawBag(); drawCheckout(); };
  function addToBag(p, s, q) {
    const ex = bag.find(l => l.id === p.id && l.size === s);
    ex ? ex.qty += q : bag.push({ id: p.id, size: s, qty: q });
    save(); const b = $("#bagBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  }
  const lineHTML = (l, edit) => `
    <div class="line-item">
      <a href="produit.html?id=${l.p.id}"><img src="${thumb(l.p.img[0])}" alt="" loading="lazy"></a>
      <div><h5>${l.p.name}</h5><small>${l.p.color} · Taille ${l.size}</small>
        ${edit ? `<div class="qty qty--sm"><button data-q="-1" data-i="${l.i}">−</button><span>${l.qty}</span><button data-q="1" data-i="${l.i}">+</button></div>` : `<small>Quantité : ${l.qty}</small>`}
        <button class="rm" data-i="${l.i}">Retirer</button></div>
      <b>${l.p.price != null ? money(l.p.price * l.qty) : "Prix WhatsApp"}</b>
    </div>`;
  const empty = `<p class="bag__empty">Votre pochette est vide.<br>Choisissez une pièce qui vous ressemble ✨</p><a href="boutique.html" class="btn btn--ghost">Voir la boutique</a>`;
  function drawBag() {
    $("#bagCount").textContent = bag.reduce((a, l) => a + l.qty, 0);
    const ls = lines();
    $("#bagItems").innerHTML = ls.length ? ls.map(l => lineHTML(l, false)).join("") : `<div class="bag__emptywrap">${empty}</div>`;
    $("#bagTotal").textContent = `${total()} Dh${hasUnknown() ? " +" : ""}`;
  }
  function drawCheckout() {
    if (!$("#coItems")) return;
    const ls = lines();
    $("#coItems").innerHTML = ls.length ? `<h3>Vos pièces</h3>` + ls.map(l => lineHTML(l, true)).join("") : `<div class="bag__emptywrap">${empty}</div>`;
    $("#coSub").textContent = `${total()} Dh${hasUnknown() ? " +" : ""}`;
  }
  const itemsClick = e => {
    const q = e.target.closest("[data-q]"), rm = e.target.closest(".rm");
    if (q) { const l = bag[+q.dataset.i]; l.qty = Math.max(1, Math.min(10, l.qty + +q.dataset.q)); save(); }
    if (rm) { bag.splice(+rm.dataset.i, 1); save(); }
  };
  $("#bagItems").addEventListener("click", itemsClick);
  $("#coItems")?.addEventListener("click", itemsClick);
  const bagEl = $("#bag");
  const lock = on => document.body.classList.toggle("lock", on);
  function openBag() { bagEl.classList.add("on"); bagEl.setAttribute("aria-hidden", "false"); lock(true); }
  const closeBag = () => { bagEl.classList.remove("on"); bagEl.setAttribute("aria-hidden", "true"); lock(false); };
  $("#bagBtn").onclick = openBag;
  bagEl.addEventListener("click", e => { if (e.target.closest("[data-bagclose]")) closeBag(); });
  addEventListener("keydown", e => { if (e.key === "Escape") { closeBag(); document.body.classList.remove("menu-open"); } });

  $("#coForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const ls = lines();
    if (!ls.length) { toast("Votre pochette est vide"); return; }
    const f = new FormData(e.target);
    const items = ls.map(l => `• ${l.p.name} (${l.p.color}) — Taille ${l.size} × ${l.qty}${l.p.price != null ? ` — ${money(l.p.price * l.qty)}` : " — prix à confirmer"}`);
    openWA(`Salam B&B Cuteness 💕\nNouvelle commande :\n${items.join("\n")}\n\nSous-total : ${total()} Dh (hors livraison)\n\nNom : ${f.get("nom")}\nTél : ${f.get("tel")}\nVille : ${f.get("ville")}\nAdresse : ${f.get("adresse")}${f.get("note") ? `\nRemarque : ${f.get("note")}` : ""}`);
  });

  $("#contactForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    openWA(`Salam B&B Cuteness 💕\nSujet : ${f.get("sujet")}\n\n${f.get("message")}\n\n— ${f.get("nom")}${f.get("ville") ? `, ${f.get("ville")}` : ""}`);
  });

  drawBag(); drawCheckout();

  // ---------- Toast ----------
  let tt;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2200); }
})();
