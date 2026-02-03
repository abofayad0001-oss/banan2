/**
 * BANAN STORE - Main Script
 * Features: 50+ Products, Discount Logic, WhatsApp Integration (Split Fields)
 */

(function () {
  "use strict";

  // ─── Data Generation ──────────────────────────────────────────────────
  function generateProducts() {
    const baseImages = [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1608667508764-33cf0726b13a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1626379616459-b2ce1d9decbc?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1560769629-975e13b51e72?auto=format&fit=crop&w=600&q=80"
    ];

    const names = ["Runner", "Street", "Flex", "Pro", "Air", "Sport", "Daily", "Glide", "Classic", "Prime", "Edge", "Urban", "Wave", "Sprint", "Lite", "Zoom", "Max", "Ultra", "Boost", "Force"];
    const adjectives = ["أزرق", "أبيض", "أسود", "كحلي", "أحمر", "مميز", "مريح", "عصري", "رياضي", "خفيف", "فاخر", "شبابي"];

    const products = [];
    for (let i = 1; i <= 50; i++) {
      const basePrice = Math.floor(Math.random() * (1200 - 600) + 600);
      const discount = Math.floor(Math.random() * 200) + 100;
      const oldPrice = basePrice + discount;
      const imgIndex = i % baseImages.length;
      const nameIndex = i % names.length;
      const adjIndex = i % adjectives.length;

      products.push({
        id: i,
        name: `كوتشي Banan ${names[nameIndex]} - ${adjectives[adjIndex]}`,
        price: basePrice,
        oldPrice: oldPrice,
        category: i % 2 === 0 ? "رياضي" : "سنيكرز",
        image: baseImages[imgIndex],
        colors: ["#000000", "#FFFFFF", "#0000FF", "#333333"],
        sizes: [38, 39, 40, 41, 42, 43, 44, 45, 46]
      });
    }
    return products;
  }

  const PRODUCTS = generateProducts();

  const STORAGE_KEYS = {
    cart: "banan_cart_v4",
    settings: "banan_settings"
  };

  // ─── State ────────────────────────────────────────────────────────────
  let cart = loadCart();

  // ─── Formatters ───────────────────────────────────────────────────────
  function formatPrice(p) {
    return p.toLocaleString("en-US") + " ج.م";
  }

  // ─── LocalStorage ─────────────────────────────────────────────────────
  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.cart)) || [];
    } catch { return []; }
  }

  function saveCart() {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    updateCartCount();
  }

  // ─── Cart Logic ───────────────────────────────────────────────────────
  function addToCart(product, quantity, options = {}) {
    const existing = cart.find(item => item.id === product.id && JSON.stringify(item.options) === JSON.stringify(options));
    if (existing) {
      existing.qty += quantity;
    } else {
      cart.push({ ...product, qty: quantity, options });
    }
    saveCart();

    // Animation feedback
    const btn = document.querySelector('.btn'); // Simple feedback
    if (btn) {
      const origHtml = btn.innerHTML;
      btn.innerHTML = "تمت الإضافة ✓";
      btn.style.background = "#10b981";
      setTimeout(() => {
        btn.innerHTML = origHtml;
        btn.style.background = "";
      }, 1500);
    }
  }

  function updateCartItem(index, newQty) {
    if (newQty < 1) return;
    cart[index].qty = newQty;
    saveCart();
    if (window.renderCartPage) window.renderCartPage();
  }

  function removeCartItem(index) {
    cart.splice(index, 1);
    saveCart();
    if (window.renderCartPage) window.renderCartPage();
  }

  function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  function updateCartCount() {
    const el = document.getElementById("cartCount");
    if (el) el.textContent = cart.reduce((c, i) => c + i.qty, 0);
  }

  // ─── Page: Home (Product Grid) ────────────────────────────────────────
  function renderProductGrid() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    grid.innerHTML = PRODUCTS.map((p, index) => `
            <div class="product-card reveal" style="animation-delay: ${index * 0.05}s" onclick="window.location.href='product.html?id=${p.id}'">
                <div style="position: relative; overflow: hidden;">
                    <img src="${p.image}" class="product-card__image" loading="lazy" alt="${p.name}">
                    <div class="product-card__badge">خصم ${Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)}%</div>
                </div>
                <div class="product-card__details">
                    <h3 class="product-card__title">${p.name}</h3>
                    <div class="product-card__price">
                        <span style="color:var(--primary); font-weight:bold;">${formatPrice(p.price)}</span>
                        <del style="color:#bbb; font-size:0.8em; margin-right:5px;">${formatPrice(p.oldPrice)}</del>
                    </div>
                </div>
            </div>
        `).join("");
  }

  // ─── Page: Product Details ────────────────────────────────────────────
  window.renderProductDetails = function (id) {
    const product = PRODUCTS.find(p => p.id == id);
    const container = document.getElementById("productContainer");
    if (!product || !container) return;

    container.innerHTML = `
            <div class="product-gallery reveal">
                <img src="${product.image}" loading="lazy" alt="${product.name}">
            </div>
            <div class="product-info reveal" style="animation-delay: 0.2s">
                <div>
                    <h1 class="product-title">${product.name}</h1>
                    <div class="product-price">
                        <span style="font-size:1.5rem; color:var(--primary); font-weight:700;">${formatPrice(product.price)}</span>
                        <del style="color:#aaa; margin-right:10px; font-size:1rem;">${formatPrice(product.oldPrice)}</del>
                    </div>
                    <div style="color: var(--text-light); font-size: 0.9rem; margin-top: 0.5rem;">${product.category || 'عام'}</div>
                </div>

                <div class="option-group">
                    <label class="option-label">اللون</label>
                    <div class="color-selector" id="colorOptions">
                        ${product.colors.map((c, i) => `
                            <div class="color-btn ${i === 0 ? 'active' : ''}" style="background: ${c}" onclick="selectColor(this, '${c}')"></div>
                        `).join('')}
                    </div>
                </div>

                <div class="option-group">
                    <label class="option-label">المقاس</label>
                    <div class="size-selector" id="sizeOptions">
                        ${product.sizes.map((s, i) => `
                            <div class="size-btn ${i === 0 ? 'active' : ''}" onclick="selectSize(this, '${s}')">
                                ${s}
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="actions">
                    <input type="number" class="qty-input" value="1" min="1" id="qtyInput">
                    <button class="btn" style="flex:1" onclick="window.tryAddToCart(${product.id})">إضافة للسلة</button>
                    <!-- Wheel Button Integrated -->
                    <button class="btn btn--outline" onclick="window.openSpinWheel()">🎁</button>
                </div>
                
                <div style="font-size: 0.9rem; line-height: 1.7; color: var(--text-light); border-top: 1px solid var(--border); padding-top: 1.5rem;">
                    <strong>تفاصيل المنتج:</strong><br>
                    استمتع بأعلى مستويات الراحة والأناقة مع كوتشي Banan الأصلي. خامة قماشية مسامية، نعل طبي مريح للمشي لفترات طويلة، وتصميم يناسب جميع الأذواق.
                </div>
            </div>

            <!-- Related Products -->
            <div style="grid-column: 1 / -1; margin-top: 4rem;">
                <h3 style="margin-bottom: 1.5rem; border-bottom: 1px solid var(--border); padding-bottom: 10px;">منتجات قد تعجبك</h3>
                <div class="products-grid">
                    ${PRODUCTS.filter(p => p.id != id).sort(() => 0.5 - Math.random()).slice(0, 4).map(p => `
                        <div class="product-card" onclick="window.location.href='product.html?id=${p.id}'">
                            <div style="position: relative;">
                                <img src="${p.image}" class="product-card__image" loading="lazy">
                                <div class="product-card__badge">خصم ${Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)}%</div>
                            </div>
                            <div class="product-card__details">
                                <h4 class="product-card__title" style="font-size: 0.95rem;">${p.name}</h4>
                                <div class="product-card__price">
                                    <span style="color:var(--primary); font-weight:bold;">${formatPrice(p.price)}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

    // Selection State
    window.selectedColor = product.colors[0];
    window.selectedSize = product.sizes[0];
  };

  window.selectColor = (el, color) => {
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
    window.selectedColor = color;
  };

  window.selectSize = (el, size) => {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
    window.selectedSize = size;
  };

  window.tryAddToCart = (pid) => {
    const product = PRODUCTS.find(p => p.id == pid);
    const qty = parseInt(document.getElementById('qtyInput').value) || 1;
    addToCart(product, qty, { color: window.selectedColor, size: window.selectedSize });
  };

  // ─── Page: Cart ───────────────────────────────────────────────────────
  window.renderCartPage = function () {
    const tbody = document.getElementById("cartItemsWrapper");
    const subtotalEl = document.getElementById("subtotalPrice");
    const totalEl = document.getElementById("totalPrice");

    if (!tbody) return;

    if (cart.length === 0) {
      document.getElementById("cartContent").innerHTML = `
                <div style="text-align:center; padding: 6rem 1rem;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">🛒</div>
                    <h3 style="margin-bottom: 1rem;">سلة التسوق فارغة</h3>
                    <p style="color:var(--text-light); margin-bottom: 2rem;">لم تقم بإضافة أي منتجات للسلة بعد.</p>
                    <a href="index.html" class="btn" style="width: auto; padding: 0.8rem 2.5rem;">تسوق الآن</a>
                </div>
            `;
      if (subtotalEl) subtotalEl.textContent = "0 ج.م";
      if (totalEl) totalEl.textContent = "0 ج.م";
      return;
    }

    tbody.innerHTML = cart.map((item, index) => `
            <tr class="reveal" style="animation-delay: ${index * 0.1}s">
                <td>
                    <div class="cart-item-info">
                        <img src="${item.image}" class="cart-img" alt="${item.name}">
                        <div class="cart-details">
                            <h4>${item.name}</h4>
                            <div class="cart-meta">
                                اللون: <span style="display:inline-block; width:12px; height:12px; background:${item.options.color}; border-radius:50%; border:1px solid #ddd; vertical-align:middle;"></span>
                                &nbsp;|&nbsp; المقاس: ${item.options.size}
                            </div>
                            <button class="remove-btn desktop-only" onclick="window.removeCartItem(${index})">إزالة</button>
                        </div>
                    </div>
                </td>
                <td class="desktop-only">
                    <div>
                        <div style="font-weight:600;">${formatPrice(item.price)}</div>
                        <del style="color:#ccc; font-size:0.8rem;">${formatPrice(item.oldPrice)}</del>
                    </div>
                </td>
                <td>
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="window.updateCartItem(${index}, ${item.qty - 1})">-</button>
                        <div class="qty-val">${item.qty}</div>
                        <button class="qty-btn" onclick="window.updateCartItem(${index}, ${item.qty + 1})">+</button>
                    </div>
                    <button class="remove-btn mobile-only" style="margin-top:10px; display:none;" onclick="window.removeCartItem(${index})">حذف</button>
                </td>
                <td style="font-weight:700;">${formatPrice(item.price * item.qty)}</td>
                <td class="desktop-only"></td>
            </tr>
        `).join("");

    const total = getCartTotal();
    subtotalEl.textContent = formatPrice(total);
    totalEl.textContent = formatPrice(total);
  };

  // Expose helpers globally
  window.updateCartItem = updateCartItem;
  window.removeCartItem = removeCartItem;

  // ─── Page: Checkout ───────────────────────────────────────────────────
  function renderCheckoutSummary() {
    const container = document.getElementById("checkoutItems");
    const totalEl = document.getElementById("checkoutTotal");
    if (!container) return;

    container.innerHTML = cart.map(item => `
            <div class="summary-item" style="padding: 1rem 0; border-bottom: 1px solid var(--border);">
                <div style="display:flex; gap:15px; align-items: center;">
                    <img src="${item.image}" style="width:60px; height:75px; object-fit:cover; border-radius:4px; border:1px solid var(--border);">
                    <div style="flex: 1;">
                        <div style="font-weight:600; font-size: 0.95rem; margin-bottom: 4px;">${item.name}</div>
                        <div style="font-size:0.85rem; color:var(--text-light);">
                             العدد: ${item.qty} &times; ${formatPrice(item.price)}
                        </div>
                        <div style="font-size:0.8rem; color:var(--text-light); margin-top: 2px;">
                            ${item.options.size} / <span style="font-weight:bold;">${item.options.color}</span>
                        </div>
                    </div>
                </div>
                <div style="font-weight:700;">${formatPrice(item.qty * item.price)}</div>
            </div>
        `).join("");

    const total = getCartTotal();
    if (totalEl) totalEl.textContent = formatPrice(total);
  }

  // ─── FINAL SUBMIT LOGIC (Updated Layout) ──────────────────────────────
  window.submitOrder = function () {
    // Capture Split Fields
    const firstName = document.getElementById("c_first_name")?.value || "";
    const lastName = document.getElementById("c_last_name")?.value || "";
    const fullName = `${firstName} ${lastName}`.trim() || ""; // Allow empty if user bypasses (as requested)

    const phone = document.getElementById("c_phone")?.value || "";

    // Address Aggregation
    const addressLine = document.getElementById("c_address_1")?.value || "";
    const city = document.getElementById("c_city")?.value || "";
    const state = document.getElementById("c_state")?.value || "";
    const fullAddress = [addressLine, city, state].filter(Boolean).join(", ");

    const email = document.getElementById("c_email")?.value || "";
    const notes = document.getElementById("c_notes")?.value || "";

    // Bypass Validation (User Request: "Even if data is wrong")
    // No checks here.

    const targetNumber = "201124043956";

    let msg = `*طلب جديد من BANAN Store (Luxury)* 🍌✨\n` +
      `--------------------\n` +
      `👤 العميل: ${fullName}\n` +
      `📱 موبايل: ${phone}\n` +
      `📍 العنوان: ${fullAddress}\n`;

    if (email) msg += `📧 إيميل: ${email}\n`;
    if (notes) msg += `📝 ملاحظات: ${notes}\n`;

    msg += `--------------------\n📦 *المنتجات:*\n`;

    cart.forEach(item => {
      msg += `▫️ ${item.qty} x ${item.name}\n   (${item.options.size} | ${item.options.color}) ➡ ${formatPrice(item.price * item.qty)}\n`;
    });

    msg += `--------------------\n` +
      `💰 *الإجمالي النهائي: ${formatPrice(getCartTotal())}*\n` +
      `--------------------\n` +
      `طريقة الدفع: 💵 الدفع عند الاستلام (COD)`;

    const url = `https://wa.me/${targetNumber}?text=${encodeURIComponent(msg)}`;

    // Clear Cart
    cart = [];
    saveCart();

    // Force Redirect
    window.location.assign(url);
  };

  // ─── Init ─────────────────────────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    renderProductGrid();
    if (document.getElementById("checkoutItems")) renderCheckoutSummary();
  });

})();
