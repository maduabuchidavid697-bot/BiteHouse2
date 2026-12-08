// ---------- Typing effect (home page only) ----------
const typingEl = document.getElementById("typing-text");

function typeText() {
  const text = typingEl.textContent.trim();
  typingEl.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    typingEl.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(timer);
    }
  }, 60);
}

// This file is shared by every page, so only run the effect where the heading exists.
if (typingEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typeText();
}

// ---------- Data ----------
const meals = [
  { id: 1, photo: "jollof", name: "Jollof Rice & Chicken", category: "African", price: 12.99, desc: "Smoky tomato rice, grilled chicken, fried plantain." },
  { id: 2, photo: "egusi", name: "Egusi Soup & Pounded Yam", category: "African", price: 13, desc: "Melon seed stew with spinach and assorted meat." },
  { id: 3, photo: "suya", name: "Suya Skewers", category: "African", price: 9.5, desc: "Spiced grilled beef with onions and tomato." },
  { id: 4, name: "Doro Wat & Injera", category: "African", price: 12.5, desc: "Ethiopian chicken stew with soft sourdough flatbread." },
  { id: 5, name: "Bunny Chow", category: "African", price: 10.5, desc: "Hollowed loaf filled with spicy curry." },
  { id: 6, photo: "butter", name: "Butter Chicken & Naan", category: "Intercontinental", price: 12.5, desc: "Creamy tomato curry with warm garlic naan." },
  { id: 7, name: "Spaghetti Carbonara", category: "Intercontinental", price: 11, desc: "Egg, parmesan, crispy bacon." },
  { id: 8, name: "Chicken Teriyaki Bowl", category: "Intercontinental", price: 10.5, desc: "Glazed chicken, rice, edamame." },
  { id: 9, name: "Beef Tacos", category: "Intercontinental", price: 9.5, desc: "Three soft tacos, salsa, lime." },
  { id: 10, name: "Chin Chin", category: "Desserts", price: 4, desc: "Crunchy fried pastry bites." },
  { id: 11, name: "Zobo", category: "Drinks", price: 3, desc: "Chilled hibiscus drink with ginger." },
  { id: 12, name: "Chapman", category: "Drinks", price: 3.5, desc: "Fruity, citrusy non-alcoholic cocktail." },

  // African
  { id: 15, name: "Ofada Rice & Ayamase", category: "African", price: 11.5, desc: "Local ofada rice with fiery green pepper stew and assorted meat." },
  { id: 16, name: "Amala & Ewedu", category: "African", price: 11, desc: "Soft yam-flour amala with ewedu, gbegiri and spicy stew." },
  { id: 17, name: "Fried Rice & Turkey", category: "African", price: 12, desc: "Veggie-packed fried rice with seasoned grilled turkey." },
  { id: 18, name: "Bitterleaf Soup & Fufu", category: "African", price: 12.5, desc: "Traditional ofe onugbu with stockfish, meat and smooth fufu." },
  { id: 19, name: "Goat Meat Pepper Soup", category: "African", price: 8.5, desc: "Hot, aromatic broth with tender goat meat and local spices." },
  { id: 20, name: "Nkwobi", category: "African", price: 10, desc: "Spiced cow foot in a creamy palm oil sauce with utazi leaves." },
  { id: 21, name: "Abacha (African Salad)", category: "African", price: 7, desc: "Shredded cassava with ugba, garden egg leaves and dried fish." },
  { id: 22, name: "Moi Moi", category: "African", price: 4.5, desc: "Steamed bean pudding with peppers, egg and fish." },
  { id: 23, name: "Akara & Pap", category: "African", price: 5, desc: "Crispy bean fritters with smooth, warm pap." },

  // Intercontinental
  { id: 13, photo: "prawns", name: "Grilled Prawns & Yellow Rice", category: "Intercontinental", price: 15, desc: "Spiced grilled prawns on buttery yellow rice with a fresh side salad." },
  { id: 14, photo: "burger", name: "Classic Burger & Fries", category: "Intercontinental", price: 10, desc: "Toasted bun, crisp lettuce and golden fries with a creamy dip." },
  { id: 24, name: "Margherita Pizza", category: "Intercontinental", price: 12, desc: "Stone-baked crust, tomato sauce, mozzarella and fresh basil." },
  { id: 25, name: "Chicken Caesar Salad", category: "Intercontinental", price: 9, desc: "Grilled chicken, romaine, parmesan and crunchy croutons." },
  { id: 26, name: "Fish & Chips", category: "Intercontinental", price: 11.5, desc: "Beer-battered fish fillet, thick-cut chips and tartar sauce." },
  { id: 27, name: "Chicken Shawarma", category: "Intercontinental", price: 8, desc: "Spiced chicken, garlic sauce and crunchy veg in a warm wrap." },
  { id: 28, name: "Beef Stir-Fry Noodles", category: "Intercontinental", price: 10, desc: "Wok-tossed noodles, tender beef strips and crisp vegetables." },

  // Desserts
  { id: 29, name: "Puff Puff", category: "Desserts", price: 3.5, desc: "Soft, golden fried dough balls dusted with sugar." },
  { id: 30, name: "Chocolate Brownie & Ice Cream", category: "Desserts", price: 5.5, desc: "Warm fudgy brownie with a scoop of vanilla ice cream." },
  { id: 31, name: "Fruit Salad", category: "Desserts", price: 4, desc: "Fresh seasonal fruit, lightly chilled." },
  { id: 32, name: "Cheesecake Slice", category: "Desserts", price: 5, desc: "Creamy baked cheesecake on a buttery biscuit base." },

  // Drinks
  { id: 33, name: "Fresh Orange Juice", category: "Drinks", price: 3.5, desc: "Freshly squeezed, no added sugar." },
  { id: 34, name: "Kunu", category: "Drinks", price: 2.5, desc: "Traditional chilled millet drink with ginger and spice." },
  { id: 35, name: "Iced Tea", category: "Drinks", price: 3, desc: "Lemon iced tea, served over ice." },
  { id: 36, name: "Tropical Smoothie", category: "Drinks", price: 4.5, desc: "Pineapple, mango and banana blended smooth." },
  { id: 37, name: "Bottled Water", category: "Drinks", price: 1, desc: "Chilled still water." }
];

// ---------- State and helpers ----------
let cart = [];
let activeCategory = "All";

const $ = (id) => document.getElementById(id);
const money = (n) => "$" + n.toFixed(2);
const findMeal = (id) => meals.find((m) => m.id === id);

// Read the saved cart, dropping anything that is no longer on the menu.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("bh-cart")) || [];
    return saved.filter((l) => findMeal(l.id) && Number.isInteger(l.qty) && l.qty > 0);
  } catch (e) {
    return [];
  }
}
cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem("bh-cart", JSON.stringify(cart));
  } catch (e) {}
}

// ---------- Header cart icon (added on every page) ----------
function addCartLink() {
  const nav = document.querySelector(".site-header nav");
  if (!nav || nav.querySelector(".cart-link")) return;
  const link = document.createElement("a");
  link.className = "cart-link";
  link.href = "cart.html";
  link.setAttribute("aria-label", "Cart");
  link.innerHTML =
    '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="9" cy="20" r="1.5"></circle><circle cx="18" cy="20" r="1.5"></circle>' +
    '<path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6"></path></svg>' +
    '<span class="cart-badge" id="cart-count" hidden>0</span>';
  nav.appendChild(link);
}

function updateBadge() {
  const count = $("cart-count");
  if (!count) return;
  const n = cartCount();
  count.textContent = n;
  count.hidden = n === 0;
}

// ---------- Menu cards and filters ----------
// Shows "Add to cart" until the dish is in the cart, then a - / + control to add or remove.
function actionsHTML(id) {
  const line = cart.find((l) => l.id === id);
  if (!line) {
    return `<button class="btn add-btn" data-id="${id}" type="button">Add to cart</button>`;
  }
  return `
    <span class="qty qty-menu">
      <button type="button" data-act="dec" data-id="${id}" aria-label="Remove one">-</button>
      <span class="qty-num">${line.qty}</span>
      <button type="button" data-act="inc" data-id="${id}" aria-label="Add one more">+</button>
    </span>`;
}

function refreshMenuActions() {
  document.querySelectorAll("[data-actions]").forEach((box) => {
    box.innerHTML = actionsHTML(Number(box.dataset.actions));
  });
}

function renderMenu() {
  const grid = $("menu-grid");
  if (!grid) return;
  const list = activeCategory === "All"
    ? meals
    : meals.filter((m) => m.category === activeCategory);

  grid.innerHTML = list.map((m) => `
    <article class="card has-photo photo-${m.photo || "d" + m.id}" id="dish-${m.id}">
      <h3>${m.name}</h3>
      <p>${m.desc}</p>
      <div class="card-bottom">
        <span class="price">${money(m.price)}</span>
        <div class="card-actions" data-actions="${m.id}">${actionsHTML(m.id)}</div>
      </div>
    </article>
  `).join("");
}

function renderFilters() {
  const filters = $("filters");
  if (!filters) return;
  const cats = ["All", ...new Set(meals.map((m) => m.category))];
  filters.innerHTML = cats.map((c) =>
    `<button type="button" data-cat="${c}" class="${c === activeCategory ? "active" : ""}">${c}</button>`
  ).join("");
}

// "Order Now" on the home page links to menu.html#dish-ID: scroll to that dish and highlight it.
function focusDishFromHash() {
  const match = location.hash.match(/^#dish-(\d+)$/);
  if (!match) return;
  const card = $("dish-" + match[1]);
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.add("highlight");
  setTimeout(() => card.classList.remove("highlight"), 2500);
}

// ---------- Cart logic ----------
function addToCart(id) {
  const line = cart.find((l) => l.id === id);
  if (line) line.qty++;
  else cart.push({ id: id, qty: 1 });
  const confirmation = $("order-confirmation");
  if (confirmation) confirmation.hidden = true;
  updateCart();
}

function changeQty(id, change) {
  const line = cart.find((l) => l.id === id);
  if (!line) return;
  line.qty += change;
  if (line.qty <= 0) cart = cart.filter((l) => l.id !== id);
  updateCart();
}

function removeItem(id) {
  cart = cart.filter((l) => l.id !== id);
  updateCart();
}

// Totals are worked out in cents so decimals never drift (for example 12.99 + 9.5).
function cartTotal() {
  const cents = cart.reduce((sum, l) => sum + Math.round(findMeal(l.id).price * 100) * l.qty, 0);
  return cents / 100;
}

function cartCount() {
  return cart.reduce((sum, l) => sum + l.qty, 0);
}

function renderSummary() {
  const summary = $("summary-items");
  if (!summary) return;
  summary.innerHTML = cart.map((l) => {
    const m = findMeal(l.id);
    return `<li><span>${l.qty} x ${m.name}</span><strong>${money(m.price * l.qty)}</strong></li>`;
  }).join("");
  $("summary-total").textContent = money(cartTotal());
}

function updateCart(save = true) {
  if (save) saveCart();

  updateBadge();
  refreshMenuActions();

  const list = $("cart-items");
  if (!list) return;

  list.innerHTML = cart.map((l) => {
    const m = findMeal(l.id);
    return `
      <li>
        <span>${m.name}<br><small>${money(m.price)} each</small></span>
        <strong>${money(m.price * l.qty)}</strong>
        <span class="qty">
          <button type="button" data-act="dec" data-id="${m.id}" aria-label="Decrease quantity">-</button>
          <span class="qty-num">${l.qty}</span>
          <button type="button" data-act="inc" data-id="${m.id}" aria-label="Increase quantity">+</button>
        </span>
        <button class="remove" type="button" data-act="remove" data-id="${m.id}">Remove</button>
      </li>`;
  }).join("");

  $("cart-empty").hidden = cart.length > 0;
  $("cart-total").textContent = money(cartTotal());
  $("cart-message").textContent = "";

  renderSummary();
  const checkout = $("checkout");
  if (checkout && cart.length === 0) checkout.hidden = true;
}

// ---------- Checkout ----------
function openCheckout() {
  const checkout = $("checkout");
  if (!checkout) return;
  if (cart.length === 0) {
    $("cart-message").textContent = "Your cart is empty. Add a dish before checking out.";
    return;
  }
  renderSummary();
  checkout.hidden = false;
  checkout.scrollIntoView({ behavior: "smooth" });
}

const checkoutForm = $("checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = $("co-name").value.trim();
    const phone = $("co-phone").value.trim();
    const address = $("co-address").value.trim();

    const nameOk = name.length >= 2;
    const phoneOk = /^[0-9+\s()-]{7,}$/.test(phone);
    const addressOk = address.length >= 5;

    $("co-name-error").textContent = nameOk ? "" : "Enter your name.";
    $("co-phone-error").textContent = phoneOk ? "" : "Enter a valid phone number.";
    $("co-address-error").textContent = addressOk ? "" : "Enter your delivery address.";

    if (cart.length === 0) {
      $("order-status").textContent = "Your cart is empty.";
      return;
    }
    if (!(nameOk && phoneOk && addressOk)) {
      $("order-status").textContent = "Please fix the errors above.";
      return;
    }

    const items = cartCount();
    const total = cartTotal();
    const orderNo = Math.floor(1000 + Math.random() * 9000);

    $("confirm-text").textContent =
      "Thanks, " + name + "! Your order of " + items + (items === 1 ? " item" : " items") +
      " (" + money(total) + ") has been placed. Order number #" + orderNo +
      ". No payment was taken, since this is a practice project.";

    cart = [];
    updateCart();
    checkoutForm.reset();
    $("order-status").textContent = "";
    $("order-confirmation").hidden = false;
    $("order-confirmation").scrollIntoView({ behavior: "smooth" });
  });
}

// ---------- Clicks (one listener for the whole page) ----------
document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;

  if (t.classList.contains("add-btn")) addToCart(Number(t.dataset.id));

  if (t.dataset.cat) {
    activeCategory = t.dataset.cat;
    renderFilters();
    renderMenu();
  }

  if (t.dataset.act === "inc") changeQty(Number(t.dataset.id), 1);
  if (t.dataset.act === "dec") changeQty(Number(t.dataset.id), -1);
  if (t.dataset.act === "remove") removeItem(Number(t.dataset.id));

  if (t.id === "clear-cart") {
    cart = [];
    updateCart();
  }
  if (t.id === "checkout-btn") openCheckout();
  if (t.id === "back-to-menu") {
    $("checkout").hidden = true;
    $("cart").scrollIntoView({ behavior: "smooth" });
  }
  if (t.id === "close-confirmation") {
    window.location.href = "menu.html";
  }
});

// Keep the cart in step when it changes in another browser tab.
window.addEventListener("storage", (e) => {
  if (e.key === "bh-cart") {
    cart = loadCart();
    updateCart(false);
  }
});

window.addEventListener("hashchange", focusDishFromHash);

// ---------- Contact form ----------
const form = $("contact-form");
if (form) {
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("name").value.trim();
    const email = $("email").value.trim();
    const message = $("message").value.trim();

    $("name-error").textContent = name.length < 2 ? "Enter your name." : "";
    $("email-error").textContent = emailOk(email) ? "" : "Enter a valid email.";
    $("message-error").textContent = message.length < 10 ? "Write at least 10 characters." : "";

    const ok = name.length >= 2 && emailOk(email) && message.length >= 10;
    $("form-status").textContent = ok ? "Thanks! Your message was sent." : "Please fix the errors above.";
    if (ok) form.reset();
  });
}

// ---------- Start ----------
addCartLink();
renderFilters();
renderMenu();
updateCart(false);
focusDishFromHash();
