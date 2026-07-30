const products = [
  {
    id: 1, name: "Mang Juan", category: "Snacks", price: 15, stock: 10,
    image: "img/mang juan.jpg",
  },
  {
    id: 2, name: "Piattos", category: "Snacks", price: 15, stock: 15,
    image: "img/piatos.jpg",
  },
  {
    id: 3, name: "Lays", category: "Snacks", price: 30, stock: 12,
    image: "img/lays.jpg",
  },
  {
    id: 4, name: "Noodles", category: "Dry Goods", price: 13, stock: 20,
    image: "img/noodles.jpg",
  },
  {
    id: 5, name: "Rice", category: "Dry Goods", price: 50, stock: 5,
    image: "img/rice.jpg",
  },
  {
    id: 6, name: "Canned Tuna", category: "Dry Goods", price: 45, stock: 8,
    image: "img/canned tuna.jpg",
  },
  {
    id: 7, name: "San Miguel Apple Flavor", category: "Drinks", price: 55, stock: 10,
    image: "img/sanmig.jpg",
  },
  {
    id: 8, name: "Bottled Water", category: "Drinks", price: 20, stock: 30,
    image: "img/bottled water.jpg",
  },
  {
    id: 9, name: "Coca cola", category: "Drinks", price: 45, stock: 0,
    image: "img/coke.jpg",
  },
];

/* ------------------------------------------------------------
   2. STATE
   The cart holds { id, name, price, quantity } objects.
   Keeping cart state in one array makes totals easy to compute.
------------------------------------------------------------ */
let cart = [];

const FREE_SHIPPING_THRESHOLD = 120;
const SHIPPING_FEE = 40;

/* ------------------------------------------------------------
   3. DOM REFERENCES
------------------------------------------------------------ */
const productListEl = document.getElementById("product-list");
const cartItemsEl = document.getElementById("cart-items");
const cartHeadingEl = document.getElementById("cart-heading");
const clearCartBtn = document.getElementById("clear-cart-btn");
const shippingMessageEl = document.getElementById("shipping-message");

const receiptItemsEl = document.getElementById("receipt-items");
const receiptSubtotalEl = document.getElementById("receipt-subtotal");
const receiptShippingEl = document.getElementById("receipt-shipping");
const receiptTotalEl = document.getElementById("receipt-total");

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");

const notificationEl = document.getElementById("notification");

/* ------------------------------------------------------------
   4. RENDERING FUNCTIONS
------------------------------------------------------------ */


function createCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";

  const isOutOfStock = product.stock === 0;
  const stockClass = isOutOfStock
    ? "stock-out"
    : product.stock <= 3
    ? "stock-low"
    : "";
  const stockText = isOutOfStock ? "Out of Stock" : `Stock: ${product.stock}`;

  card.innerHTML = `
    <img class="product-image" src="${product.image}" alt="${product.name}" />
    <div class="product-name">${product.name}</div>
    <div class="product-category">${product.category}</div>
    <div class="product-price">₱${product.price.toFixed(2)}</div>
    <div class="product-stock ${stockClass}">${stockText}</div>
  `;

  const addButton = document.createElement("button");
  addButton.className = "btn btn-add";
  addButton.textContent = isOutOfStock ? "Out of Stock" : "Add to Cart";
  addButton.disabled = isOutOfStock;

  addButton.addEventListener("click", () => {
    addToCart(product);
  });

  card.appendChild(addButton);

  return card;
}

function renderProducts(list) {
  productListEl.innerHTML = "";

  if (list.length === 0) {
    productListEl.innerHTML = `<p class="empty-cart-message">No products match your search.</p>`;
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const card = createCard(list[i]);
    productListEl.appendChild(card);
  }
}

/*
 Renders the cart items, updates totals, and shows/hides the
  empty-cart message.
 */
function renderCart() {
  cartItemsEl.innerHTML = ""; 

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart-message">Your cart is empty.</p>`;
  } else {
    cart.forEach((item) => {
      const itemEl = document.createElement("div");
      itemEl.className = "cart-item";

      itemEl.innerHTML = `
        <div class="cart-item-info">
          <div>${item.name} &times;${item.quantity}</div>
          <div class="cart-item-price">₱${(item.price * item.quantity).toFixed(2)}</div>
        </div>
      `;

      const removeBtn = document.createElement("button");
      removeBtn.className = "btn btn-remove";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        removeFromCart(item.id);
      });

      itemEl.appendChild(removeBtn);
      cartItemsEl.appendChild(itemEl);
    });
  }

  updateReceipt();
  saveState();
}

/* ------------------------------------------------------------
   5. CART FUNCTIONS
------------------------------------------------------------ */

/*
  Adds a product to the cart, reducing stock by one.
  If the product is already in the cart, its quantity increases
  instead of creating a duplicate entry.
  @param {object} product
 */
function addToCart(product) {
  if (product.stock <= 0) return;

  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  }

  product.stock -= 1;

  showNotification(`✅ ${product.name} added to cart!`);
  renderProducts(getVisibleProducts());
  renderCart();
}

/*
  Removes one unit of a product from the cart, restoring stock.
  Removes the entry entirely once quantity reaches zero.
  @param {number} productId
 */
function removeFromCart(productId) {
  const cartItem = cart.find((item) => item.id === productId);
  if (!cartItem) return;

  const product = products.find((p) => p.id === productId);

  cartItem.quantity -= 1;
  if (product) product.stock += 1;

  if (cartItem.quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  }

  renderProducts(getVisibleProducts());
  renderCart();
}

/*
  Empties the cart completely and restores stock for every item.
 */
function clearCart() {
  cart.forEach((cartItem) => {
    const product = products.find((p) => p.id === cartItem.id);
    if (product) product.stock += cartItem.quantity;
  });

  cart = [];

  renderProducts(getVisibleProducts());
  renderCart();
}

/* ------------------------------------------------------------
   6. TOTALS / RECEIPT / FREE SHIPPING
------------------------------------------------------------ */

/**
  Calculates subtotal and total item count from the cart.
  @returns {{subtotal: number, itemCount: number}}
 */
function calculateTotals() {
  let subtotal = 0;
  let itemCount = 0;

  cart.forEach((item) => {
    subtotal += item.price * item.quantity;
    itemCount += item.quantity;
  });

  return { subtotal, itemCount };
}

/*
  Updates the receipt panel and cart heading based on current totals,
  and displays the free shipping message.
 */
function updateReceipt() {
  const { subtotal, itemCount } = calculateTotals();

  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee = subtotal === 0 || qualifiesForFreeShipping ? 0 : SHIPPING_FEE;
  const grandTotal = subtotal + shippingFee;

  cartHeadingEl.textContent = `Cart (${itemCount} item${itemCount === 1 ? "" : "s"})`;

  receiptItemsEl.textContent = itemCount;
  receiptSubtotalEl.textContent = subtotal.toFixed(2);
  receiptShippingEl.textContent = shippingFee.toFixed(2);
  receiptTotalEl.textContent = grandTotal.toFixed(2);

  if (subtotal === 0) {
    shippingMessageEl.textContent = "";
  } else if (qualifiesForFreeShipping) {
    shippingMessageEl.textContent = "🎉 Congratulations! You qualify for FREE SHIPPING!";
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    shippingMessageEl.textContent = `Spend ₱${remaining.toFixed(2)} more to qualify.`;
  }
}

/* ------------------------------------------------------------
   7. SEARCH, FILTER, SORT
------------------------------------------------------------ */

/**
  Applies the current search term, category filter, and sort order
  to the products array and returns the resulting list.
  @returns {object[]}
 */
function getVisibleProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const sortOrder = sortSelect.value;

  let result = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sortOrder === "name-asc") {
    result = result.slice().sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOrder === "name-desc") {
    result = result.slice().sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortOrder === "price-asc") {
    result = result.slice().sort((a, b) => a.price - b.price);
  } else if (sortOrder === "price-desc") {
    result = result.slice().sort((a, b) => b.price - a.price);
  }

  return result;
}

/*
  Re-runs the search/filter/sort pipeline and re-renders products.
 */
function updateProductView() {
  renderProducts(getVisibleProducts());
}

/* ------------------------------------------------------------
   8. NOTIFICATIONS
------------------------------------------------------------ */

let notificationTimeoutId = null;

/**
 Shows a temporary toast notification.
  @param {string} message
 */
function showNotification(message) {
  notificationEl.textContent = message;
  notificationEl.classList.remove("hidden");

  if (notificationTimeoutId) clearTimeout(notificationTimeoutId);

  notificationTimeoutId = setTimeout(() => {
    notificationEl.classList.add("hidden");
  }, 2500);
}

/* ------------------------------------------------------------
   9. LOCAL STORAGE
------------------------------------------------------------ */

const STORAGE_KEY = "miniStoreCart";

/*
  Saves the cart and current stock levels to localStorage.
 */
function saveState() {
  const stockById = {};
  products.forEach((p) => {
    stockById[p.id] = p.stock;
  });

  const state = { cart, stockById };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/*
  Restores the cart and stock levels from localStorage, if present.
 */
function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;

  try {
    const state = JSON.parse(saved);

    if (Array.isArray(state.cart)) {
      cart = state.cart;
    }

    if (state.stockById) {
      products.forEach((p) => {
        if (state.stockById[p.id] !== undefined) {
          p.stock = state.stockById[p.id];
        }
      });
    }
  } catch (error) {
    console.error("Could not restore saved cart:", error);
  }
}

/* ------------------------------------------------------------
   10. EVENT LISTENERS
------------------------------------------------------------ */

clearCartBtn.addEventListener("click", () => {
  if (cart.length === 0) return;

  const confirmed = confirm("Clear your cart?");
  if (confirmed) {
    clearCart();
  }
});

searchInput.addEventListener("input", updateProductView);
categoryFilter.addEventListener("change", updateProductView);
sortSelect.addEventListener("change", updateProductView);

/* ------------------------------------------------------------
   11. INIT
------------------------------------------------------------ */

function init() {
  loadState();
  renderProducts(getVisibleProducts());
  renderCart();
}

init();
