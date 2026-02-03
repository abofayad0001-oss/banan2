/**
 * بنان — إتمام الطلب
 * صفحة الطلب: السلة، بيانات العميل، إرسال على واتساب، طلبات محفوظة، إلغاء طلب
 */

(function () {
  "use strict";

  const STORAGE_KEYS = { cart: "banan_cart", orders: "banan_orders", settings: "banan_settings" };

  // ─── عناصر DOM ─────────────────────────────────────────────────────
  function getEl(id) {
    return document.getElementById(id);
  }

  const $ = {
    orderItems: () => getEl("orderItems"),
    orderTotal: () => getEl("orderTotal"),
    checkoutCount: () => getEl("checkoutCount"),
    checkoutForm: () => getEl("checkoutForm"),
    checkoutHint: () => getEl("checkoutHint"),
    clearBtn: () => getEl("clearBtn"),
    savedOrdersList: () => getEl("savedOrdersList"),
    year: () => getEl("year"),
  };

  // ─── تخزين محلي ─────────────────────────────────────────────────────
  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      const data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(Array.isArray(items) ? items : []));
  }

  function loadOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.orders);
      const data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(Array.isArray(orders) ? orders : []));
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.settings);
      const defaultNumber = "01124043956"; // Default User Number
      if (!raw) return { whatsapp: defaultNumber };
      const p = JSON.parse(raw);
      return { whatsapp: String(p?.whatsapp || defaultNumber).trim() };
    } catch {
      return { whatsapp: "01124043956" };
    }
  }

  // ─── مساعدات ─────────────────────────────────────────────────────────
  function formatPrice(n) {
    return new Intl.NumberFormat("ar-EG").format(Number(n) || 0);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalizeWhatsapp(raw) {
    const digits = String(raw ?? "").replace(/\D/g, "");
    if (digits.startsWith("0") && digits.length >= 10) return "2" + digits;
    return digits;
  }

  function getCartCount(items) {
    return (items || []).reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
  }

  function getCartTotal(items) {
    return (items || []).reduce((sum, it) => sum + (Number(it.qty) || 0) * (Number(it.price) || 0), 0);
  }

  // ─── واجهة: ملخص الطلب (السلة) ───────────────────────────────────────
  function renderCart(cartItems) {
    const countEl = $.checkoutCount();
    const totalEl = $.orderTotal();
    const itemsEl = $.orderItems();
    if (!itemsEl) return;

    if (countEl) countEl.textContent = String(getCartCount(cartItems));
    if (totalEl) totalEl.textContent = formatPrice(getCartTotal(cartItems));

    if (!cartItems || cartItems.length === 0) {
      itemsEl.innerHTML = '<p class="hint">السلة فاضية. ارجع اختار منتجات من صفحة المنتجات.</p>';
      return;
    }

    itemsEl.innerHTML = cartItems
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item__top">
          <div>
            <div class="cart-item__name">${escapeHtml(item.name)}</div>
            <div class="cart-item__sub">${formatPrice(item.price)} ج.م للقطعة</div>
          </div>
          <span class="tag">${escapeHtml(String(item.qty))}</span>
        </div>
        <div class="cart-item__controls">
          <div class="price">${formatPrice((item.qty || 0) * (item.price || 0))} <span class="currency">ج.م</span></div>
        </div>
      </div>
    `
      )
      .join("");
  }

  // ─── واجهة: طلباتك المحفوظة ──────────────────────────────────────────
  function renderOrders() {
    const listEl = $.savedOrdersList();
    if (!listEl) return;

    const orders = loadOrders();
    if (orders.length === 0) {
      listEl.innerHTML = '<p class="hint">مافيش طلبات محفوظة.</p>';
      return;
    }

    listEl.innerHTML = orders
      .map((order) => {
        const dateStr = order.createdAt
          ? new Date(order.createdAt).toLocaleString("ar-EG", { dateStyle: "short", timeStyle: "short" })
          : "—";
        const statusText = order.status === "cancelled" ? "ملغي" : "قيد الانتظار";
        const statusClass = order.status === "cancelled" ? "order-status order-status--cancelled" : "order-status";
        const items = order.items || [];
        const preview = items.slice(0, 3).map((it) => `${it.qty}× ${it.name}`).join("، ");
        const more = items.length > 3 ? "..." : "";
        const total = formatPrice(order.total || 0);
        const cancelBtn =
          order.status === "pending"
            ? `<button class="btn remove btn--small" type="button" data-cancel-order="${escapeHtml(order.id)}">إلغاء الطلب</button>`
            : "";
        return `
      <div class="saved-order" data-order-id="${escapeHtml(order.id)}">
        <div class="saved-order__top">
          <span class="saved-order__date">${escapeHtml(dateStr)}</span>
          <span class="${statusClass}">${escapeHtml(statusText)}</span>
        </div>
        <div class="saved-order__name">${escapeHtml(order.name)}</div>
        <div class="saved-order__sub">${escapeHtml(preview)}${escapeHtml(more)} — ${total} ج.م</div>
        ${cancelBtn}
      </div>
    `;
      })
      .join("");

    listEl.querySelectorAll("[data-cancel-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cancel-order");
        if (id) cancelOrder(id);
      });
    });
  }

  // ─── إلغاء طلب ──────────────────────────────────────────────────────
  function cancelOrder(orderId) {
    const orders = loadOrders();
    const order = orders.find((o) => o.id === orderId);
    if (!order || order.status !== "pending") return;
    order.status = "cancelled";
    saveOrders(orders);
    renderOrders();
    const hint = $.checkoutHint();
    if (hint) hint.textContent = "تم إلغاء الطلب.";
  }

  // ─── نص الطلب لواتساب ────────────────────────────────────────────────
  function buildOrderText(cartItems, customer) {
    const lines = [
      "طلب جديد من متجر بنان",
      "--------------------",
      `الاسم: ${customer.name}`,
      `الموبايل: ${customer.phone}`,
      `العنوان: ${customer.address}`,
      `طريقة الدفع: ${customer.paymentMethod}`,
    ];
    if (customer.notes) lines.push(`ملاحظات: ${customer.notes}`);
    lines.push("--------------------");
    (cartItems || []).forEach((it) => {
      lines.push(`${it.qty} × ${it.name} = ${formatPrice((it.qty || 0) * (it.price || 0))} ج.م`);
    });
    lines.push("--------------------");
    lines.push(`الإجمالي: ${formatPrice(getCartTotal(cartItems))} ج.م`);
    return lines.join("\n");
  }

  // ─── إرسال الطلب (قاعدة البيانات + واتساب) ─────────────────────────────
  // ─── إرسال الطلب (قاعدة البيانات + واتساب) ─────────────────────────────
  // ─── إرسال الطلب (قاعدة البيانات + واتساب) ─────────────────────────────
  // Exposed globally for onclick handler
  window.submitOrder = async function (e) {
    if (e && e.preventDefault) e.preventDefault();

    // DEBUG: Confirm function is called
    console.log("Submit Order Triggered");

    // Fail-safe: Try-catch block to ensure we don't fail silently
    try {
      const form = $.checkoutForm();
      const hintEl = $.checkoutHint();
      if (!form) { alert('خطأ: النموذج غير موجود'); return; }

      // Manual Validation (Since we removed type="submit")
      const fd = new FormData(form);
      const name = String(fd.get("name") ?? "").trim();
      const phone = String(fd.get("phone") ?? "").trim();
      const address = String(fd.get("address") ?? "").trim();
      const notes = String(fd.get("notes") ?? "").trim();
      const paymentMethod = String(fd.get("payment_method") ?? "cod");

      if (!name || !phone || !address) {
        if (hintEl) {
          hintEl.textContent = "من فضلك املا الاسم والموبايل والعنوان.";
          hintEl.style.color = "red";
        } else {
          alert("من فضلك املا البيانات المطلوبة (الاسم، الموبايل، العنوان)");
        }
        // Highlight empty fields
        if (!name) document.getElementById('c_name').style.borderColor = 'red';
        if (!phone) document.getElementById('c_phone').style.borderColor = 'red';
        if (!address) document.getElementById('c_address').style.borderColor = 'red';
        return;
      }

      let cartItems = loadCart();
      if (!cartItems || cartItems.length === 0) {
        // Offer Test Order Mode
        if (confirm("السلة فاضية! هل تريد إرسال طلب تجريبي (Test Order)؟")) {
          cartItems = [{ name: "طلب تجريبي (Test Item)", price: 1, qty: 1 }];
        } else {
          if (hintEl) hintEl.textContent = "السلة فاضية.";
          else alert("السلة فاضية! اختر منتجات أولاً.");
          return;
        }
      }

      // Show visual feedback immediately
      const btn = document.getElementById('submitBtn');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `جاري حفظ الطلب... 💾`;
      }
      if (hintEl) hintEl.textContent = "جاري تسجيل الطلب...";

      // 1. Prepare WhatsApp Link (PRIORITY)
      const settings = loadSettings();
      const targetNumber = normalizeWhatsapp(settings.whatsapp);

      // Update UI for redirect
      if (btn) btn.innerHTML = `جاري التحويل للواتساب... 🚀`;

      // 2. Clear Cart & Save Local Order
      let methodText = paymentMethod === 'cod' ? 'الدفع عند الاستلام' : 'محفظة فودافون كاش';

      const newOrder = {
        id: "ord_" + Date.now(),
        createdAt: new Date().toISOString(),
        name, phone, address, notes, paymentMethod,
        items: cartItems,
        total: getCartTotal(cartItems),
        status: "pending"
      };

      const orders = loadOrders();
      orders.unshift(newOrder);
      saveOrders(orders); // Keep client-side history
      saveCart([]); // Clear cart

      // 3. Redirect (with delay to show success)
      const text = buildOrderText(cartItems, { name, phone, address, notes, paymentMethod: methodText });
      const url = `https://wa.me/${targetNumber}?text=${encodeURIComponent(text)}`;

      console.log("Redirecting to:", url);

      if (hintEl) {
        hintEl.textContent = "تم حفظ الطلب! جاري التحويل للواتساب...";
        hintEl.style.color = "green";
      }

      if (btn) {
        btn.disabled = false; // Re-enable if they need to click again
        btn.style.background = "#25D366";
        btn.innerHTML = "اضغط هنا إذا لم يتم التحويل 💬";
        btn.onclick = function () { window.location.href = url; };
      }

      // Render orders immediately so they see it
      renderOrders();

      setTimeout(() => {
        window.location.href = url;
      }, 1500);

    } catch (err) {
      alert("حدث خطأ مفاجئ: " + err.message);
      console.error(err);
    }
  };

  // ─── تفريغ السلة ─────────────────────────────────────────────────────
  function clearCartClick() {
    saveCart([]);
    renderCart([]);
    const hint = $.checkoutHint();
    if (hint) hint.textContent = "تم تفريغ السلة.";
  }

  // ─── تهيئة الصفحة ───────────────────────────────────────────────────
  function bind(elFn, event, handler) {
    const node = typeof elFn === "function" ? elFn() : elFn;
    if (node) node.addEventListener(event, handler);
  }

  function init() {
    const yearEl = $.year();
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const cartItems = loadCart();
    renderCart(cartItems);
    renderOrders();

    // bind($.checkoutForm(), "submit", submitOrder); // Removed submit listener
    bind($.clearBtn(), "click", clearCartClick);
  }

  init();
})();
