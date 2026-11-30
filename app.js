/* KEBAB & GO · MVP Sprint 3. Aplicación independiente, 100 % simulada y sin APIs. */
"use strict";
// Establecimientos y direcciones comprobables; cartas y tarifas SOLO DE DEMOSTRACIÓN.
const exampleMenu = [
  { name: "Döner clásico", price: 6.5, emoji: "🥙" },
  { name: "Dürüm de pollo", price: 7.25, emoji: "🌯" },
  { name: "Menú con patatas y bebida", price: 9.9, emoji: "🍟" },
  { name: "Falafel", price: 6.1, emoji: "🧆" },
  { name: "Patatas", price: 2.9, emoji: "🍟" },
  { name: "Refresco", price: 1.85, emoji: "🥤" },
];
const restaurants = [
  {
    id: "house",
    name: "Kebab House desde 1978",
    address: "Calle de Meléndez Valdés, 67, 28015 Madrid, España",
    area: "chamberi",
    photo: "assets/local-sultan.jpg",
    emoji: "🥙",
    base: 6.5,
    uber: "https://www.ubereats.com/es/store/kebab-house/QrvhzP_rWSClOdfTGhhFvg",
  },
  {
    id: "arenal",
    name: "Bósforos Turkish Arenal",
    address: "Calle del Arenal, 18, 28013 Madrid, España",
    area: "centro",
    photo: "assets/local-bosforo.jpg",
    emoji: "🌯",
    base: 6.8,
  },
  {
    id: "hortaleza",
    name: "Bósforos Turkish Hortaleza",
    address: "Calle de Hortaleza, 6, 28004 Madrid, España",
    area: "centro",
    photo: "assets/local-anatolia.jpg",
    emoji: "🥙",
    base: 6.6,
  },
  {
    id: "random",
    name: "Random Kebab - Comandante Morenas",
    address: "Calle del Comandante de las Morenas, 3, 28013 Madrid, España",
    area: "centro",
    photo: "assets/local-kapadokya.jpg",
    emoji: "🌯",
    base: 7.0,
    uber: "https://www.ubereats.com/es/store/random-kebab-comandante-morenas/ybDChyGFXW6uAuT96K5jRQ",
  },
  {
    id: "embajador",
    name: "Kebab Embajador",
    address: "Calle de Embajadores, 130, 28045 Madrid, España",
    area: "delicias",
    photo: "assets/local-mezze.jpg",
    emoji: "🥙",
    base: 6.4,
    uber: "https://www.ubereats.com/es/store/kebab-embajador-madrid/Dh8ClE0SVmm1BY1LjP8iDw",
  },
  {
    id: "nemrut",
    name: "Restaurante Nemrut Kebap",
    address: "Calle de Vergara, 1, 28013 Madrid, España",
    area: "centro",
    photo: "assets/local-pitanova.jpg",
    emoji: "🌯",
    base: 7.1,
    uber: "https://www.ubereats.com/es/store/restaurante-nemrut-kebap/XKK3nTVYQJ621BIxv_0QAA",
  },
].map((r) => ({
  ...r,
  menu: exampleMenu.map((p, i) => ({
    ...p,
    price: Math.round((p.price + r.base - 6.5) * 100) / 100,
  })),
}));
const mapUrl = (r) =>
  "https://www.google.com/maps?q=" +
  encodeURIComponent(r.name + ", " + r.address);
const mapEmbedUrl = (r) =>
  "https://www.google.com/maps?q=" +
  encodeURIComponent(r.name + ", " + r.address) +
  "&output=embed";
const providerFees = [
  {
    name: "En el local",
    description: "Recogida presencial",
    markup: 0,
    delivery: 0,
    service: 0,
    icon: "🏪",
  },
  {
    name: "Glovo",
    description: "Tarifas simuladas",
    markup: 0.12,
    delivery: 2.5,
    service: 1.2,
    icon: "🛵",
  },
  {
    name: "Uber Eats",
    description: "Tarifas simuladas",
    markup: 0.09,
    delivery: 2.95,
    service: 0.95,
    icon: "🚴",
  },
  {
    name: "Just Eat",
    description: "Tarifas simuladas",
    markup: 0.06,
    delivery: 1.99,
    service: 1.0,
    icon: "📦",
  },
];
const state = {
  zone: "todos",
  sort: "name",
  selected: "house",
  carts: Object.fromEntries(restaurants.map((r) => [r.id, {}])),
  compare: false,
  decision: null,
  search: "",
};
const $ = (id) => document.getElementById(id);
const money = (x) =>
  x.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
const selected = () => restaurants.find((r) => r.id === state.selected);
const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const filtered = () =>
  restaurants
    .filter(
      (r) =>
        (state.zone === "todos" || state.zone === r.area) &&
        r.name
          .toLocaleLowerCase("es")
          .includes(state.search.toLocaleLowerCase("es")),
    )
    .sort((a, b) =>
      state.sort === "price"
        ? a.base - b.base
        : a.name.localeCompare(b.name, "es"),
    );
const basket = () => state.carts[state.selected];
const quantity = () => Object.values(basket()).reduce((a, b) => a + b, 0);
const subtotal = () =>
  selected().menu.reduce((sum, p, i) => sum + p.price * (basket()[i] || 0), 0);
function renderExplore() {
  const visible = filtered();
  $("resultCount").textContent =
    `${visible.length} establecimiento${visible.length === 1 ? "" : "s"} real${visible.length === 1 ? "" : "es"} encontrado${visible.length === 1 ? "" : "s"}`;
  $("restaurantList").innerHTML = visible.length
    ? visible
        .map(
          (r) =>
            `<button class="restCard ${r.id === state.selected ? "selected" : ""}" data-select="${r.id}" aria-pressed="${r.id === state.selected}"><span class="photoWrap"><img class="restPhoto" src="${r.photo}" alt="Fotografía decorativa, no es el local real" loading="lazy"></span><span class="restText"><strong>${r.name}</strong><small>📍 ${r.address}</small><small>Menú de prueba desde ${money(r.base)}</small></span><span class="restArrow">${state.selected === r.id ? "✓" : "→"}</span></button>`,
        )
        .join("")
    : '<div class="emptyState">No encontramos restaurantes en esta búsqueda. Prueba otra zona o nombre.</div>';
  document
    .querySelectorAll("[data-select]")
    .forEach((el) =>
      el.addEventListener("click", () => selectRestaurant(el.dataset.select)),
    );
  const r = selected();
  if ($("realMapFrame").dataset.restaurant !== r.id) {
    $("realMapFrame").src = mapEmbedUrl(r);
    $("realMapFrame").dataset.restaurant = r.id;
  }
  $("mapLink").href = mapUrl(r);
  $("mapAddress").textContent = r.address;
}
function selectRestaurant(id) {
  state.selected = id;
  state.compare = false;
  state.decision = null;
  renderAll();
  $("pedido").scrollIntoView({ behavior: "smooth", block: "start" });
}
function renderMenu() {
  const r = selected();
  $("menuHeader").innerHTML =
    `<span class="kicker">RESTAURANTE REAL · CARTA ILUSTRATIVA</span><h3>${r.emoji} ${r.name}</h3><p>📍 ${r.address}</p><a class="miniMapLink" href="${mapUrl(r)}" target="_blank" rel="noopener noreferrer">Ver cómo llegar ↗</a>`;
  $(`menuItems`).innerHTML = r.menu
    .map(
      (p, i) =>
        `<article class="menuItem"><span class="itemArt">${p.emoji}</span><div class="itemInfo"><h4>${p.name}</h4><strong>${money(p.price)}</strong></div><div class="qty"><button data-qty="-1" data-index="${i}" aria-label="Quitar ${p.name}" ${!(basket()[i] || 0) ? "disabled" : ""}>−</button><b>${basket()[i] || 0}</b><button data-qty="1" data-index="${i}" aria-label="Añadir ${p.name}">+</button></div></article>`,
    )
    .join("");
  document
    .querySelectorAll("[data-qty]")
    .forEach((btn) =>
      btn.addEventListener("click", () =>
        changeQty(+btn.dataset.index, +btn.dataset.qty),
      ),
    );
}
function changeQty(index, delta) {
  basket()[index] = Math.max(0, (basket()[index] || 0) + delta);
  state.compare = false;
  state.decision = null;
  renderAll();
}
function renderCart() {
  const r = selected();
  let lines = [];
  r.menu.forEach((p, i) => {
    const n = basket()[i] || 0;
    if (n)
      lines.push(
        `<div class="cartLine"><span>${n} × ${p.name}</span><span>${money(n * p.price)}</span></div>`,
      );
  });
  $("topCount").textContent = quantity();
  $("cartContents").innerHTML = lines.length
    ? `${lines.join("")}<div class="cartTotal"><span>Subtotal</span><span>${money(subtotal())}</span></div>`
    : '<div class="cartEmpty">Todavía no has añadido productos. ¡Elige tu kebab favorito!</div>';
  $("compareBtn").disabled = !quantity();
}
function getPrices() {
  const base = subtotal();
  return providerFees
    .map((p) => {
      const items = base * (1 + p.markup),
        total = Math.round((items + p.delivery + p.service) * 100) / 100;
      return { ...p, items, total };
    })
    .sort((a, b) => a.total - b.total);
}
function renderCompare() {
  if (!state.compare || !quantity()) {
    $("comparison").hidden = true;
    $("compareEmpty").hidden = false;
    return;
  }
  $("comparison").hidden = false;
  $("compareEmpty").hidden = true;
  const values = getPrices();
  const cheapest = values[0].total;
  const expensive = values.at(-1).total;
  $("comparison").innerHTML =
    `<div class="compareSummary"><div><span class="kicker">COMPARACIÓN DE TU PEDIDO</span><strong>${selected().name} · ${quantity()} producto${quantity() !== 1 ? "s" : ""}</strong><p>Cuatro formas de comprar el mismo pedido</p></div><span class="saving">Hasta ${money(expensive - cheapest)} de diferencia</span></div><div class="compareGrid">${values.map((p, i) => `<article class="compareCard ${i === 0 ? "best" : ""}">${i === 0 ? '<span class="winner">★ PRECIO MÁS BAJO</span>' : ""}<div class="provider">${p.icon} ${p.name}</div><div class="providerSub">${p.description}</div><div class="totalPrice">${money(p.total)}</div><div class="feeLine"><span>Productos</span><b>${money(p.items)}</b></div><div class="feeLine"><span>Envío</span><b>${money(p.delivery)}</b></div><div class="feeLine"><span>Servicio</span><b>${money(p.service)}</b></div><div class="overprice">${i === 0 ? "La opción de menor coste" : `+${money(p.total - cheapest)} respecto a la más barata`}</div><button type="button" class="chooseProvider ${i === 0 ? "recommended" : ""}" data-provider="${p.name}">Elegir esta opción →</button></article>`).join("")}</div><p class="tiny">Comparación ilustrativa con tarifas ficticias; no son precios ni ofertas reales de las plataformas. Esta demo no tramita pedidos.</p>`;
  document
    .querySelectorAll("[data-provider]")
    .forEach((btn) =>
      btn.addEventListener("click", () => chooseProvider(btn.dataset.provider)),
    );
}
function chooseProvider(name) {
  const provider = getPrices().find((p) => p.name === name);
  if (!provider) return;
  state.decision = provider.name;
  renderDecision();
  $("decision").scrollIntoView({ behavior: "smooth", block: "start" });
}
function renderDecision() {
  const section = $("decision");
  if (!state.decision || !quantity() || !state.compare) {
    section.hidden = true;
    return;
  }
  const values = getPrices();
  const provider = values.find((p) => p.name === state.decision);
  if (!provider) {
    section.hidden = true;
    return;
  }
  const mostExpensive = values.at(-1).total;
  const minimum = values[0].total;
  const lines = selected()
    .menu.map((p, i) => ({ name: p.name, qty: basket()[i] || 0 }))
    .filter((p) => p.qty);
  section.hidden = false;
  $("decisionContent").innerHTML =
    `<div class="decisionBadge">✓ OPCIÓN SELECCIONADA · SIMULACIÓN</div><div class="decisionRestaurant"><img src="${selected().photo}" alt="Imagen ilustrativa del restaurante"><div><span class="kicker">${selected().name}</span><h3>${provider.icon} ${provider.name}</h3><p>${lines.map((p) => `${p.qty} × ${p.name}`).join(" · ")}</p></div></div><div class="decisionTotals"><div><span>Coste final estimado</span><strong>${money(provider.total)}</strong></div><div><span>${provider.total === minimum ? "Diferencia respecto a la opción más cara" : "Diferencia respecto al precio más bajo"}</span><strong class="${provider.total === minimum ? "good" : ""}">${provider.total === minimum ? `${money(mostExpensive - provider.total)} menos` : `+${money(provider.total - minimum)}`}</strong></div></div><p class="decisionNote">El establecimiento es real, pero el menú y los importes son de demostración. La página externa no recibirá el carrito automáticamente.</p>${provider.name === "En el local" ? `<a class="btn primary externalOrder" target="_blank" rel="noopener noreferrer" href="${mapUrl(selected())}">📍 Cómo llegar al restaurante ↗</a>` : provider.name === "Uber Eats" && selected().uber ? `<a class="btn primary externalOrder" target="_blank" rel="noopener noreferrer" href="${selected().uber}">🛵 Ver restaurante en Uber Eats ↗</a>` : `<a class="btn primary externalOrder" target="_blank" rel="noopener noreferrer" href="${provider.name === "Glovo" ? "https://glovoapp.com/" : provider.name === "Just Eat" ? "https://www.just-eat.es/" : "https://www.ubereats.com/es"}">🔎 Buscar en ${provider.name} ↗</a>`}<p class="tiny">Comprueba disponibilidad, menú y precios reales antes de comprar.</p>`;
}
function resetOrder() {
  state.carts[state.selected] = {};
  state.decision = null;
  state.compare = false;
  renderAll();
  $("explorar").scrollIntoView({ behavior: "smooth", block: "start" });
}
function renderAll() {
  renderExplore();
  renderMenu();
  renderCart();
  renderCompare();
  renderDecision();
}
$("zone").addEventListener("change", (e) => {
  state.zone = e.target.value;
  state.compare = false;
  state.decision = null;
  const visible = filtered();
  if (visible.length && !visible.some((r) => r.id === state.selected))
    state.selected = visible[0].id;
  renderAll();
});
$("sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderExplore();
});
$("searchRestaurant").addEventListener("input", (e) => {
  state.search = e.target.value.trim();
  renderExplore();
});
$("backCompare").addEventListener("click", () =>
  $("comparar").scrollIntoView({ behavior: "smooth", block: "start" }),
);
$("newOrder").addEventListener("click", resetOrder);

$("compareBtn").addEventListener("click", () => {
  state.compare = true;
  state.decision = null;
  renderCompare();
  renderDecision();
  $("comparar").scrollIntoView({ behavior: "smooth", block: "start" });
});
$("cartTop").addEventListener("click", () =>
  $("pedido").scrollIntoView({ behavior: "smooth", block: "start" }),
);
$("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  $("themeBtn").textContent = document.body.classList.contains("dark")
    ? "☀"
    : "☾";
});
renderAll();
