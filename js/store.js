/* ==========================================================================
   VIVANO GRILL — Client Store, Validation, Pricing & Persistence Engine
   ========================================================================== */
(function (global) {
  'use strict';

  var PREFIX = 'vivano_grill_v1_';

  function readLS(key, fallback) {
    try {
      var raw = global.localStorage.getItem(PREFIX + key);
      if (!raw) return clone(fallback);
      return JSON.parse(raw);
    } catch (e) {
      return clone(fallback);
    }
  }

  function writeLS(key, value) {
    try {
      global.localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatINR(amount) {
    var num = Number(amount) || 0;
    return '₹' + num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
  }

  function getConfig() {
    var base = clone(global.VivanoData.DEFAULT_CONFIG);
    var saved = readLS('config', null);
    if (!saved) return base;
    return Object.assign({}, base, saved, {
      deliverySettings: Object.assign({}, base.deliverySettings, saved.deliverySettings || {}),
      paymentSettings: Object.assign({}, base.paymentSettings, saved.paymentSettings || {}),
      reservationSettings: Object.assign({}, base.reservationSettings, saved.reservationSettings || {}),
      content: Object.assign({}, base.content, saved.content || {})
    });
  }

  function saveConfig(next) {
    writeLS('config', next);
  }

  function getMenu() {
    var saved = readLS('menu', null);
    if (Array.isArray(saved) && saved.length) return saved;
    return clone(global.VivanoData.DEFAULT_MENU);
  }

  function saveMenu(items) {
    writeLS('menu', items);
  }

  function getGallery() {
    var saved = readLS('gallery', null);
    if (Array.isArray(saved) && saved.length) return saved;
    return clone(global.VivanoData.DEFAULT_GALLERY);
  }

  function saveGallery(items) {
    writeLS('gallery', items);
  }

  /* ---------------- CART ---------------- */
  function getCart() {
    var cart = readLS('cart', []);
    return Array.isArray(cart) ? cart : [];
  }

  function saveCart(cart) {
    writeLS('cart', cart);
    global.dispatchEvent(new CustomEvent('vivano:cart-changed', { detail: cart }));
  }

  function addToCart(itemId, qty, variant, notes) {
    qty = Math.max(1, parseInt(qty, 10) || 1);
    variant = (variant || '').trim();
    notes = (notes || '').trim();
    var menu = getMenu();
    var product = menu.find(function (m) { return m.id === itemId; });
    if (!product || product.available === false) return false;

    var cart = getCart();
    var existing = cart.find(function (c) {
      return c.itemId === itemId && (c.variant || '') === variant && (c.notes || '') === notes;
    });

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        lineId: 'line_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
        itemId: itemId,
        variant: variant,
        notes: notes,
        qty: qty
      });
    }
    saveCart(cart);
    return true;
  }

  function updateCartQty(lineId, delta) {
    var cart = getCart();
    var next = [];
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].lineId === lineId) {
        var q = cart[i].qty + delta;
        if (q > 0) {
          cart[i].qty = q;
          next.push(cart[i]);
        }
      } else {
        next.push(cart[i]);
      }
    }
    saveCart(next);
  }

  function removeFromCart(lineId) {
    var cart = getCart().filter(function (c) { return c.lineId !== lineId; });
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getHydratedCart() {
    var menu = getMenu();
    var cart = getCart();
    var hydrated = [];
    for (var i = 0; i < cart.length; i++) {
      var line = cart[i];
      var product = menu.find(function (m) { return m.id === line.itemId; });
      if (product) {
        hydrated.push({
          lineId: line.lineId,
          itemId: product.id,
          name: product.name,
          image: product.image,
          price: Number(product.price) || 0,
          startingFrom: Boolean(product.startingFrom),
          diet: product.diet,
          variant: line.variant || '',
          notes: line.notes || '',
          qty: line.qty,
          lineTotal: (Number(product.price) || 0) * line.qty
        });
      }
    }
    return hydrated;
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) { return sum + (item.qty || 0); }, 0);
  }

  function calculateTotals(hydratedItems, fulfillment, couponCode) {
    var cfg = getConfig();
    var ds = cfg.deliverySettings;
    var subtotal = hydratedItems.reduce(function (s, x) { return s + x.lineTotal; }, 0);
    var discount = 0;
    var appliedCoupon = null;

    if (couponCode) {
      var cleanCode = String(couponCode).trim().toUpperCase();
      var coupons = Array.isArray(cfg.coupons) ? cfg.coupons : [];
      var found = coupons.find(function (c) {
        return c.active && c.code.toUpperCase() === cleanCode;
      });
      if (found && subtotal >= (Number(found.minOrder) || 0)) {
        if (found.type === 'percent') {
          discount = Math.round((subtotal * Number(found.value)) / 100);
        } else {
          discount = Math.min(subtotal, Number(found.value) || 0);
        }
        appliedCoupon = found;
      }
    }

    var taxable = Math.max(0, subtotal - discount);
    var tax = Math.round((taxable * (Number(ds.taxRatePercent) || 0)) / 100);
    var deliveryFee = 0;
    if (fulfillment === 'delivery' && subtotal > 0) {
      deliveryFee = subtotal >= (Number(ds.freeDeliveryThreshold) || 999999) ? 0 : (Number(ds.deliveryFee) || 0);
    }

    return {
      subtotal: subtotal,
      discount: discount,
      tax: tax,
      taxRate: Number(ds.taxRatePercent) || 0,
      deliveryFee: deliveryFee,
      total: taxable + tax + deliveryFee,
      appliedCoupon: appliedCoupon
    };
  }

  /* ---------------- ORDERS ---------------- */
  function getOrders() {
    var list = readLS('orders', []);
    return Array.isArray(list) ? list : [];
  }

  function saveOrders(list) {
    writeLS('orders', list);
  }

  function createOrderRequest(payload) {
    var orders = getOrders();
    var ref = 'VG-ORD-' + String(Date.now()).slice(-6);
    var order = Object.assign({}, payload, {
      orderNumber: ref,
      createdAt: new Date().toISOString(),
      status: payload.paymentStatus === 'Paid (Gateway Verified)' ? 'Confirmed' : 'Pending Restaurant Confirmation',
      timeline: [
        {
          label: 'Order Request Submitted',
          time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          done: true
        },
        {
          label: 'Kitchen Acceptance',
          time: 'Awaiting restaurant confirmation',
          done: false
        },
        {
          label: 'Fresh Preparation',
          time: 'Pending',
          done: false
        },
        {
          label: payload.fulfillment === 'pickup' ? 'Ready for In-Store Pickup' : 'Out for Delivery',
          time: 'Pending',
          done: false
        }
      ]
    });
    orders.unshift(order);
    saveOrders(orders);
    return order;
  }

  function updateOrderStatus(orderNumber, nextStatus) {
    var orders = getOrders();
    var idx = orders.findIndex(function (o) { return o.orderNumber === orderNumber; });
    if (idx === -1) return null;
    orders[idx].status = nextStatus;
    var steps = ['Order Request Submitted', 'Confirmed', 'Preparing', 'Ready / Out for Delivery', 'Completed'];
    var activeRank = steps.indexOf(nextStatus);
    if (nextStatus === 'Cancelled') {
      orders[idx].timeline.push({
        label: 'Order Cancelled',
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        done: true
      });
    } else if (activeRank >= 1) {
      orders[idx].timeline = orders[idx].timeline.map(function (t, i) {
        return {
          label: t.label,
          time: i <= activeRank ? (t.done ? t.time : 'Updated ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })) : 'Pending',
          done: i <= activeRank
        };
      });
    }
    saveOrders(orders);
    return orders[idx];
  }

  /* ---------------- RESERVATIONS ---------------- */
  function getReservations() {
    var list = readLS('reservations', []);
    return Array.isArray(list) ? list : [];
  }

  function saveReservations(list) {
    writeLS('reservations', list);
  }

  function parseTime12ToMinutes(timeStr) {
    var m = String(timeStr || '').match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!m) return null;
    var h = parseInt(m[1], 10);
    var min = parseInt(m[2], 10);
    var mer = m[3].toUpperCase();
    if (mer === 'PM' && h !== 12) h += 12;
    if (mer === 'AM' && h === 12) h = 0;
    return h * 60 + min;
  }

  function getSlotUsedSeats(dateStr, timeStr) {
    var all = getReservations();
    return all.reduce(function (sum, r) {
      if (r.date === dateStr && r.time === timeStr && r.status !== 'Cancelled' && r.status !== 'Rejected') {
        return sum + (parseInt(r.guests, 10) || 0);
      }
      return sum;
    }, 0);
  }

  function getSlotRemainingSeats(dateStr, timeStr) {
    var cfg = getConfig();
    var cap = Number(cfg.reservationSettings.totalSeatsPerSlot) || 40;
    return Math.max(0, cap - getSlotUsedSeats(dateStr, timeStr));
  }

  function isSlotInPast(dateStr, timeStr) {
    if (!dateStr || !timeStr) return true;
    var mins = parseTime12ToMinutes(timeStr);
    if (mins == null) return false;
    var parts = dateStr.split('-');
    if (parts.length !== 3) return true;
    var slotDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), Math.floor(mins / 60), mins % 60, 0);
    return slotDate.getTime() < Date.now();
  }

  function createReservationRequest(payload) {
    var list = getReservations();
    var cleanPhone = String(payload.phone || '').replace(/\D/g, '').slice(-10);

    // Prevent duplicate active booking for same phone + date + time
    var duplicate = list.find(function (r) {
      return r.date === payload.date &&
        r.time === payload.time &&
        String(r.phone || '').replace(/\D/g, '').slice(-10) === cleanPhone &&
        r.status !== 'Cancelled' && r.status !== 'Rejected';
    });
    if (duplicate) {
      return { error: 'An active booking request already exists for this phone number at ' + payload.time + ' on ' + payload.date + ' (Ref: ' + duplicate.bookingRef + ').' };
    }

    if (isSlotInPast(payload.date, payload.time)) {
      return { error: 'Selected date or time slot is in the past. Please choose an upcoming time slot.' };
    }

    var remaining = getSlotRemainingSeats(payload.date, payload.time);
    if (Number(payload.guests) > remaining) {
      return { error: 'Only ' + remaining + ' seats remaining for this time slot. Please choose another time or fewer guests.' };
    }

    var record = Object.assign({}, payload, {
      bookingRef: 'VG-RES-' + String(Date.now()).slice(-6),
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString()
    });
    list.unshift(record);
    saveReservations(list);
    return { reservation: record };
  }

  /* ---------------- REVIEWS & CONTACT MESSAGES ---------------- */
  function getGuestReviews() {
    var list = readLS('guest_reviews', []);
    return Array.isArray(list) ? list : [];
  }

  function addGuestReview(entry) {
    var list = getGuestReviews();
    list.unshift(Object.assign({}, entry, {
      id: 'rev_' + Date.now(),
      createdAt: new Date().toISOString()
    }));
    writeLS('guest_reviews', list);
    return list;
  }

  function getMessages() {
    var list = readLS('messages', []);
    return Array.isArray(list) ? list : [];
  }

  function addMessage(msg) {
    var list = getMessages();
    list.unshift(Object.assign({}, msg, {
      id: 'msg_' + Date.now(),
      createdAt: new Date().toISOString()
    }));
    writeLS('messages', list);
    return list;
  }

  /* ---------------- CUSTOMER ACCOUNT ---------------- */
  function getAccount() {
    return readLS('account', {
      signedIn: false,
      name: '',
      phone: '',
      email: '',
      savedAddress: ''
    });
  }

  function saveAccount(acc) {
    writeLS('account', acc);
  }

  /* ---------------- ADMIN AUTH (CLIENT GATE) ---------------- */
  // Default passcode: "vivano711104" (hashed via SHA-256; user can change it inside Admin)
  var DEFAULT_PASSCODE_HASH = 'c9c33717837b4b8b0050e8cc50036816748f0915de5044cc3b9fb69deef02067';

  function sha256Hex(str) {
    if (global.crypto && global.crypto.subtle && global.TextEncoder) {
      var data = new global.TextEncoder().encode(str);
      return global.crypto.subtle.digest('SHA-256', data).then(function (buf) {
        return Array.from(new Uint8Array(buf)).map(function (b) {
          return b.toString(16).padStart(2, '0');
        }).join('');
      });
    }
    // Fallback deterministic non-crypto digest if file:// without subtle crypto
    var h = 0;
    for (var i = 0; i < str.length; i++) {
      h = ((h << 5) - h) + str.charCodeAt(i);
      h |= 0;
    }
    return Promise.resolve('fallback_' + String(h));
  }

  function verifyAdminPasscode(passcode) {
    var savedHash = readLS('admin_hash', null);
    return sha256Hex(passcode).then(function (hex) {
      var expected = savedHash || DEFAULT_PASSCODE_HASH;
      if (hex === expected || (!savedHash && passcode === 'vivano711104')) {
        try {
          global.sessionStorage.setItem(PREFIX + 'admin_authed', '1');
        } catch (e) {}
        return true;
      }
      return false;
    });
  }

  function isAdminAuthed() {
    try {
      return global.sessionStorage.getItem(PREFIX + 'admin_authed') === '1';
    } catch (e) {
      return false;
    }
  }

  function logoutAdmin() {
    try {
      global.sessionStorage.removeItem(PREFIX + 'admin_authed');
    } catch (e) {}
  }

  function setAdminPasscode(newPasscode) {
    return sha256Hex(newPasscode).then(function (hex) {
      writeLS('admin_hash', hex);
      return true;
    });
  }

  function isValidPhone(phone) {
    var digits = String(phone || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  }

  global.VivanoStore = {
    escapeHtml: escapeHtml,
    formatINR: formatINR,
    isValidPhone: isValidPhone,
    getConfig: getConfig,
    saveConfig: saveConfig,
    getMenu: getMenu,
    saveMenu: saveMenu,
    getGallery: getGallery,
    saveGallery: saveGallery,
    getCart: getCart,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getHydratedCart: getHydratedCart,
    getCartCount: getCartCount,
    calculateTotals: calculateTotals,
    getOrders: getOrders,
    saveOrders: saveOrders,
    createOrderRequest: createOrderRequest,
    updateOrderStatus: updateOrderStatus,
    getReservations: getReservations,
    saveReservations: saveReservations,
    getSlotRemainingSeats: getSlotRemainingSeats,
    isSlotInPast: isSlotInPast,
    createReservationRequest: createReservationRequest,
    getGuestReviews: getGuestReviews,
    addGuestReview: addGuestReview,
    getMessages: getMessages,
    addMessage: addMessage,
    getAccount: getAccount,
    saveAccount: saveAccount,
    verifyAdminPasscode: verifyAdminPasscode,
    isAdminAuthed: isAdminAuthed,
    logoutAdmin: logoutAdmin,
    setAdminPasscode: setAdminPasscode
  };
})(window);
