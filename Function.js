const MENU = [
  {
    id: 1,
    name: "Chicken Teriyaki Bowl",
    stall: "Stall 3 • 8–10 min prep",
    category: "Rice Meals",
    price: 125,
    rating: "4.9",
    cal: "540 kcal",
    badge: "Best Seller",
    badgeHot: true,
    icon: "🍱",
    desc: "Char-grilled chicken thigh glazed in house teriyaki over steamed Japanese rice with sesame slaw.",
    addons: [
      { id: "rice", label: "Extra Steamed Rice", price: 20 },
      { id: "egg", label: "Soft-Boiled Egg", price: 18 },
      { id: "mayo", label: "Spicy Mayo Cup", price: 12 }
    ]
  },
  {
    id: 2,
    name: "Beef Tapa Rice",
    stall: "Stall 1 • 9 min prep",
    category: "Rice Meals",
    price: 135,
    rating: "4.8",
    cal: "610 kcal",
    badge: "Campus Hit",
    badgeHot: true,
    icon: "🥩",
    desc: "Savory-sweet cured beef slices served with garlic fried rice, fried egg, and spiced vinegar.",
    addons: [
      { id: "rice", label: "Extra Garlic Rice", price: 25 },
      { id: "egg", label: "Extra Fried Egg", price: 18 },
      { id: "atchara", label: "Side Atchara", price: 15 }
    ]
  },
  {
    id: 3,
    name: "Crispy Pork Sisig Combo",
    stall: "Stall 1 • 10 min prep",
    category: "Combos",
    price: 155,
    rating: "4.9",
    cal: "690 kcal",
    badge: "With Drink",
    badgeHot: true,
    icon: "🍛",
    desc: "Sizzling crispy pork sisig with calamansi, chili, plain rice, and an iced calamansi tea.",
    addons: [
      { id: "rice", label: "Extra Rice", price: 20 },
      { id: "egg", label: "Topped Egg", price: 18 }
    ]
  },
  {
    id: 4,
    name: "Teriyaki & Matcha Duo",
    stall: "Stall 3 + Brew • 9 min prep",
    category: "Combos",
    price: 195,
    rating: "4.9",
    cal: "680 kcal",
    badge: "Save ₱15",
    badgeHot: false,
    icon: "🥢",
    desc: "Full Chicken Teriyaki Bowl paired with a refreshing 16oz Iced Matcha Latte ready together at Counter B.",
    addons: [
      { id: "oat", label: "Upgrade to Oat Milk", price: 25 },
      { id: "rice", label: "Extra Rice", price: 20 }
    ]
  },
  {
    id: 5,
    name: "Cheese Quesadilla",
    stall: "Stall 2 • 4–5 min prep",
    category: "Snacks",
    price: 95,
    rating: "4.7",
    cal: "390 kcal",
    badge: "Fast Prep",
    badgeHot: false,
    icon: "🌮",
    desc: "Toasted flour tortilla stuffed with melted cheddar, mozzarella, and mild roasted salsa.",
    addons: [
      { id: "jalapeno", label: "Pickled Jalapeños", price: 12 },
      { id: "cheese", label: "Extra Cheese Dip", price: 20 }
    ]
  },
  {
    id: 6,
    name: "Crispy Chicken Tenders",
    stall: "Stall 2 • 6 min prep",
    category: "Snacks",
    price: 105,
    rating: "4.8",
    cal: "450 kcal",
    badge: "",
    badgeHot: false,
    icon: "🍗",
    desc: "Three golden-fried chicken strips served with honey mustard or smoky BBQ dipping sauce.",
    addons: [
      { id: "fries", label: "Add Small Fries", price: 35 },
      { id: "sauce", label: "Extra Dipping Sauce", price: 12 }
    ]
  },
  {
    id: 7,
    name: "Iced Matcha Latte",
    stall: "Campus Brew • 3 min prep",
    category: "Drinks",
    price: 85,
    rating: "4.9",
    cal: "160 kcal",
    badge: "Fast Prep",
    badgeHot: false,
    icon: "🍵",
    desc: "Ceremonial-grade Uji matcha whisked over chilled milk and light cane syrup.",
    addons: [
      { id: "oat", label: "Oat Milk Substitute", price: 25 },
      { id: "espresso", label: "Add Espresso Shot", price: 30 }
    ]
  },
  {
    id: 8,
    name: "Spanish Iced Latte",
    stall: "Campus Brew • 3 min prep",
    category: "Drinks",
    price: 90,
    rating: "4.8",
    cal: "190 kcal",
    badge: "",
    badgeHot: false,
    icon: "🧋",
    desc: "Double shot campus roast espresso layered over creamy condensed milk and ice.",
    addons: [
      { id: "shot", label: "Extra Espresso Shot", price: 30 },
      { id: "oat", label: "Oat Milk Substitute", price: 25 }
    ]
  }
];

const state = {
  onbSlide: 0,
  category: "All",
  search: "",
  // Array of tray entries: { key, itemId, qty, addons: [{id, label, price}], note }
  tray: [],
  slot: "12:15 PM – 12:20 PM",
  payment: "GCash",
  usePerk: false,
  activeOrder: null,
  nextOrderNum: 204,
  stats: {
    orders: 12,
    minutesSaved: 95,
    points: 240
  },
  history: [
    { id: "#SQ-198", summary: "1× Beef Tapa Rice", total: 135, itemId: 2, date: "Yesterday · Counter B" },
    { id: "#SQ-185", summary: "1× Iced Matcha Latte", total: 85, itemId: 7, date: "Dec 16 · Counter B" }
  ],
  sheet: {
    itemId: null,
    qty: 1,
    selectedAddons: new Set()
  }
};

// DOM References
const onboarding = document.getElementById("onboarding");
const onbSlides = document.querySelectorAll(".onb-slide");
const onbDots = document.querySelectorAll("#onb-dots .dot");
const onbNextBtn = document.getElementById("onb-next-btn");
const onbPrevBtn = document.getElementById("onb-prev-btn");
const toastEl = document.getElementById("toast");
const toastMsg = document.getElementById("toast-msg");

const screens = {
  home: document.getElementById("screen-home"),
  schedule: document.getElementById("screen-schedule"),
  orders: document.getElementById("screen-orders"),
  pickup: document.getElementById("screen-pickup"),
  profile: document.getElementById("screen-profile")
};

const tabBtns = document.querySelectorAll(".tab-btn");
let toastTimer = null;

function showToast(message) {
  toastMsg.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

// Onboarding Guide
function updateOnboarding() {
  onbSlides.forEach((el, idx) => el.classList.toggle("active", idx === state.onbSlide));
  onbDots.forEach((el, idx) => el.classList.toggle("active", idx === state.onbSlide));
  onbPrevBtn.style.visibility = state.onbSlide === 0 ? "hidden" : "visible";
  onbNextBtn.textContent = state.onbSlide === onbSlides.length - 1 ? "Start Ordering →" : "Next →";
}

function closeOnboarding() {
  onboarding.classList.remove("active");
  showScreen("home");
}

function openOnboarding() {
  state.onbSlide = 0;
  updateOnboarding();
  onboarding.classList.add("active");
}

onbNextBtn.addEventListener("click", () => {
  if (state.onbSlide < onbSlides.length - 1) {
    state.onbSlide += 1;
    updateOnboarding();
  } else {
    closeOnboarding();
  }
});

onbPrevBtn.addEventListener("click", () => {
  if (state.onbSlide > 0) {
    state.onbSlide -= 1;
    updateOnboarding();
  }
});

document.getElementById("skip-guide-btn").addEventListener("click", closeOnboarding);
document.getElementById("open-guide-btn").addEventListener("click", openOnboarding);
document.getElementById("replay-guide-btn").addEventListener("click", openOnboarding);

// Navigation
function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle("active", key === name);
  });
  tabBtns.forEach((btn) => {
    const target = btn.dataset.tab;
    btn.classList.toggle("active", target === name || (name === "schedule" && target === "home"));
  });

  if (name === "schedule") renderTrayScreen();
  if (name === "orders") renderOrdersScreen();
  if (name === "pickup") renderPickupScreen();
  if (name === "profile") renderProfileScreen();

  const totalCount = getTrayCount();
  document.getElementById("cart-bar").classList.toggle("hidden", name !== "home" || totalCount === 0);
  if (screens[name]) screens[name].scrollTo({ top: 0, behavior: "smooth" });
}

// Tray Helpers
function getTrayCount() {
  return state.tray.reduce((sum, entry) => sum + entry.qty, 0);
}

function getItemQty(itemId) {
  return state.tray
    .filter((entry) => entry.itemId === itemId)
    .reduce((sum, entry) => sum + entry.qty, 0);
}

function getEntryUnitPrice(entry) {
  const item = MENU.find((m) => m.id === entry.itemId);
  if (!item) return 0;
  const addonsTotal = entry.addons.reduce((s, a) => s + a.price, 0);
  return item.price + addonsTotal;
}

function getTraySubtotal() {
  return state.tray.reduce((sum, entry) => sum + getEntryUnitPrice(entry) * entry.qty, 0);
}

function addToTray(itemId, qty = 1, addons = [], note = "") {
  const addonKey = addons.map((a) => a.id).sort().join(",");
  const key = `${itemId}|${addonKey}|${note.trim()}`;
  const existing = state.tray.find((e) => e.key === key);

  if (existing) {
    existing.qty += qty;
  } else {
    state.tray.push({
      key,
      itemId,
      qty,
      addons,
      note: note.trim()
    });
  }
}

function quickDecrementItem(itemId) {
  // Decrement the last matching entry for this item
  for (let i = state.tray.length - 1; i >= 0; i -= 1) {
    if (state.tray[i].itemId === itemId) {
      if (state.tray[i].qty > 1) {
        state.tray[i].qty -= 1;
      } else {
        state.tray.splice(i, 1);
      }
      break;
    }
  }
}

// Render Menu
function renderMenu() {
  const list = document.getElementById("menu-list");
  const filtered = MENU.filter((item) => {
    const matchCat = state.category === "All" || item.category === state.category;
    const matchSearch =
      item.name.toLowerCase().includes(state.search) ||
      item.stall.toLowerCase().includes(state.search) ||
      item.desc.toLowerCase().includes(state.search);
    return matchCat && matchSearch;
  });

  document.getElementById("menu-count").textContent =
    `${filtered.length} item${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        No campus dishes match "<strong>${state.search}</strong>".
        <div><button type="button" class="clear-search-btn" id="clear-empty-search">Clear Search</button></div>
      </div>`;
    return;
  }

  list.innerHTML = filtered
    .map((item) => {
      const qty = getItemQty(item.id);
      const badgeHtml = item.badge
        ? `<span class="tag-badge ${item.badgeHot ? "hot" : ""}">${item.badge}</span>`
        : "";
      const actionHtml =
        qty > 0
          ? `<div class="stepper">
               <button type="button" data-dec="${item.id}" aria-label="Decrease quantity">&minus;</button>
               <span>${qty}</span>
               <button type="button" data-add="${item.id}" aria-label="Increase quantity">+</button>
             </div>`
          : `<button type="button" class="add-btn" data-add="${item.id}">+ Add</button>`;

      return `
        <article class="menu-card" data-open-sheet="${item.id}">
          <div class="menu-thumb" aria-hidden="true">
            ${item.icon}
            ${badgeHtml}
          </div>
          <div class="menu-info">
            <div class="menu-top">
              <strong>${item.name}</strong>
              <span class="rating">★ ${item.rating}</span>
            </div>
            <span class="stall-meta">${item.stall}</span>
            <div class="menu-bottom">
              <span class="price">&#8369;${item.price}</span>
              ${actionHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateCartBar(shouldBump = false) {
  const count = getTrayCount();
  const total = getTraySubtotal();
  const cartBar = document.getElementById("cart-bar");
  const isHome = screens.home.classList.contains("active");

  cartBar.classList.toggle("hidden", count === 0 || !isHome);
  if (shouldBump && count > 0) {
    cartBar.classList.remove("bump");
    void cartBar.offsetWidth;
    cartBar.classList.add("bump");
  }

  document.getElementById("cart-count").textContent = `${count} item${count === 1 ? "" : "s"}`;
  document.getElementById("cart-total").textContent = `₱${total} · Self-Pickup`;
}

// Menu Events
document.getElementById("menu-list").addEventListener("click", (e) => {
  if (e.target.id === "clear-empty-search") {
    clearSearch();
    return;
  }

  const addBtn = e.target.closest("[data-add]");
  const decBtn = e.target.closest("[data-dec]");

  if (addBtn) {
    e.stopPropagation();
    const id = Number(addBtn.dataset.add);
    const wasZero = getItemQty(id) === 0;
    addToTray(id, 1);
    if (wasZero) {
      const item = MENU.find((m) => m.id === id);
      if (item) showToast(`Added ${item.name} to tray`);
    }
    renderMenu();
    updateCartBar(true);
    return;
  }

  if (decBtn) {
    e.stopPropagation();
    const id = Number(decBtn.dataset.dec);
    quickDecrementItem(id);
    renderMenu();
    updateCartBar(true);
    return;
  }

  const card = e.target.closest("[data-open-sheet]");
  if (card) {
    openItemSheet(Number(card.dataset.openSheet));
  }
});

document.getElementById("category-pills").addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-pill");
  if (!btn) return;
  state.category = btn.dataset.cat;
  document.querySelectorAll(".cat-pill").forEach((p) => p.classList.toggle("active", p === btn));
  renderMenu();
});

const searchInput = document.getElementById("search-input");
const searchClearBtn = document.getElementById("search-clear-btn");

function clearSearch() {
  state.search = "";
  searchInput.value = "";
  searchClearBtn.classList.add("hidden");
  renderMenu();
}

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  searchClearBtn.classList.toggle("hidden", state.search.length === 0);
  renderMenu();
});

searchClearBtn.addEventListener("click", clearSearch);

// Item Customization Sheet
const sheetBackdrop = document.getElementById("item-sheet-backdrop");
const sheetAddonsList = document.getElementById("sheet-addons-list");
const sheetNoteInput = document.getElementById("sheet-note");

function openItemSheet(itemId) {
  const item = MENU.find((m) => m.id === itemId);
  if (!item) return;

  state.sheet.itemId = itemId;
  state.sheet.qty = 1;
  state.sheet.selectedAddons = new Set();
  sheetNoteInput.value = "";

  document.getElementById("sheet-icon").textContent = item.icon;
  document.getElementById("sheet-stall").textContent = item.stall;
  document.getElementById("sheet-title").textContent = item.name;
  document.getElementById("sheet-rating").textContent = `★ ${item.rating}`;
  document.getElementById("sheet-cal").textContent = item.cal;
  document.getElementById("sheet-desc").textContent = item.desc;

  const addonsSection = document.getElementById("sheet-addons-section");
  if (item.addons && item.addons.length > 0) {
    addonsSection.classList.remove("hidden");
    sheetAddonsList.innerHTML = item.addons
      .map(
        (addon) => `
        <label class="addon-option">
          <span>
            <input type="checkbox" value="${addon.id}" />
            ${addon.label}
          </span>
          <strong>+&#8369;${addon.price}</strong>
        </label>
      `
      )
      .join("");
  } else {
    addonsSection.classList.add("hidden");
    sheetAddonsList.innerHTML = "";
  }

  updateSheetFooter();
  sheetBackdrop.classList.add("open");
  sheetBackdrop.setAttribute("aria-hidden", "false");
}

function closeItemSheet() {
  sheetBackdrop.classList.remove("open");
  sheetBackdrop.setAttribute("aria-hidden", "true");
}

function updateSheetFooter() {
  const item = MENU.find((m) => m.id === state.sheet.itemId);
  if (!item) return;
  let unit = item.price;
  item.addons.forEach((a) => {
    if (state.sheet.selectedAddons.has(a.id)) unit += a.price;
  });
  const total = unit * state.sheet.qty;
  document.getElementById("sheet-qty-val").textContent = state.sheet.qty;
  document.getElementById("sheet-add-btn").textContent = `Add to Tray · ₱${total}`;
}

sheetAddonsList.addEventListener("change", (e) => {
  const checkbox = e.target;
  if (checkbox.type !== "checkbox") return;
  const label = checkbox.closest(".addon-option");
  if (checkbox.checked) {
    state.sheet.selectedAddons.add(checkbox.value);
    label.classList.add("selected");
  } else {
    state.sheet.selectedAddons.delete(checkbox.value);
    label.classList.remove("selected");
  }
  updateSheetFooter();
});

document.getElementById("sheet-inc").addEventListener("click", () => {
  state.sheet.qty += 1;
  updateSheetFooter();
});

document.getElementById("sheet-dec").addEventListener("click", () => {
  if (state.sheet.qty > 1) {
    state.sheet.qty -= 1;
    updateSheetFooter();
  }
});

document.getElementById("sheet-add-btn").addEventListener("click", () => {
  const item = MENU.find((m) => m.id === state.sheet.itemId);
  if (!item) return;
  const chosenAddons = item.addons.filter((a) => state.sheet.selectedAddons.has(a.id));
  addToTray(item.id, state.sheet.qty, chosenAddons, sheetNoteInput.value);
  closeItemSheet();
  renderMenu();
  updateCartBar(true);
  showToast(`Added ${state.sheet.qty}× ${item.name} to tray`);
});

document.getElementById("sheet-close-btn").addEventListener("click", closeItemSheet);
sheetBackdrop.addEventListener("click", (e) => {
  if (e.target === sheetBackdrop) closeItemSheet();
});

// Tray & Schedule Pickup Screen
function renderTrayScreen() {
  const listEl = document.getElementById("tray-list");
  const count = getTrayCount();
  const subtotal = getTraySubtotal();
  const perkToggle = document.getElementById("perk-toggle");

  document.getElementById("schedule-item-count").textContent = count;

  if (count === 0) {
    listEl.innerHTML = `<p class="muted">Your tray is currently empty.</p>`;
  } else {
    listEl.innerHTML = state.tray
      .map((entry, idx) => {
        const item = MENU.find((m) => m.id === entry.itemId);
        if (!item) return "";
        const unit = getEntryUnitPrice(entry);
        const modParts = entry.addons.map((a) => `+${a.label}`);
        if (entry.note) modParts.push(`"${entry.note}"`);
        const modsHtml = modParts.length
          ? `<span class="tray-mods">${modParts.join(" · ")}</span>`
          : "";

        return `
          <div class="tray-item">
            <div class="tray-icon" aria-hidden="true">${item.icon}</div>
            <div class="tray-details">
              <strong>${item.name}</strong>
              ${modsHtml}
            </div>
            <div class="tray-right">
              <span class="tray-price">&#8369;${unit * entry.qty}</span>
              <div class="mini-stepper">
                <button type="button" data-tray-dec="${idx}" aria-label="Decrease">&minus;</button>
                <span>${entry.qty}</span>
                <button type="button" data-tray-inc="${idx}" aria-label="Increase">+</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const discountEligible = state.usePerk && subtotal >= 100;
  if (state.usePerk && subtotal < 100) {
    perkToggle.checked = false;
    state.usePerk = false;
  }

  const discount = discountEligible ? 15 : 0;
  const total = Math.max(0, subtotal - discount);

  document.getElementById("checkout-subtotal").textContent = `₱${subtotal}`;
  document.getElementById("discount-line").style.display = discount > 0 ? "flex" : "none";
  document.getElementById("checkout-total").textContent = `₱${total}`;
  document.getElementById("place-order-btn").disabled = count === 0;
}

document.getElementById("tray-list").addEventListener("click", (e) => {
  const inc = e.target.closest("[data-tray-inc]");
  const dec = e.target.closest("[data-tray-dec]");
  if (inc) {
    const idx = Number(inc.dataset.trayInc);
    state.tray[idx].qty += 1;
  } else if (dec) {
    const idx = Number(dec.dataset.trayDec);
    if (state.tray[idx].qty > 1) {
      state.tray[idx].qty -= 1;
    } else {
      state.tray.splice(idx, 1);
    }
  } else {
    return;
  }

  renderTrayScreen();
  renderMenu();
  updateCartBar();
  if (getTrayCount() === 0) showScreen("home");
});

document.getElementById("clear-tray-btn").addEventListener("click", () => {
  if (state.tray.length === 0) return;
  state.tray = [];
  renderMenu();
  updateCartBar();
  showScreen("home");
  showToast("Tray cleared");
});

document.getElementById("slot-grid").addEventListener("click", (e) => {
  const btn = e.target.closest(".slot-btn");
  if (!btn) return;
  state.slot = btn.dataset.slot;
  document.querySelectorAll(".slot-btn").forEach((b) => b.classList.toggle("active", b === btn));
});

document.getElementById("pay-grid").addEventListener("click", (e) => {
  const btn = e.target.closest(".pay-pill");
  if (!btn) return;
  state.payment = btn.dataset.pay;
  document.querySelectorAll(".pay-pill").forEach((b) => b.classList.toggle("active", b === btn));
});

document.getElementById("perk-toggle").addEventListener("change", (e) => {
  const subtotal = getTraySubtotal();
  if (e.target.checked && subtotal < 100) {
    e.target.checked = false;
    showToast("Add at least ₱100 to use Campus Perk");
    return;
  }
  state.usePerk = e.target.checked;
  renderTrayScreen();
});

// Place Pre-Order
document.getElementById("place-order-btn").addEventListener("click", () => {
  if (getTrayCount() === 0) return;

  const subtotal = getTraySubtotal();
  const discount = state.usePerk && subtotal >= 100 ? 15 : 0;
  const total = Math.max(0, subtotal - discount);
  const note = document.getElementById("kitchen-note").value.trim();

  const summaryParts = state.tray.map((entry) => {
    const item = MENU.find((m) => m.id === entry.itemId);
    return `${entry.qty}× ${item ? item.name : "Item"}`;
  });

  const num = state.nextOrderNum;
  state.nextOrderNum += 1;

  state.activeOrder = {
    id: `#SQ-${num}`,
    pin: `${num}-B`,
    slot: state.slot,
    payment: state.payment,
    total,
    summary: summaryParts.join(" • "),
    firstItemId: state.tray[0].itemId,
    note,
    step: 0
  };

  // Clear tray after placing order
  state.tray = [];
  state.usePerk = false;
  document.getElementById("perk-toggle").checked = false;
  document.getElementById("kitchen-note").value = "";

  renderMenu();
  updateCartBar();
  updateTabBadges();
  showScreen("orders");
  showToast(`Order ${state.activeOrder.id} sent to Counter B!`);
});

// Live Order Status Screen
const etaTexts = [
  "Kitchen received your digital ticket",
  "Stalls are cooking & packing your tray (~4m)",
  "Hot & ready at SkipQ Counter B!"
];
const badgeTexts = ["Confirmed", "Preparing", "Ready"];
const progressWidths = ["33%", "68%", "100%"];

function renderOrdersScreen() {
  const emptyEl = document.getElementById("orders-empty");
  const activeEl = document.getElementById("orders-active");
  const titleEl = document.getElementById("order-id-title");
  const badgeEl = document.getElementById("live-status-badge");

  if (!state.activeOrder) {
    titleEl.textContent = "No Active Order";
    badgeEl.classList.add("hidden");
    emptyEl.classList.remove("hidden");
    activeEl.classList.add("hidden");
    return;
  }

  const order = state.activeOrder;
  titleEl.textContent = `Order ${order.id}`;
  badgeEl.classList.remove("hidden");
  badgeEl.textContent = badgeTexts[order.step];
  badgeEl.classList.toggle("ready", order.step === 2);

  emptyEl.classList.add("hidden");
  activeEl.classList.remove("hidden");

  document.getElementById("status-window").textContent = order.slot;
  document.getElementById("status-pay-badge").textContent = `${order.payment} · Paid`;
  document.getElementById("status-eta").textContent = etaTexts[order.step];
  document.getElementById("order-progress-fill").style.width = progressWidths[order.step];
  document.getElementById("status-total").textContent = `₱${order.total}`;
  document.getElementById("status-items-text").textContent = order.summary;

  const noteEl = document.getElementById("status-note-text");
  if (order.note) {
    noteEl.textContent = `Kitchen Note: "${order.note}"`;
    noteEl.classList.remove("hidden");
  } else {
    noteEl.classList.add("hidden");
  }

  document.querySelectorAll("#status-list .timeline-item").forEach((el, idx) => {
    el.classList.toggle("active", idx <= order.step);
    el.classList.toggle("current", idx === order.step);
  });

  document.getElementById("advance-status-btn").textContent =
    order.step < 2 ? "Simulate Kitchen Progress →" : "Open Counter B QR Pass →";
}

document.getElementById("advance-status-btn").addEventListener("click", () => {
  if (!state.activeOrder) return;
  if (state.activeOrder.step < 2) {
    state.activeOrder.step += 1;
    renderOrdersScreen();
    updateTabBadges();
    if (state.activeOrder.step === 2 && document.getElementById("alerts-toggle").checked) {
      showToast(`Order ${state.activeOrder.id} is ready at Counter B!`);
    }
  } else {
    showScreen("pickup");
  }
});

// Pickup Pass Screen
function renderPickupScreen() {
  const emptyEl = document.getElementById("pickup-empty");
  const activeEl = document.getElementById("pickup-active");

  if (!state.activeOrder) {
    document.getElementById("pickup-empty-title").textContent = "No pickup pass yet";
    document.getElementById("pickup-empty-desc").textContent =
      "Place a pre-order to unlock your express Counter B QR code and PIN.";
    document.getElementById("pickup-empty-cta").textContent = "Go to Menu";
    document.getElementById("pickup-empty-cta").dataset.nav = "home";
    emptyEl.classList.remove("hidden");
    activeEl.classList.add("hidden");
    return;
  }

  const order = state.activeOrder;
  emptyEl.classList.add("hidden");
  activeEl.classList.remove("hidden");

  const banner = document.getElementById("ready-banner");
  const bannerTitle = document.getElementById("ready-banner-title");
  const bannerSub = document.getElementById("ready-banner-sub");
  const pickedBtn = document.getElementById("picked-up-btn");

  if (order.step < 2) {
    banner.classList.add("pending");
    bannerTitle.textContent = "Still Preparing in Kitchen";
    bannerSub.textContent = `Status: ${badgeTexts[order.step]} — wait for Ready alert before heading up.`;
    pickedBtn.textContent = "Check Live Kitchen Status";
  } else {
    banner.classList.remove("pending");
    bannerTitle.textContent = "Your order is Ready!";
    bannerSub.textContent = "Head to SkipQ Counter B — bypass the regular line.";
    pickedBtn.textContent = "Confirm Picked Up at Counter B";
  }

  document.getElementById("pass-order-id").textContent = `Order ${order.id}`;
  document.getElementById("pass-slot").textContent = `${order.slot} · Counter B`;
  document.getElementById("pass-pin").textContent = order.pin;
  document.getElementById("pass-items").textContent = order.summary;
  document.getElementById("pass-paid").textContent = `PAID · ${order.payment}`;
}

document.getElementById("picked-up-btn").addEventListener("click", () => {
  if (!state.activeOrder) return;
  if (state.activeOrder.step < 2) {
    showScreen("orders");
    return;
  }

  const completed = state.activeOrder;
  state.history.unshift({
    id: completed.id,
    summary: completed.summary,
    total: completed.total,
    itemId: completed.firstItemId,
    date: `Today · ${completed.slot.split("–")[0].trim()}`
  });

  state.stats.orders += 1;
  state.stats.minutesSaved += 12;
  state.stats.points += Math.max(10, Math.round(completed.total / 10));
  state.activeOrder = null;

  updateTabBadges();
  showScreen("home");
  showToast(`Picked up ${completed.id}! +SkipQ points earned.`);
});

// Profile Screen
function renderProfileScreen() {
  document.getElementById("stat-orders").textContent = state.stats.orders;
  document.getElementById("stat-saved").textContent = `~${state.stats.minutesSaved}m`;
  document.getElementById("stat-points").textContent = state.stats.points;
  document.getElementById("history-count").textContent = `${state.history.length} orders`;

  const list = document.getElementById("recent-list");
  list.innerHTML = state.history
    .slice(0, 5)
    .map(
      (h) => `
      <div class="recent-item">
        <div>
          <strong>${h.id} · ${h.summary}</strong>
          <span>${h.date} · &#8369;${h.total}</span>
        </div>
        <button type="button" class="reorder-btn" data-reorder="${h.itemId}">Reorder</button>
      </div>
    `
    )
    .join("");
}

document.getElementById("recent-list").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-reorder]");
  if (!btn) return;
  const itemId = Number(btn.dataset.reorder);
  const item = MENU.find((m) => m.id === itemId);
  if (!item) return;
  addToTray(itemId, 1);
  renderMenu();
  updateCartBar(true);
  showScreen("home");
  showToast(`Added ${item.name} back to tray`);
});

function updateTabBadges() {
  const ordersBadge = document.getElementById("orders-badge");
  const pickupBadge = document.getElementById("pickup-badge");

  if (!state.activeOrder) {
    ordersBadge.classList.add("hidden");
    pickupBadge.classList.add("hidden");
  } else {
    ordersBadge.classList.toggle("hidden", state.activeOrder.step === 2);
    pickupBadge.classList.toggle("hidden", state.activeOrder.step < 2);
  }
}

// Global Navigation Bindings
document.getElementById("go-schedule-btn").addEventListener("click", () => showScreen("schedule"));
document.querySelectorAll("[data-nav]").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.nav));
});
tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.tab));
});

// Close sheet on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sheetBackdrop.classList.contains("open")) {
    closeItemSheet();
  }
});

// Initialize App
renderMenu();
updateCartBar();
updateOnboarding();
updateTabBadges();
