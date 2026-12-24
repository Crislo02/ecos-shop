/* Ecos Shop — tienda estática con pedidos por WhatsApp */
(function () {
  "use strict";
  const C = window.CONFIG;
  let PRODS = window.PRODUCTOS.filter(p => p.visible !== false);
  let byId = Object.fromEntries(PRODS.map(p => [p.id, p]));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = n => "$" + Math.round(n).toLocaleString("es-AR");
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const COLOR_HEX = { rojo: "#c8202f", negro: "#1d1d1f", azul: "#1f4fa8", verde: "#2f7d4b", blanco: "#f4f4f4", turquesa: "#2ab3b1", rosa: "#f2a1b8", gris: "#8a8f98", camuflado: "linear-gradient(135deg,#4b5a3a 0 33%,#7b7b55 33% 66%,#2f3626 66%)" };
  const PROVINCIAS = ["Buenos Aires", "CABA", "Catamarca", "Chaco", "Chubut", "Córdoba", "Corrientes", "Entre Ríos", "Formosa", "Jujuy", "La Pampa", "La Rioja", "Mendoza", "Misiones", "Neuquén", "Río Negro", "Salta", "San Luis", "Santa Cruz", "Santa Fe", "Santiago del Estero", "Tierra del Fuego", "Tucumán"];
  const DEPTOS_SJ = ["Capital", "Rivadavia", "Santa Lucía", "Chimbas", "Rawson", "Pocito", "Rivadavia", "9 de Julio", "25 de Mayo", "Albardón", "Angaco", "Calingasta", "Caucete", "Iglesia", "Jáchal", "San Martín", "Sarmiento", "Ullum", "Valle Fértil", "Zonda"].filter((v, i, a) => a.indexOf(v) === i);

  // ---------- Precios ----------
  const transf = p => p * (1 - C.descuentoTransferencia);
  const lineTotal = (p, q) => p.pack ? Math.floor(q / p.pack.cantidad) * p.pack.precio + (q % p.pack.cantidad) * p.precio : p.precio * q;
  const qtyRate = units => (C.descuentoCantidad.find(r => units >= r.desde) || { descuento: 0 }).descuento;

  function priceBlock(p, big) {
    if (p.precio == null) return `<div class="ask">Consultá el precio</div><div class="pcard">Te pasamos precio y stock por WhatsApp</div>`;
    const cuota = p.precio / C.cuotasSinInteres;
    return `<div class="pbox"><div class="big">${money(transf(p.precio))}</div><div class="lbl">pagando por transferencia</div></div>
      <div class="pcard">Con tarjeta: <b>${money(p.precio)}</b>${p.antes ? `<s>${money(p.antes)}</s>` : ""}<br>${C.cuotasSinInteres} cuotas sin interés de <b>${money(cuota)}</b></div>${p.pack ? `<div class="pcard" style="color:var(--red);font-weight:600">Llevando ${p.pack.cantidad}: ${money(transf(p.pack.precio))} por transferencia</div>` : ""}`;
  }
  const cover = (p, color) => {
    const c = color && p.colores ? p.colores.find(x => x.nombre === color) : null;
    return (c ? c.imagenes[0] : p.imagenes[0]) || "";
  };
  const imgTag = (src, alt) => src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : `<div class="nophoto">ecos.</div>`;
  const offPct = p => p.antes && p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0;

  // ---------- Catálogo ----------
  const orderCats = list => { const ord = C.categorias || []; const u = [...new Set(list)]; return u.sort((x, y) => { const i = ord.indexOf(x), j = ord.indexOf(y); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }); };
  let CATS = orderCats(PRODS.map(p => p.categoria));
  let filtro = "Todos";

  // ---------- Menú ----------
  function goCat(c, push = true) {
    closeMenus(); query = ""; setFiltro(c);
    if (push) history.replaceState(null, "", c === "Todos" ? location.pathname + location.search : "#categoria/" + slug(c));
    $("#catalogo").scrollIntoView({ behavior: "smooth" });
  }
  function catThumb(c) { const p = PRODS.find(x => x.categoria === c && cover(x)); return p ? cover(p) : ""; }
  function renderNav() {
    const tiles = CATS.map(c => { const n = PRODS.filter(p => p.categoria === c).length;
      return `<button class="mtile" data-cat="${esc(c)}">${catThumb(c) ? `<img src="${esc(catThumb(c))}" alt="" loading="lazy">` : `<span class="nophoto">ecos.</span>`}<span><b>${esc(c)}</b><small>${n} producto${n > 1 ? "s" : ""}</small></span></button>`; }).join("");
    $("#megaIn").innerHTML = tiles + `<button class="mtile all" data-cat="__all"><span><b>Ver todos los productos</b><small>${PRODS.length} productos</small></span></button>`;
    $("#mnavCats").innerHTML = CATS.map(c => `<button data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  }
  function closeMenus() {
    $("#mega").hidden = true; $("#prodBtn").setAttribute("aria-expanded", "false");
    $("#mnav").hidden = true; $("#burger").setAttribute("aria-expanded", "false"); $("#burger").classList.remove("on");
  }
  $("#prodBtn").addEventListener("click", e => { e.stopPropagation(); const open = $("#mega").hidden; closeMenus(); $("#mega").hidden = !open; $("#prodBtn").setAttribute("aria-expanded", String(open)); });
  let ddTimer;
  $("#navDd").addEventListener("mouseenter", () => { if (!matchMedia("(hover:hover)").matches) return; clearTimeout(ddTimer); $("#mega").hidden = false; $("#prodBtn").setAttribute("aria-expanded", "true"); });
  $("#navDd").addEventListener("mouseleave", () => { if (!matchMedia("(hover:hover)").matches) return; ddTimer = setTimeout(() => { $("#mega").hidden = true; $("#prodBtn").setAttribute("aria-expanded", "false"); }, 180); });
  $("#burger").addEventListener("click", e => { e.stopPropagation(); const open = $("#mnav").hidden; closeMenus(); $("#mnav").hidden = !open; $("#burger").setAttribute("aria-expanded", String(open)); $("#burger").classList.toggle("on", open); });
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-cat]");
    if (t && (t.closest("#mega") || t.closest("#mnav"))) { const c = t.dataset.cat; goCat(c === "__all" ? "Todos" : c); return; }
    const g = e.target.closest("[data-go]");
    if (g) { e.preventDefault(); closeMenus(); const id = g.dataset.go; if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" }); else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); return; }
    if (!e.target.closest("#mega") && !e.target.closest("#mnav")) closeMenus();
  });
  function setFiltro(f) { filtro = f; renderFilters(); renderGrid(); }
  let query = "";
  function renderFilters() {
    $("#filters").innerHTML = ["Todos", ...CATS].map(c => `<button class="chip ${c === filtro ? "on" : ""}" data-f="${esc(c)}">${esc(c)}</button>`).join("");
  }
  function card(p, i) {
    const off = offPct(p);
    const tag = !p.stock ? `<span class="tag out">Sin stock</span>` : off ? `<span class="tag">${off}% OFF</span>` : "";
    const dots = p.colores ? `<div class="dots">${p.colores.map(c => `<i title="${esc(c.nombre)}" style="background:${COLOR_HEX[c.nombre.toLowerCase()] || "#ccc"}"></i>`).join("")}</div>` : "";
    const imgs = p.colores ? ((p.colores.find(c => c.stock !== false) || p.colores[0]).imagenes || []) : (p.imagenes || []);
    const alt = imgs[1] ? `<img class="alt" src="${esc(imgs[1])}" alt="" loading="lazy">` : "";
    const quick = p.stock && !p.colores && p.precio != null ? `<button class="qadd" data-qadd="${esc(p.id)}" aria-label="Agregar ${esc(p.nombre)} al carrito"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>` : "";
    return `<article class="card fx-in" data-id="${p.id}" style="--i:${i || 0}">
      <div class="ph">${imgTag(cover(p), p.nombre)}${alt}${tag}${quick}</div>
      <div class="info"><div class="cat-mini">${esc(p.categoria)}</div><h3>${esc(p.nombre)}</h3>${dots}${priceBlock(p)}
      <button class="btn" ${p.stock ? "" : "disabled"}>${p.stock ? "Ver producto" : "Sin stock"}</button></div></article>`;
  }
  const catRank = c => { const i = CATS.indexOf(c); return i < 0 ? 99 : i; };
  function sortAll(list) {
    return list.slice().sort((a, b) => (b.stock ? 1 : 0) - (a.stock ? 1 : 0) || (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0) || catRank(a.categoria) - catRank(b.categoria));
  }
  function renderGrid() {
    let title, sub, list;
    if (query) {
      const r = searchProducts(query);
      list = r.hits; title = `Resultados para “${esc(query)}”`;
      sub = r.hits.length ? `${r.hits.length} producto${r.hits.length > 1 ? "s" : ""}${r.hint ? ` · buscamos también <b>${esc(r.hint)}</b>` : ""}` : "No encontramos eso, pero te dejamos lo más pedido.";
      if (!list.length) list = sortAll(PRODS).slice(0, 4);
    } else if (filtro === "Todos") {
      list = sortAll(PRODS); title = "Todos los productos"; sub = `${list.length} productos · envíos a todo el país`;
    } else {
      list = sortAll(PRODS.filter(p => p.categoria === filtro)); title = esc(filtro); sub = `${list.length} producto${list.length > 1 ? "s" : ""} · <button class="linkish" data-f="Todos">ver todos</button>`;
    }
    $("#grid").innerHTML = `<div class="grid-head"><h2 class="cat-title fx-in" id="cat-${slug(query ? "busqueda" : filtro)}">${title}</h2><p class="grid-sub">${sub}</p></div>
      <div class="cards">${list.map((p, i) => card(p, i)).join("")}</div>`;
    window.ecosFx && window.ecosFx.refresh();
  }

  // ---------- Búsqueda tolerante (errores de tipeo y sinónimos) ----------
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const STOP = new Set("de del la las el los un una unos unas para con sin y o a en por mi me quiero busco tenes tienen hay que".split(" "));
  const GROUPS = {
    auriculares: "auriculares auricular cascos casco auris auri audifonos audifono airpods airpod pods earbuds buds headphones headset inalambricos ecos pro ruido anc",
    parlantes: "parlantes parlante bocina bocinas altavoz altavoces speaker speakers bafle bafles jbl flip sonido musica radio",
    cargadores: "cargadores cargador cabezal cabezales fuente fuentes adaptador enchufe 20w cubo carga rapida",
    cables: "cables cable cordon lightning usb usbc tipo c typec conector",
    bateria: "bateria baterias powerbank power bank magsafe externa portatil pila",
    fundas: "fundas funda case carcasa cover estuche",
    protectores: "protectores protector vidrios vidrio templado mica glass film pantalla antiespia privacidad camara lente lentes",
    kits: "kits kit combo combos pack set regalo regalos"
  };
  const G = Object.fromEntries(Object.entries(GROUPS).map(([k, v]) => [k, v.split(" ")]));
  function lev(x, y) {
    if (x === y) return 0; const m = x.length, n = y.length; if (!m || !n) return m || n;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); prev = cur; }
    return prev[n];
  }
  function sim(q, w) {
    if (q === w) return 1;
    if (q.length >= 2 && w.startsWith(q)) return 0.92;
    if (q.length >= 4 && (w.includes(q) || q.includes(w) && w.length >= 4)) return 0.85;
    if (q.length < 3) return 0;
    const d = lev(q, w), L = Math.max(q.length, w.length), r = 1 - d / L;
    return (d <= (q.length <= 4 ? 1 : 2)) ? Math.max(r, 0.75) : r;
  }
  function groupsOfWords(words, th) { const out = new Set(); words.forEach(t => Object.keys(G).forEach(g => { if (G[g].some(w => sim(t, w) >= th)) out.add(g); })); return out; }
  let docCache = new Map();
  function docOf(p) {
    if (docCache.has(p)) return docCache.get(p);
    const words = norm([p.nombre, p.categoria, (p.colores || []).map(c => c.nombre).join(" "), p.tags || ""].join(" ")).split(" ").filter(Boolean);
    const desc = norm(String(p.descripcion || "").replace(/<[^>]+>/g, " ")).split(" ").filter(w => w.length > 2 && !STOP.has(w));
    const d = { words, desc: [...new Set(desc)], groups: groupsOfWords(words, 1) };
    if (p.categoria === "Kits") ["cargadores", "cables"].forEach(g => d.groups.add(g));
    docCache.set(p, d); return d;
  }
  function searchProducts(q) {
    docCache = new Map();
    const toks = norm(q).split(" ").filter(t => t && !STOP.has(t));
    if (!toks.length) return { hits: [] };
    let hintG = new Set();
    const scored = PRODS.map(p => {
      const d = docOf(p); let tot = 0, mx = 0, nm = 0;
      toks.forEach(t => {
        let best = 0; d.words.forEach(w => { best = Math.max(best, sim(t, w)); }); nm = Math.max(nm, best);
        d.desc.forEach(w => { best = Math.max(best, sim(t, w) * 0.85); });
        const tg = groupsOfWords([t], 0.78);
        tg.forEach(g => { if (d.groups.has(g)) { best = Math.max(best, 0.95); hintG.add(g); } });
        tot += best; mx = Math.max(mx, best);
      });
      const s = 0.6 * mx + 0.4 * tot / toks.length; return { p, s, r: s + (nm >= 0.9 ? 0.15 : 0) };
    }).filter(x => x.s >= 0.72).sort((a, b) => b.r - a.r || (b.p.stock ? 1 : 0) - (a.p.stock ? 1 : 0));
    const qn = norm(q); const hint = [...hintG].filter(g => g !== qn && !qn.includes(g.slice(0, 5))).join(", ");
    return { hits: scored.map(x => x.p), hint };
  }
  function doSearch(q, scroll = true) {
    query = String(q || "").trim(); if (!query) filtro = "Todos";
    renderFilters(); renderGrid(); closeSearch();
    if (scroll) $("#catalogo").scrollIntoView({ behavior: "smooth" });
  }
  function openSearch() {
    $("#search").hidden = false; document.body.classList.add("srch-open");
    const i = $("#searchInput"); i.value = query; setTimeout(() => i.focus(), 30); liveSearch();
  }
  function closeSearch() { $("#search").hidden = true; document.body.classList.remove("srch-open"); }
  function liveSearch() {
    const q = $("#searchInput").value.trim(), box = $("#searchRes");
    if (!q) { box.innerHTML = `<div class="sr-sug">Probá con: ${["auriculares", "parlante", "cargador", "cable", "funda", "vidrio", "kit"].map(s => `<button data-sug="${s}">${s}</button>`).join("")}</div>`; return; }
    const r = searchProducts(q);
    box.innerHTML = r.hits.length ? (r.hint ? `<div class="sr-hint">Mostrando ${esc(r.hint)}</div>` : "") + r.hits.slice(0, 6).map(p => `<button class="sr-item" data-sid="${esc(p.id)}"><img src="${esc(cover(p))}" alt=""><span><b>${esc(p.nombre)}</b><small>${esc(p.categoria)}${p.precio != null ? ` · ${money(transf(p.precio))} por transferencia` : ""}</small></span></button>`).join("") + (r.hits.length > 6 ? `<button class="sr-all" data-sall="1">Ver los ${r.hits.length} resultados</button>` : "")
      : `<div class="sr-empty">No encontramos “${esc(q)}”. <a target="_blank" rel="noopener" href="https://wa.me/${String(C.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent("Hola! Busco " + q)}">Preguntanos por WhatsApp</a></div>`;
  }

  // ---------- Ficha de producto ----------
  let cur = null;
  function openProduct(id, push = true) {
    const p = byId[id]; if (!p) return;
    const col = p.colores ? (p.colores.find(c => c.stock !== false) || p.colores[0]) : null;
    cur = { p, color: col ? col.nombre : null, qty: 1, img: 0 };
    drawProduct();
    $("#productModal").hidden = false; document.body.style.overflow = "hidden";
    if (push) history.replaceState(null, "", "#producto/" + id);
  }
  function closeProduct() {
    $("#productModal").hidden = true; document.body.style.overflow = "";
    if (location.hash.startsWith("#producto/")) history.replaceState(null, "", location.pathname + location.search);
  }
  function drawProduct() {
    const { p, color, qty, img } = cur;
    const colObj = color && p.colores ? p.colores.find(c => c.nombre === color) : null;
    const imgs = colObj ? colObj.imagenes : p.imagenes;
    const ok = p.stock && (!colObj || colObj.stock !== false);
    const colors = p.colores ? `<div class="opt-lbl">Color: ${esc(color)}${colObj && colObj.stock === false ? " · sin stock" : ""}</div><div class="colors">${p.colores.map(c =>
      `<button class="color ${c.nombre === color ? "on" : ""} ${c.stock === false ? "nostock" : ""}" data-color="${esc(c.nombre)}"><i style="background:${COLOR_HEX[c.nombre.toLowerCase()] || "#ccc"}"></i>${esc(c.nombre)}</button>`).join("")}</div>` : "";
    $("#productBody").innerHTML = `<div class="pd">
      <div><div class="gal-main">${imgTag(imgs[img] || imgs[0], p.nombre)}</div>
        ${imgs.length > 1 ? `<div class="thumbs">${imgs.map((s, i) => `<img src="${esc(s)}" data-i="${i}" class="${i === img ? "on" : ""}" alt="">`).join("")}</div>` : ""}</div>
      <div><div class="small">${esc(p.categoria)}</div><h2>${esc(p.nombre)}</h2>
        ${priceBlock(p, true)}${colors}
        <div class="buy"><div class="qty"><button data-q="-1" aria-label="Menos">−</button><span>${qty}</span><button data-q="1" aria-label="Más">+</button></div>
          <button class="btn" id="addBtn" ${ok ? "" : "disabled"}>${ok ? "Agregar al carrito" : "Sin stock"}</button></div>
        ${!ok && colObj ? `<a class="btn wa block" style="margin-bottom:12px" target="_blank" rel="noopener" href="https://wa.me/${String(C.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent(`Hola! ¿Cuándo les entra el ${p.nombre} en color ${color}?`)}">Consultar por WhatsApp</a>` : ""}
        ${p.sinDescuentoCantidad ? "" : `<div class="promo">Llevando 2: <b>15% OFF</b> · Llevando 3 o más: <b>20% OFF</b>. Envíos a todo el país.</div>`}
        ${p.descripcion ? `<div class="desc">${p.descripcion}</div>` : ""}</div></div>`;
  }
  $("#productModal").addEventListener("click", e => {
    if (e.target.closest("[data-close]")) return closeProduct();
    const c = e.target.closest("[data-color]"); if (c) { cur.color = c.dataset.color; cur.img = 0; return drawProduct(); }
    const t = e.target.closest("[data-i]"); if (t) { cur.img = +t.dataset.i; return drawProduct(); }
    const q = e.target.closest("[data-q]"); if (q) { cur.qty = Math.max(1, Math.min(20, cur.qty + +q.dataset.q)); return drawProduct(); }
    if (e.target.closest("#addBtn")) { const im = $("#productBody .gal-main img"); window.ecosFx && window.ecosFx.fly(im); addToCart(cur.p.id, cur.color, cur.qty); setTimeout(() => { closeProduct(); openDrawer(); }, window.ecosFx ? 520 : 0); }
  });

  // ---------- Carrito ----------
  const KEY = "ecosCarrito", FKEY = "ecosDatos";
  let cart = load(KEY, []).filter(l => byId[l.id]);
  let form = load(FKEY, {});
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(cart)); localStorage.setItem(FKEY, JSON.stringify(form)); updateBadge(); }
  function addToCart(id, color, qty) {
    const key = id + "|" + (color || "");
    const l = cart.find(x => x.key === key);
    if (l) l.qty = Math.min(20, l.qty + qty); else cart.push({ key, id, color, qty });
    save(); toast("Agregado al carrito"); window.ecosFx && window.ecosFx.bump();
  }
  function updateBadge() {
    const n = cart.reduce((a, l) => a + l.qty, 0);
    $("#cartCount").hidden = !n; $("#cartCount").textContent = n;
  }
  function totals(metodo) {
    const elig = l => byId[l.id].precio != null && !byId[l.id].sinDescuentoCantidad;
    const units = cart.reduce((a, l) => a + (elig(l) ? l.qty : 0), 0);
    const sub = cart.reduce((a, l) => a + (byId[l.id].precio == null ? 0 : lineTotal(byId[l.id], l.qty)), 0);
    const subElig = cart.reduce((a, l) => a + (elig(l) ? lineTotal(byId[l.id], l.qty) : 0), 0);
    const pending = cart.some(l => byId[l.id].precio == null);
    const rate = qtyRate(units);
    const dCant = subElig * rate;
    const base = sub - dCant;
    const payRate = metodo === "transferencia" ? C.descuentoTransferencia : metodo === "efectivo" ? C.descuentoEfectivo : 0;
    const dPago = base * payRate;
    return { units, sub, rate, dCant, base, payRate, dPago, total: base - dPago, pending };
  }

  let view = "cart"; // cart | checkout
  function openDrawer(v = "cart") { view = v; $("#drawer").hidden = false; document.body.style.overflow = "hidden"; drawDrawer(); }
  function closeDrawer() { $("#drawer").hidden = true; document.body.style.overflow = ""; }
  function drawDrawer() {
    $("#backBtn").hidden = view !== "checkout";
    $("#drawerTitle").textContent = view === "cart" ? "Tu carrito" : "Finalizar pedido";
    view === "cart" ? drawCart() : drawCheckout();
  }
  function lineHTML(l, editable) {
    const p = byId[l.id];
    return `<div class="line"><img src="${esc(cover(p, l.color))}" alt="">
      <div><div class="n">${esc(p.nombre)}</div>${l.color ? `<div class="v">Color: ${esc(l.color)}</div>` : ""}
      ${editable ? `<div class="qty" style="margin-top:6px"><button data-lq="-1" data-k="${esc(l.key)}">−</button><span>${l.qty}</span><button data-lq="1" data-k="${esc(l.key)}">+</button></div>
        <button class="rm" data-rm="${esc(l.key)}">Quitar</button>` : `<div class="v">Cantidad: ${l.qty}</div>`}</div>
      <div class="p">${p.precio == null ? "A confirmar" : money(lineTotal(p, l.qty))}</div></div>`;
  }
  function drawCart() {
    if (!cart.length) {
      $("#drawerBody").innerHTML = `<div class="empty">Tu carrito está vacío.<br><br><button class="btn ghost" data-close-drawer>Ver productos</button></div>`;
      $("#drawerFoot").innerHTML = ""; return;
    }
    const t = totals("transferencia"), tc = totals("credito");
    const next = C.descuentoCantidad.slice().reverse().find(r => t.units < r.desde);
    $("#drawerBody").innerHTML = cart.map(l => lineHTML(l, true)).join("") +
      (!cart.some(l => byId[l.id].precio != null && !byId[l.id].sinDescuentoCantidad) ? "" : next ? `<div class="promo">Sumá ${next.desde - t.units} producto${next.desde - t.units > 1 ? "s" : ""} más y obtené <b>${next.descuento * 100}% OFF</b> en todo el carrito.</div>` : `<div class="promo">¡Tenés <b>${t.rate * 100}% OFF</b> por cantidad!</div>`);
    $("#drawerFoot").innerHTML = `
      ${t.rate ? `<div class="tot disc"><span>Descuento por cantidad (${t.rate * 100}%)</span><span>−${money(t.dCant)}</span></div>` : ""}
      <div class="tbox"><div class="lbl">Total pagando por transferencia</div><div class="big">${money(t.total)}</div>
      <div class="small">Con tarjeta: ${money(tc.total)} · ${C.cuotasSinInteres} cuotas sin interés de ${money(tc.total / C.cuotasSinInteres)}</div></div>
      ${t.pending ? `<div class="small" style="margin-bottom:8px">Hay productos con precio a confirmar: te lo pasamos por WhatsApp.</div>` : ""}
      <div class="small" style="margin-bottom:10px">Envíos a todo el país (te cotizamos el envío según tu dirección). En San Juan: retiro sin cargo o Uber Moto (se cotiza).</div>
      <button class="btn block" id="toCheckout">Continuar</button>`;
  }

  // ---------- Checkout ----------
  const METODOS = [
    { id: "transferencia", n: "Transferencia bancaria", s: () => `${C.descuentoTransferencia * 100}% OFF` },
    { id: "efectivo", n: "Efectivo", s: () => `${C.descuentoEfectivo * 100}% OFF · solo en San Juan` },
    { id: "debito", n: "Tarjeta de débito", s: () => "Te enviamos un link de pago de Mercado Pago" },
    { id: "credito", n: `Tarjeta de crédito`, s: () => `Hasta ${C.cuotasSinInteres} cuotas sin interés con link de pago` },
    { id: "mercadopago", n: "Dinero en cuenta de Mercado Pago", s: () => "Te enviamos un link de pago" },
  ];
  const fv = k => form[k] ?? "";
  const inp = (k, label, attrs = "") => `<div class="field" data-f="${k}"><label for="f_${k}">${label}</label><input id="f_${k}" name="${k}" value="${esc(fv(k))}" ${attrs}></div>`;
  const choice = (name, val, title, sub, amt, off, red) => `<label class="choice ${fv(name) === val ? "on" : ""} ${off ? "off" : ""}">
      <input type="radio" name="${name}" value="${val}" ${fv(name) === val ? "checked" : ""} ${off ? "disabled" : ""}>
      <span><b>${title}</b>${sub ? `<small>${sub}</small>` : ""}</span>${amt ? `<span class="amt ${red ? "red" : ""}">${amt}</span>` : ""}</label>`;

  function drawCheckout() {
    const sj = fv("zona") === "sanjuan", otra = fv("zona") === "otra";
    if (!sj && form.pago === "efectivo") form.pago = "";
    let entrega = "";
    if (sj) {
      entrega = `<div class="choices">${choice("entregaSJ", "retiro", "Retiro en el local", C.sanJuan.direccionRetiro ? `Sin cargo · ${esc(C.sanJuan.direccionRetiro)}` : C.sanJuan.retiro)}${fv("entregaSJ") === "retiro" && C.sanJuan.mapaRetiro ? `<a class="small" style="display:block;margin:2px 0 4px 4px;color:var(--navy)" href="${esc(C.sanJuan.mapaRetiro)}" target="_blank" rel="noopener">Ver ubicación en Google Maps ›</a>` : ""}${choice("entregaSJ", "envio", C.sanJuan.envio, C.sanJuan.envioDetalle)}</div>`;
      if (fv("entregaSJ") === "envio") entrega += `<div style="margin-top:10px">${inp("calle", "Calle y número", 'autocomplete="street-address"')}
        <div class="field" data-f="depto"><label for="f_depto">Departamento</label><select id="f_depto" name="depto"><option value="">Elegí…</option>${DEPTOS_SJ.map(d => `<option ${fv("depto") === d ? "selected" : ""}>${d}</option>`).join("")}</select></div>
        ${inp("barrio", "Barrio / referencias (opcional)")}</div>`;
    } else if (otra) {
      entrega = `<div class="choices">${choice("envioTipo", "domicilio", "Envío a domicilio", "Correo Argentino · a cotizar")}${choice("envioTipo", "sucursal", "Retiro en sucursal del Correo", "Correo Argentino · a cotizar")}</div>
        <div style="margin-top:10px">${inp("dni", "DNI (lo pide el correo)", 'inputmode="numeric" maxlength="10"')}
        <div class="field" data-f="provincia"><label for="f_provincia">Provincia</label><select id="f_provincia" name="provincia"><option value="">Elegí…</option>${PROVINCIAS.map(d => `<option ${fv("provincia") === d ? "selected" : ""}>${d}</option>`).join("")}</select></div>
        <div class="row2">${inp("localidad", "Localidad / ciudad", 'autocomplete="address-level2"')}${inp("cp", "Código postal", 'inputmode="text" maxlength="8" autocomplete="postal-code"')}</div>
        <div class="row3">${inp("calle", "Calle", 'autocomplete="address-line1"')}${inp("numero", "Número", 'inputmode="numeric"')}${inp("piso", "Piso/Depto")}</div>
        ${inp("referencia", "Entre calles / referencias (opcional)")}</div>`;
    }
    const pagos = METODOS.map(m => {
      const t = totals(m.id), off = m.id === "efectivo" && !sj;
      const amt = t.sub ? money(t.total) : "";
      const sub = m.id === "credito" && t.sub ? `${C.cuotasSinInteres} cuotas sin interés de ${money(t.total / C.cuotasSinInteres)}` : m.s();
      return choice("pago", m.id, m.n, off ? "Solo disponible en San Juan" : sub, amt, off, t.payRate > 0);
    }).join("");

    $("#drawerBody").innerHTML = `<form id="ck" novalidate>
      <div class="step">Tu pedido</div>${cart.map(l => lineHTML(l, false)).join("")}
      <div class="step">1 · Tus datos</div>
      ${inp("nombre", "Nombre y apellido", 'autocomplete="name"')}
      ${inp("tel", "Teléfono / WhatsApp", 'inputmode="tel" autocomplete="tel" placeholder="Ej: 264 512 3456"')}
      <div class="step">2 · ¿Dónde estás?</div>
      <div class="seg">${choice("zona", "sanjuan", "San Juan")}${choice("zona", "otra", "Otra provincia")}</div>
      <div style="margin-top:10px">${entrega}</div>
      <div class="step">3 · ¿Cómo querés pagar?</div>
      <div class="choices">${pagos}</div>
      <div class="step">4 · Comentarios (opcional)</div>
      <div class="field" data-f="nota"><textarea id="f_nota" name="nota" rows="3" placeholder="Horario para recibir, nota de regalo, consultas…">${esc(fv("nota"))}</textarea></div>
      <p class="errmsg" id="err" hidden></p></form>`;
    drawCheckoutFoot();
  }
  function drawCheckoutFoot() {
    const m = form.pago || "transferencia";
    const t = totals(m), mo = METODOS.find(x => x.id === m);
    $("#drawerFoot").innerHTML = `
      <div class="tot"><span>Subtotal</span><span>${money(t.sub)}</span></div>
      ${t.rate ? `<div class="tot disc"><span>Descuento por cantidad (${t.rate * 100}%)</span><span>−${money(t.dCant)}</span></div>` : ""}
      ${t.payRate ? `<div class="tot disc"><span>Descuento ${mo.n.toLowerCase()} (${t.payRate * 100}%)</span><span>−${money(t.dPago)}</span></div>` : ""}
      <div class="tot"><span>Envío</span><span>${envioTxt()}</span></div>
      <div class="tot main"><span>Total${form.pago ? "" : " por transferencia"}</span><span>${money(t.total)}${t.pending ? " + a confirmar" : ""}</span></div>
      <button class="btn wa block" id="sendWa" style="margin-top:10px">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z"/></svg>
        Enviar pedido por WhatsApp</button>
      <div class="small" style="text-align:center;margin-top:6px">Te respondemos para confirmar stock, pago y envío.</div>`;
  }

  function envioTxt() {
    if (form.zona === "sanjuan") return form.entregaSJ === "envio" ? "A cotizar" : form.entregaSJ === "retiro" ? "Sin cargo" : "—";
    return form.zona === "otra" ? "A cotizar" : "—";
  }

  function validate() {
    const req = ["nombre", "tel", "zona", "pago"];
    if (form.zona === "sanjuan") { req.push("entregaSJ"); if (form.entregaSJ === "envio") req.push("calle", "depto"); }
    if (form.zona === "otra") req.push("envioTipo", "dni", "provincia", "localidad", "cp", "calle", "numero");
    const bad = req.filter(k => !String(form[k] || "").trim());
    if (form.tel && String(form.tel).replace(/\D/g, "").length < 8) bad.push("tel");
    if (form.zona === "otra" && form.cp && !/^(\d{4}|[A-Za-z]\d{4}[A-Za-z]{3})$/.test(form.cp.trim())) bad.push("cp");
    if (form.zona === "otra" && form.dni && !/^\d{7,8}$/.test(form.dni.replace(/\D/g, ""))) bad.push("dni");
    if (form.pago === "efectivo" && form.zona !== "sanjuan") bad.push("pago");
    document.querySelectorAll(".field.err").forEach(f => f.classList.remove("err"));
    bad.forEach(k => document.querySelector(`.field[data-f="${k}"]`)?.classList.add("err"));
    const names = { nombre: "nombre", tel: "teléfono", zona: "dónde estás", pago: "forma de pago", entregaSJ: "retiro o envío", calle: "calle", depto: "departamento", envioTipo: "domicilio o sucursal", dni: "DNI", provincia: "provincia", localidad: "localidad", cp: "código postal", numero: "número" };
    const err = $("#err");
    if (bad.length) { err.hidden = false; err.textContent = "Revisá: " + [...new Set(bad)].map(k => names[k]).join(", ") + "."; err.scrollIntoView({ behavior: "smooth", block: "center" }); return false; }
    err.hidden = true; return true;
  }

  function orderId() {
    const d = new Date(), p = n => String(n).padStart(2, "0");
    return `EC-${p(d.getDate())}${p(d.getMonth() + 1)}-${p(d.getHours())}${p(d.getMinutes())}${Math.floor(Math.random() * 90 + 10)}`;
  }
  function buildMessage(id) {
    const t = totals(form.pago), mo = METODOS.find(x => x.id === form.pago);
    const L = [];
    L.push(`*Nuevo pedido · Ecos Shop*`, `Pedido N° ${id}`, "", "*Productos*");
    cart.forEach(l => { const p = byId[l.id]; L.push(`• ${l.qty} x ${p.nombre}${l.color ? ` (${l.color})` : ""} — ${p.precio == null ? "precio a confirmar" : money(lineTotal(p, l.qty))}`); });
    L.push("", `Subtotal: ${money(t.sub)}`);
    if (t.rate) L.push(`Descuento por cantidad (${t.rate * 100}%): −${money(t.dCant)}`);
    if (t.payRate) L.push(`Descuento ${mo.n.toLowerCase()} (${t.payRate * 100}%): −${money(t.dPago)}`);
    L.push(`Envío: ${envioTxt().toLowerCase()}`, `*Total: ${money(t.total)}*${t.pending ? " + productos a confirmar" : ""}`, "");
    let pago = mo.n;
    if (form.pago === "credito") pago += ` (hasta ${C.cuotasSinInteres} cuotas sin interés de ${money(t.total / C.cuotasSinInteres)})`;
    L.push(`*Forma de pago:* ${pago}`);
    if (form.zona === "sanjuan") {
      if (form.entregaSJ === "retiro") L.push(`*Entrega:* Retiro en el local${C.sanJuan.direccionRetiro ? ` (${C.sanJuan.direccionRetiro})` : ""}`);
      else L.push(`*Entrega:* Uber Moto en San Juan (envío a cotizar)`, `Dirección: ${form.calle}, ${form.depto}${form.barrio ? ` (${form.barrio})` : ""}`);
    } else {
      L.push(`*Entrega:* ${form.envioTipo === "sucursal" ? "Retiro en sucursal de Correo Argentino" : "Envío a domicilio por Correo Argentino"}`,
        `Dirección: ${form.calle} ${form.numero}${form.piso ? `, ${form.piso}` : ""}`,
        `${form.localidad}, ${form.provincia} · CP ${form.cp.toUpperCase()}`);
      if (form.referencia) L.push(`Referencias: ${form.referencia}`);
    }
    L.push("", "*Mis datos*", `Nombre: ${form.nombre}`, `Teléfono: ${form.tel}`);
    if (form.zona === "otra") L.push(`DNI: ${form.dni}`);
    if (form.nota) L.push("", `Comentarios: ${form.nota}`);
    return L.join("\n");
  }
  function send() {
    if (!validate()) return;
    const num = String(C.whatsapp || "").replace(/\D/g, "");
    if (!num) { toast("Falta configurar el número de WhatsApp de la tienda"); return; }
    const id = orderId(), msg = buildMessage(id);
    if (C.urlApp) {
      const items = cart.map(l => { const p = byId[l.id], col = l.color && p.colores ? p.colores.find(c => c.nombre === l.color) : null;
        return { sku: (col && col.sku) || p.sku || "", nombre: p.nombre + (l.color ? " · " + l.color : ""), cantidad: l.qty, precio: p.precio, subtotal: p.precio == null ? null : lineTotal(p, l.qty) }; });
      const t = totals(form.pago);
      try { fetch(C.urlApp, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ accion: "pedidoWeb", id, fecha: new Date().toISOString(), cliente: form, items, pago: form.pago, totales: { subtotal: t.sub, descCantidad: Math.round(t.dCant), descPago: Math.round(t.dPago), total: Math.round(t.total), aConfirmar: t.pending }, mensaje: msg }) }); } catch (e) { /* no bloquea el pedido */ }
    }
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, "_blank");
    $("#drawerBody").innerHTML = `<div class="empty"><h3 style="color:var(--navy)">¡Listo! Pedido ${id}</h3>
      <p>Se abrió WhatsApp con tu pedido. Si no se abrió, tocá el botón de abajo.</p>
      <a class="btn wa" href="https://wa.me/${num}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Abrir WhatsApp</a>
      ${form.pago === "transferencia" && C.transferencia ? `<div class="tbox" style="text-align:left;margin-top:20px"><div class="lbl">Datos para transferir ${money(totals("transferencia").total)}</div>
        <div class="small" style="color:var(--ink);line-height:1.7">Alias: <b>${esc(C.transferencia.alias)}</b><br>CVU: ${esc(C.transferencia.cvu)}<br>Titular: ${esc(C.transferencia.titular)}<br>Banco: ${esc(C.transferencia.banco)}</div>
        <div class="small" style="margin-top:6px">Esperá que te confirmemos el stock por WhatsApp y mandanos el comprobante con tu número de pedido.</div></div>` : ""}</div>`;
    $("#drawerFoot").innerHTML = `<button class="btn ghost block" id="newOrder">Seguir comprando</button>`;
    cart = []; save();
  }

  // ---------- Eventos ----------
  $("#drawer").addEventListener("click", e => {
    if (e.target.closest("[data-close-drawer]")) return closeDrawer();
    if (e.target.closest("#backBtn")) { view = "cart"; return drawDrawer(); }
    if (e.target.closest("#toCheckout")) { view = "checkout"; drawDrawer(); $("#drawerBody").scrollTop = 0; return; }
    if (e.target.closest("#sendWa")) return send();
    if (e.target.closest("#newOrder")) return closeDrawer();
    const q = e.target.closest("[data-lq]");
    if (q) { const l = cart.find(x => x.key === q.dataset.k); l.qty = Math.max(1, Math.min(20, l.qty + +q.dataset.lq)); save(); return drawCart(); }
    const r = e.target.closest("[data-rm]");
    if (r) { cart = cart.filter(x => x.key !== r.dataset.rm); save(); return drawCart(); }
  });
  $("#drawer").addEventListener("input", e => {
    const el = e.target; if (!el.name) return;
    form[el.name] = el.value; save();
    el.closest(".field")?.classList.remove("err");
  });
  $("#drawer").addEventListener("change", e => {
    const el = e.target; if (!el.name) return;
    form[el.name] = el.value; save();
    if (el.type === "radio" || el.tagName === "SELECT") {
      const y = $("#drawerBody").scrollTop; drawCheckout(); $("#drawerBody").scrollTop = y;
    }
  });
  $("#filters").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (b) { query = ""; goCat(b.dataset.f); } });
  $("#grid").addEventListener("click", e => {
    const l = e.target.closest(".linkish[data-f]"); if (l) { query = ""; return goCat(l.dataset.f); }
    const q = e.target.closest("[data-qadd]");
    if (q) { e.stopPropagation(); const img = q.closest(".card").querySelector(".ph img"); window.ecosFx && window.ecosFx.fly(img); addToCart(q.dataset.qadd, null, 1); return; }
    const c = e.target.closest(".card"); if (c && byId[c.dataset.id].stock) openProduct(c.dataset.id);
  });
  $("#searchBtn").addEventListener("click", e => { e.stopPropagation(); openSearch(); });
  $("#search").addEventListener("click", e => {
    if (e.target.closest("[data-sclose]")) return closeSearch();
    const s = e.target.closest("[data-sug]"); if (s) { $("#searchInput").value = s.dataset.sug; return liveSearch(); }
    const it = e.target.closest("[data-sid]"); if (it) { closeSearch(); return openProduct(it.dataset.sid); }
    if (e.target.closest("[data-sall]")) return doSearch($("#searchInput").value);
  });
  $("#searchInput").addEventListener("input", liveSearch);
  $("#searchForm").addEventListener("submit", e => { e.preventDefault(); doSearch($("#searchInput").value); });
  document.addEventListener("keydown", e => { if ((e.key === "/" || (e.key === "k" && (e.ctrlKey || e.metaKey))) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); } });
  $("#cartBtn").addEventListener("click", () => openDrawer());
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeProduct(); closeDrawer(); closeSearch(); } });
  window.addEventListener("hashchange", route);
  function route() {
    const m = location.hash.match(/^#producto\/(.+)$/); if (m && byId[m[1]]) return openProduct(m[1], false);
    const c = location.hash.match(/^#categoria\/(.+)$/); if (c) { const cat = CATS.find(x => slug(x) === c[1]); if (cat && filtro !== cat) { filtro = cat; renderFilters(); renderGrid(); setTimeout(() => $("#catalogo").scrollIntoView(), 50); } }
  }

  let tt;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => (t.hidden = true), 2200); }

  // Footer
  const num = String(C.whatsapp || "").replace(/\D/g, "");
  $("#footContact").innerHTML = `${num ? `<a href="https://wa.me/${num}" target="_blank" rel="noopener">WhatsApp</a><br><a href="https://wa.me/${num}?text=${encodeURIComponent("Hola! Quiero usar el botón de arrepentimiento para mi pedido N° ")}" target="_blank" rel="noopener">Botón de arrepentimiento</a><br>` : ""}<a href="https://instagram.com/${esc(C.instagram)}" target="_blank" rel="noopener">@${esc(C.instagram)}</a>`;
  $("#year").textContent = new Date().getFullYear();

  function renderHow() {
    const p = byId["ecos-pro-2"] || PRODS.find(x => x.precio) || PRODS[0];
    const pr = p.precio || 0, tr = transf(pr), two = p.pack ? p.pack.precio : pr * 2 * 0.85, twoT = transf(two);
    const cuota = n => money(n / C.cuotasSinInteres);
    const sj = C.sanJuan || {}, tf = C.transferencia || {};
    const S = [
      { t: "Elegí tu producto", d: `Tocá el producto para ver fotos, colores y precio. Elegí la cantidad y tocá <b>Agregar al carrito</b>.`,
        ej: `Ejemplo: entrás a <b>${esc(p.nombre)}</b> y lo agregás. Por transferencia sale ${money(tr)}${p.pack ? ` y si llevás ${p.pack.cantidad}, ${money(twoT)} los dos` : ""}.`,
        m: `<div class="mk mk-card"><img src="${esc(cover(p))}" alt=""><div><div class="mk-n">${esc(p.nombre)}</div><div class="mk-pb">${money(tr)}<small>pagando por transferencia</small></div><div class="mk-btn">Agregar al carrito</div></div></div>` },
      { t: "Revisá tu carrito", d: `Arriba a la derecha está el carrito. Ahí cambiás cantidades y ves el total con cada forma de pago.`,
        ej: p.pack ? `Ejemplo: con ${p.pack.cantidad} ${esc(p.nombre.split(" (")[0])} el total es ${money(twoT)} por transferencia, o ${money(two)} con tarjeta en ${C.cuotasSinInteres} cuotas de ${cuota(two)}.` : `Ejemplo: con 2 productos tenés 15% OFF automático.`,
        m: `<div class="mk"><div class="mk-line"><img src="${esc(cover(p))}" alt=""><span>${esc(p.nombre.split(" (")[0])}<small>Cantidad: 2</small></span><b>${money(two)}</b></div><div class="mk-tot"><small>Total pagando por transferencia</small>${money(twoT)}</div></div>` },
      { t: "Completá tus datos", d: `Nombre, teléfono y dónde estás. No hace falta crear cuenta.`,
        ej: `<b>Si sos de San Juan:</b> retirás sin cargo${sj.direccionRetiro ? ` en ${esc(sj.direccionRetiro)}` : " en el local"} o te lo mandamos por Uber Moto (te cotizamos el envío).<br><b>Si sos de otra provincia:</b> ponés DNI, dirección y código postal, y te lo mandamos por Correo Argentino en 4 a 6 días hábiles (te cotizamos el envío según tu dirección).`,
        m: `<div class="mk"><div class="mk-in">Juan Pérez</div><div class="mk-in">264 512 3456</div><div class="mk-seg"><span class="on">San Juan</span><span>Otra provincia</span></div></div>` },
      { t: "Elegí cómo pagar", d: `Vas a ver el total exacto de cada opción antes de enviar el pedido.`,
        ej: `<b>Transferencia:</b> 20% OFF${tf.alias ? ` (alias ${esc(tf.alias)})` : ""}. <b>Efectivo:</b> 20% OFF, solo en San Juan. <b>Débito o crédito:</b> hasta ${C.cuotasSinInteres} cuotas sin interés, te mandamos un link de pago de Mercado Pago.`,
        m: `<div class="mk"><div class="mk-pay on"><i></i>Transferencia<b class="red">${money(tr)}</b></div><div class="mk-pay"><i></i>Crédito ${C.cuotasSinInteres} cuotas<b>${money(pr)}</b></div><div class="mk-pay"><i></i>Débito<b>${money(pr)}</b></div></div>` },
      { t: "Enviá el pedido por WhatsApp", d: `Tocá <b>Enviar pedido por WhatsApp</b>: se abre el chat con todo el pedido ya escrito. Solo tenés que mandarlo.`,
        ej: `Te respondemos confirmando el stock. Si pagás por transferencia, nos mandás el comprobante; si es con tarjeta, te pasamos el link de pago. Después te pasamos el código de seguimiento o coordinamos el retiro.`,
        m: `<div class="mk mk-wa"><div class="mk-bub"><b>Nuevo pedido · Ecos Shop</b><br>Pedido N° EC-1212-1630<br>• 1 x ${esc(p.nombre.split(" (")[0])} — ${money(pr)}<br>Descuento transferencia (20%)<br><b>Total: ${money(tr)}</b><br>Entrega: retiro en el local<span class="mk-time">16:30 ✓✓</span></div></div>` },
    ];
    $("#steps").innerHTML = S.map((s, i) => `<li class="step-card"><div class="step-txt"><span class="step-n">${i + 1}</span><h3>${s.t}</h3><p>${s.d}</p><p class="step-ej">${s.ej}</p></div><div class="step-mk" aria-hidden="true">${s.m}</div></li>`).join("");
    const num = String(C.whatsapp || "").replace(/\D/g, "");
    if (num) $("#howWa").href = `https://wa.me/${num}?text=${encodeURIComponent("Hola! Tengo una duda sobre cómo comprar en la web")}`; else $("#howWa").remove();
  }
  function renderContact() {
    const num = String(C.whatsapp || "").replace(/\D/g, ""), sj = C.sanJuan || {};
    const pretty = num ? "+" + num.replace(/^(\d{2})(\d)(\d{4})(\d{2})(\d{4})$/, "$1 $2 $3 $4-$5") : "";
    $("#contactGrid").innerHTML = `
      ${num ? `<a class="ccard" href="https://wa.me/${num}?text=${encodeURIComponent("Hola! Quiero hacer una consulta")}" target="_blank" rel="noopener"><b>WhatsApp</b><span>${pretty}</span><small>Consultas, pedidos y seguimiento</small></a>` : ""}
      <a class="ccard" href="https://instagram.com/${esc(C.instagram)}" target="_blank" rel="noopener"><b>Instagram</b><span>@${esc(C.instagram)}</span><small>Novedades y promos</small></a>
      ${sj.direccionRetiro ? `<a class="ccard" href="${esc(sj.mapaRetiro || "#")}" target="_blank" rel="noopener"><b>Retiro en San Juan</b><span>${esc(sj.direccionRetiro)}</span><small>Coordinamos día y horario por WhatsApp · Ver en Google Maps</small></a>` : ""}
      <div class="ccard"><b>Envíos</b><span>A todo el país</span><small>Correo Argentino, despacho en 24 h hábiles. En San Juan, Uber Moto.</small></div>`;
  }

  renderNav(); renderFilters(); renderGrid(); updateBadge(); renderHow(); renderContact(); route();
  syncApp();

  // ---------- Stock y precios desde la app de gestión ----------
  function syncApp() {
    if (!C.urlApp || !window.fetch) return;
    const ctl = window.AbortController ? new AbortController() : null;
    const to = setTimeout(() => ctl && ctl.abort(), 8000);
    fetch(C.urlApp + (C.urlApp.includes("?") ? "&" : "?") + "api=web", ctl ? { signal: ctl.signal } : {})
      .then(r => r.json()).then(d => {
        clearTimeout(to);
        const S = (d && d.productos) || {};
        const has = k => k && Object.prototype.hasOwnProperty.call(S, k);
        const apply = (o, k) => { const x = S[k]; if (typeof x.stock === "number") o.stock = x.stock > 0; if (x.precio > 0) o.precio = x.precio; if ("antes" in x) o.antes = x.antes > 0 ? x.antes : null; };
        window.PRODUCTOS.forEach(p => {
          if (has(p.sku)) { apply(p, p.sku); if (S[p.sku].visible === false) p.visible = false; }
          (p.colores || []).forEach(c => { if (has(c.sku)) { const x = S[c.sku]; if (typeof x.stock === "number") c.stock = x.stock > 0; if (x.precio > 0) p.precio = x.precio; } });
          if (p.colores && p.colores.every(c => c.stock === false)) p.stock = false; else if (p.colores) p.stock = true;
        });
        // Kits armados en la app que no están en productos.js
        const known = new Set();
        window.PRODUCTOS.forEach(p => { if (p.sku) known.add(p.sku); (p.colores || []).forEach(c => c.sku && known.add(c.sku)); });
        const imgOf = sku => { for (const p of window.PRODUCTOS) { if (p.sku === sku) return p.imagenes || []; const c = (p.colores || []).find(c => c.sku === sku); if (c) return c.imagenes || []; } return []; };
        const nameOf = sku => { for (const p of window.PRODUCTOS) { if (p.sku === sku) return p.nombre; const c = (p.colores || []).find(c => c.sku === sku); if (c) return p.nombre + " · " + c.nombre; } return ""; };
        Object.keys(S).forEach(k => {
          const x = S[k]; if (known.has(k) || !Array.isArray(x.kit) || x.visible === false || !x.nombre) return;
          const comps = x.kit.filter(c => c && c.sku);
          const imgs = [].concat(...comps.map(c => imgOf(c.sku).slice(0, 2)));
          const lis = comps.map(c => `<li>${Math.max(1, +c.q || 1)} x ${esc(nameOf(c.sku) || c.sku)}</li>`).join("");
          window.PRODUCTOS.push({ id: "kit-" + slug(k), sku: k, nombre: String(x.nombre), categoria: "Kits", precio: x.precio > 0 ? x.precio : null, antes: x.antes > 0 ? x.antes : null,
            stock: typeof x.stock === "number" ? x.stock > 0 : true, visible: true, sinDescuentoCantidad: true, imagenes: imgs,
            descripcion: `<p><strong>Kit armado para regalar o tener todo listo.</strong></p><h3>Incluye</h3><ul>${lis}</ul>` });
        });
        PRODS = window.PRODUCTOS.filter(p => p.visible !== false);
        CATS = orderCats(PRODS.map(p => p.categoria)); renderNav(); renderFilters();
        byId = Object.fromEntries(window.PRODUCTOS.map(p => [p.id, p]));
        cart = load(KEY, []).filter(l => byId[l.id]); updateBadge();
        renderGrid();
        renderHow();
        if (!$("#drawer").hidden && view === "cart") drawCart();
        if ($("#productModal").hidden) route();
      }).catch(() => clearTimeout(to));
  }
})();
