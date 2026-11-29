const COOKIES_DATA = [
  {
    id: "strawberry-rouge",
    name: "Strawberry Rouge",
    bgTitle: "Cookie Kiss",
    priceDzd: 450,
    badge: "Warm & Gooey",
    emoji: "🍓 ",
    desc: "Soft-baked golden cookie loaded with sweet strawberry chunks, white chocolate chips, and a jammy berry center.",
    colors: {
      bgMain: "#f7dbe3",
      accent: "#a92446",
      accentDark: "#7d1530",
      textDark: "#2c151d",
      textMuted: "#6e4754",
      giantText: "rgba(214, 138, 160, 0.36)",
      cardBg: "rgba(255, 255, 255, 0.78)",
      cardBorder: "rgba(169, 36, 70, 0.22)",
      miniBg: "#ffc2d4"
    }
  },
  {
    id: "dark-cocoa-chunk",
    name: "Dark Cocoa Chunk",
    bgTitle: "Choco Melt",
    priceDzd:300,
    badge: "70% Belgian Cocoa",
    emoji: "🍫 ",
    desc: "Rich double-chocolate cookie packed with melted dark cocoa chunks and a silky fudge swirl.",
    colors: {
      bgMain: "#ead8cf",
      accent: "#5a2a1e",
      accentDark: "#3d1b12",
      textDark: "#26140f",
      textMuted: "#69493f",
      giantText: "rgba(155, 114, 98, 0.32)",
      cardBg: "rgba(255, 252, 249, 0.78)",
      cardBorder: "rgba(90, 42, 30, 0.22)",
      miniBg: "#d8b4a0"
    }
  },
  {
    id: "pistachio-cream",
    name: "Pistachio Cream",
    bgTitle: "Green Crumb",
    priceDzd: 600,
    badge: "Roasted Pistachio",
    emoji: "🌱 ",
    desc: "Tender buttery cookie filled with smooth roasted pistachio cream and crunchy green nut bits.",
    colors: {
      bgMain: "#e2eedb",
      accent: "#3f6f2e",
      accentDark: "#2b4e1e",
      textDark: "#1b2e14",
      textMuted: "#4f6946",
      giantText: "rgba(126, 168, 110, 0.32)",
      cardBg: "rgba(255, 255, 255, 0.8)",
      cardBorder: "rgba(63, 111, 46, 0.24)",
      miniBg: "#c4e0b6"
    }
  },
  {
    id: "caramel-honey",
    name: "Caramel Honey",
    bgTitle: "Golden Bite",
    priceDzd: 480,
    badge: "Salted Caramel",
    emoji: "🍯 ",
    desc: "Crisp-edged brown sugar cookie drizzled with golden caramel and a touch of wildflower honey.",
    colors: {
      bgMain: "#f8ebd2",
      accent: "#b46514",
      accentDark: "#87490b",
      textDark: "#2e1c09",
      textMuted: "#735534",
      giantText: "rgba(214, 168, 92, 0.34)",
      cardBg: "rgba(255, 255, 255, 0.8)",
      cardBorder: "rgba(180, 101, 20, 0.24)",
      miniBg: "#f2d29b"
    }
  },
  {
    id: "vanilla-sprinkle",
    name: "Vanilla Sprinkle",
    bgTitle: "Party Pop",
    priceDzd: 420,
    badge: "Madagascar Vanilla",
    emoji: "🍦 ",
    desc: "Chewy vanilla bean sugar cookie coated in pastel frosting and festive rainbow sprinkles.",
    colors: {
      bgMain: "#e6ebfc",
      accent: "#4758b8",
      accentDark: "#313f8f",
      textDark: "#191f45",
      textMuted: "#4d5685",
      giantText: "rgba(128, 146, 224, 0.32)",
      cardBg: "rgba(255, 255, 255, 0.8)",
      cardBorder: "rgba(71, 88, 184, 0.22)",
      miniBg: "#c5d0fa"
    }
  }
];

let activeCookieIndex = 0;
let cart = [];

const root = document.documentElement;
const giantBgText = document.getElementById("giantBgText");
const cookieTitle = document.getElementById("cookieTitle");
const cookieDesc = document.getElementById("cookieDesc");
const cookiePrice = document.getElementById("cookiePrice");
const cookieBadge = document.getElementById("cookieBadge");
const flavorStrip = document.getElementById("flavorStrip");
const shopGrid = document.getElementById("shopGrid");

const showcaseEmoji = document.getElementById("showcaseEmoji");
const showcaseFlavor = document.getElementById("showcaseFlavor");
const showcasePrice = document.getElementById("showcasePrice");

const buyNowBtn = document.getElementById("buyNowBtn");
const quickAddBtn = document.getElementById("quickAddBtn");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutMsg = document.getElementById("checkoutMsg");
const toastEl = document.getElementById("toast");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

function formatDzd(amount) {
  return `${amount.toLocaleString("fr-DZ")} د.ج`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

function applyTheme(cookie) {
  const c = cookie.colors;
  root.style.setProperty("--bg-main", c.bgMain);
  root.style.setProperty("--accent", c.accent);
  root.style.setProperty("--accent-dark", c.accentDark);
  root.style.setProperty("--text-dark", c.textDark);
  root.style.setProperty("--text-muted", c.textMuted);
  root.style.setProperty("--giant-text", c.giantText);
  root.style.setProperty("--card-bg", c.cardBg);
  root.style.setProperty("--card-border", c.cardBorder);
  root.style.setProperty("--mini-bg", c.miniBg);
}

function selectFlavor(index) {
  activeCookieIndex = index;
  const cookie = COOKIES_DATA[index];

  applyTheme(cookie);

  giantBgText.textContent = cookie.bgTitle;
  cookieTitle.textContent = cookie.name;
  cookieDesc.textContent = cookie.desc;
  cookiePrice.textContent = formatDzd(cookie.priceDzd);
  cookieBadge.textContent = cookie.badge;

  showcaseEmoji.textContent = cookie.emoji;
  showcaseFlavor.textContent = cookie.name;
  showcasePrice.textContent = formatDzd(cookie.priceDzd);

  document.querySelectorAll(".flavor-card").forEach((card, i) => {
    card.classList.toggle("active", i === index);
    card.setAttribute("aria-selected", String(i === index));
  });
}

function renderFlavorStrip() {
  flavorStrip.innerHTML = COOKIES_DATA.map(
    (cookie, index) => `
      <button
        class="flavor-card ${index === activeCookieIndex ? "active" : ""}"
        role="tab"
        aria-selected="${index === activeCookieIndex}"
        data-index="${index}"
      >
        <span class="flavor-mini-cookie" style="background:${cookie.colors.miniBg};">${cookie.emoji}</span>
        <span class="flavor-card-name">${cookie.name.split(" ")[0]}</span>
        <span class="flavor-card-price">${cookie.priceDzd} د.ج</span>
      </button>
    `
  ).join("");

  flavorStrip.querySelectorAll(".flavor-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectFlavor(Number(card.dataset.index));
    });
  });
}

function renderShopGrid() {
  shopGrid.innerHTML = COOKIES_DATA.map(
    (cookie, index) => `
      <article class="shop-card">
        <div>
          <div class="shop-card-top">
            <span class="shop-emoji">${cookie.emoji}</span>
            <span class="shop-price">${formatDzd(cookie.priceDzd)}</span>
          </div>
          <h3 style="margin-top:10px;">${cookie.name}</h3>
          <p style="margin-top:6px;">${cookie.desc}</p>
        </div>
        <div class="shop-card-actions">
          <button class="btn-outline" data-preview="${index}">Preview</button>
          <button class="btn-solid" data-add="${cookie.id}">Add</button>
        </div>
      </article>
    `
  ).join("");

  shopGrid.querySelectorAll("[data-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectFlavor(Number(btn.dataset.preview));
      document.getElementById("home").scrollIntoView({ behavior: "smooth" });
    });
  });

  shopGrid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(btn.dataset.add);
    });
  });
}

function addToCart(cookieId, openDrawer = false) {
  const cookie = COOKIES_DATA.find((c) => c.id === cookieId);
  if (!cookie) return;

  const existing = cart.find((item) => item.id === cookieId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: cookie.id,
      name: cookie.name,
      priceDzd: cookie.priceDzd,
      emoji: cookie.emoji,
      qty: 1
    });
  }

  checkoutMsg.textContent = "";
  updateCartUI();
  showToast(`${cookie.emoji} ${cookie.name} added (${formatDzd(cookie.priceDzd)})`);

  if (openDrawer) {
    openCart();
  }
}

function changeQty(cookieId, delta) {
  const item = cart.find((i) => i.id === cookieId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== cookieId);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.priceDzd * item.qty, 0);

  cartCountEl.textContent = String(totalCount);
  cartTotalEl.textContent = formatDzd(totalPrice);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart">Your cookie bag is empty. Pick a flavor to get started!</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${item.emoji} ${item.name}</strong>
            <span>${formatDzd(item.priceDzd)} each</span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" data-dec="${item.id}" aria-label="Decrease">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-inc="${item.id}" aria-label="Increase">+</button>
          </div>
        </div>
      `
    )
    .join("");

  cartItemsEl.querySelectorAll("[data-dec]").forEach((btn) => {
    btn.addEventListener("click", () => changeQty(btn.dataset.dec, -1));
  });

  cartItemsEl.querySelectorAll("[data-inc]").forEach((btn) => {
    btn.addEventListener("click", () => changeQty(btn.dataset.inc, 1));
  });
}

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
}

buyNowBtn.addEventListener("click", () => {
  addToCart(COOKIES_DATA[activeCookieIndex].id, true);
});

quickAddBtn.addEventListener("click", () => {
  addToCart(COOKIES_DATA[activeCookieIndex].id, false);
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutMsg.style.color = "#b91c1c";
    checkoutMsg.textContent = "Add at least one cookie first.";
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.priceDzd * item.qty, 0);
  checkoutMsg.style.color = "#15803d";
  checkoutMsg.textContent = `Order recorded (${formatDzd(total)}). Thank you!`;
  cart = [];
  updateCartUI();
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navLinks.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const note = document.getElementById("clientNote").value.trim();
  if (!name || !note) return;

  formFeedback.textContent = `Thanks ${name}! Your request (${note}) has been noted.`;
  contactForm.reset();
});

renderFlavorStrip();
renderShopGrid();
updateCartUI();
selectFlavor(0);
const orbitEmojisEl = document.getElementById("orbitEmojis");

const FLAVOR_ORBIT_SETS = {
  "strawberry-rouge": ["🍓", "✨", "🍪", "💖", "🍒", "✨"],
  "dark-cocoa-chunk": ["🍫", "🍪", "✨", "🤎", "🍩", "✨"],
  "pistachio-cream": ["🟢", "🍪", "✨", "🌿", "🥜", "✨"],
  "caramel-honey": ["🍯", "🍪", "✨", "💛", "🍮", "✨"],
  "vanilla-sprinkle": ["🧁", "🍪", "✨", "🎉", "🌈", "✨"]
};

const ORBIT_POSITIONS = [
  { top: "4%", left: "14%", delay: "0s" },
  { top: "6%", right: "14%", delay: "0.2s" },
  { top: "42%", left: "1%", delay: "0.4s" },
  { top: "46%", right: "1%", delay: "0.6s" },
  { bottom: "5%", left: "16%", delay: "0.8s" },
  { bottom: "6%", right: "16%", delay: "1s" }
];

function renderOrbitEmojis(cookie) {
  if (!orbitEmojisEl) return;
  const icons = FLAVOR_ORBIT_SETS[cookie.id] || ["🍪", "✨", "💖", "🍪", "✨", "💖"];

  orbitEmojisEl.innerHTML = ORBIT_POSITIONS.map((pos, idx) => {
    const styleParts = [
      pos.top ? `top:${pos.top};` : "",
      pos.bottom ? `bottom:${pos.bottom};` : "",
      pos.left ? `left:${pos.left};` : "",
      pos.right ? `right:${pos.right};` : "",
      `animation-delay:${pos.delay};`
    ].join("");

    return `<span class="orbit-item spawn" style="${styleParts}">${icons[idx % icons.length]}</span>`;
  }).join("");
}

const _oldSelectFlavor = selectFlavor;
selectFlavor = function (index) {
  _oldSelectFlavor(index);
  renderOrbitEmojis(COOKIES_DATA[index]);
};

renderOrbitEmojis(COOKIES_DATA[activeCookieIndex]);
const WHATSAPP_NUMBER = "213550000000"; // بدّليه برقمك الحقيقي على واتساب (مثال: 213661234567)

function buildOrderMessage(clientName = "", customNote = "") {
  const lines = ["🍪 *New Cookie Order — miu*"];

  if (clientName) {
    lines.push(`👤 *Client:* ${clientName}`);
  }

  if (cart.length > 0) {
    lines.push("🛒 *Items:*");
    cart.forEach((item) => {
      const subtotal = item.priceDzd * item.qty;
      lines.push(`• ${item.emoji} ${item.name} × ${item.qty} = ${formatDzd(subtotal)}`);
    });
    const total = cart.reduce((sum, item) => sum + item.priceDzd * item.qty, 0);
    lines.push(`💰 *Total:* *${formatDzd(total)}*`);
  }

  if (customNote) {
    lines.push(`📝 *Note / Box:* ${customNote}`);
  }

  return lines.join("\n");
}

function sendToWhatsApp(messageText) {
  const encoded = encodeURIComponent(messageText);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// ربط زر Confirm Order داخل السلة بإرسال الطلب مباشرة إلى واتساب
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutMsg.style.color = "#b91c1c";
    checkoutMsg.textContent = "Add at least one cookie first.";
    return;
  }

  const msg = buildOrderMessage();
  const total = cart.reduce((sum, item) => sum + item.priceDzd * item.qty, 0);

  checkoutMsg.style.color = "#15803d";
  checkoutMsg.textContent = `Opening WhatsApp for ${formatDzd(total)}...`;

  sendToWhatsApp(msg);
  cart = [];
  updateCartUI();
}, true);

