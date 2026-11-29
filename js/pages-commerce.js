/* ==========================================================================
   VIVANO GRILL — Commerce, Reservations, Account & Admin Controllers
   ========================================================================== */
(function (global) {
  'use strict';

  var S = global.VivanoStore;
  var UI = global.VivanoUI;
  var D = global.VivanoData;

  /* ---------------- CART PAGE ---------------- */
  function initCartPage() {
    var itemsHost = document.getElementById('cart-items-list');
    var summaryHost = document.getElementById('cart-summary-card');
    if (!itemsHost || !summaryHost) return;

    var fulfillment = 'delivery';
    var couponCode = '';

    function render() {
      var items = S.getHydratedCart();
      if (!items.length) {
        itemsHost.innerHTML =
          '<div class="card" style="text-align:center;padding:36px 20px;">' +
            '<h2>Your Shopping Cart is Empty</h2>' +
            '<p class="text-muted">Browse our Chinese, North Indian, Biryani, BBQ &amp; Bengal Vetki Seafood menu to add dishes.</p>' +
            '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px;">' +
              '<a href="menu.html" class="btn btn-primary">Explore Menu</a>' +
              '<a href="order.html" class="btn btn-outline">Quick Order</a>' +
            '</div>' +
          '</div>';
        summaryHost.innerHTML = '';
        return;
      }

      itemsHost.innerHTML = items.map(function (it) {
        return '<div class="card" style="margin-bottom:12px;">' +
          '<div style="display:flex;gap:14px;align-items:flex-start;">' +
            '<img src="' + S.escapeHtml(it.image) + '" alt="' + S.escapeHtml(it.name) + '" style="width:78px;height:78px;object-fit:cover;border-radius:10px;flex-shrink:0;">' +
            '<div style="flex:1;min-width:0;">' +
              '<div class="flex-between" style="align-items:flex-start;">' +
                '<div>' +
                  '<strong>' + S.escapeHtml(it.name) + '</strong>' +
                  (it.variant ? '<div class="text-sm text-gold">' + S.escapeHtml(it.variant) + '</div>' : '') +
                  (it.notes ? '<div class="text-sm text-muted">Note: ' + S.escapeHtml(it.notes) + '</div>' : '') +
                '</div>' +
                '<button type="button" class="icon-btn" data-cart-remove="' + S.escapeHtml(it.lineId) + '" aria-label="Remove">&times;</button>' +
              '</div>' +
              '<div class="flex-between mt-2">' +
                '<div class="qty-control">' +
                  '<button type="button" data-cart-dec="' + S.escapeHtml(it.lineId) + '" aria-label="Decrease">&minus;</button>' +
                  '<span>' + it.qty + '</span>' +
                  '<button type="button" data-cart-inc="' + S.escapeHtml(it.lineId) + '" aria-label="Increase">+</button>' +
                '</div>' +
                '<strong>' + S.formatINR(it.lineTotal) + '</strong>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');

      var totals = S.calculateTotals(items, fulfillment, couponCode);
      var cfg = S.getConfig();

      summaryHost.innerHTML =
        '<div class="card">' +
          '<h3 style="margin-bottom:12px;">Order Summary</h3>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">' +
            '<button type="button" class="filter-pill ' + (fulfillment === 'delivery' ? 'active' : '') + '" data-cart-fulfill="delivery">Delivery</button>' +
            '<button type="button" class="filter-pill ' + (fulfillment === 'pickup' ? 'active' : '') + '" data-cart-fulfill="pickup">In-Store Pickup</button>' +
          '</div>' +
          '<form id="cart-coupon-form" style="display:flex;gap:8px;margin-bottom:14px;">' +
            '<input id="cart-coupon-input" class="input" type="text" placeholder="Coupon code (e.g. VIVANO10)" value="' + S.escapeHtml(couponCode) + '">' +
            '<button type="submit" class="btn btn-outline btn-sm">Apply</button>' +
          '</form>' +
          (couponCode && !totals.appliedCoupon ? '<p class="text-sm" style="color:#FCA5A5;">Coupon not valid or minimum order not met.</p>' : '') +
          (totals.appliedCoupon ? '<p class="text-sm text-gold">Applied: ' + S.escapeHtml(totals.appliedCoupon.code) + ' (-' + S.formatINR(totals.discount) + ')</p>' : '') +
          '<div style="display:grid;gap:8px;font-size:0.94rem;border-top:1px solid var(--border-dark);padding-top:12px;">' +
            '<div class="flex-between"><span>Subtotal</span><span>' + S.formatINR(totals.subtotal) + '</span></div>' +
            (totals.discount > 0 ? '<div class="flex-between text-gold"><span>Coupon Discount</span><span>-' + S.formatINR(totals.discount) + '</span></div>' : '') +
            '<div class="flex-between"><span>Taxes (' + totals.taxRate + '%)</span><span>' + S.formatINR(totals.tax) + '</span></div>' +
            '<div class="flex-between"><span>' + (fulfillment === 'delivery' ? 'Delivery Charge' : 'Pickup Fee') + '</span><span>' + (totals.deliveryFee === 0 ? 'Free' : S.formatINR(totals.deliveryFee)) + '</span></div>' +
            '<div class="flex-between" style="font-size:1.15rem;font-weight:700;border-top:1px solid var(--border-dark);padding-top:10px;"><span>Estimated Total</span><span class="text-gold">' + S.formatINR(totals.total) + '</span></div>' +
          '</div>' +
          (fulfillment === 'delivery' && totals.deliveryFee > 0 ? '<p class="text-sm text-muted mt-1">Free delivery on orders ' + S.formatINR(cfg.deliverySettings.freeDeliveryThreshold) + '+</p>' : '') +
          '<a href="checkout.html?mode=' + encodeURIComponent(fulfillment) + (totals.appliedCoupon ? '&coupon=' + encodeURIComponent(totals.appliedCoupon.code) : '') + '" class="btn btn-primary btn-block mt-3">Proceed to Checkout</a>' +
          '<button type="button" id="clear-cart-btn" class="btn btn-outline btn-sm btn-block mt-2">Clear Cart</button>' +
        '</div>';

      itemsHost.querySelectorAll('[data-cart-dec]').forEach(function (b) {
        b.addEventListener('click', function () { S.updateCartQty(this.dataset.cartDec, -1); render(); });
      });
      itemsHost.querySelectorAll('[data-cart-inc]').forEach(function (b) {
        b.addEventListener('click', function () { S.updateCartQty(this.dataset.cartInc, 1); render(); });
      });
      itemsHost.querySelectorAll('[data-cart-remove]').forEach(function (b) {
        b.addEventListener('click', function () { S.removeFromCart(this.dataset.cartRemove); render(); });
      });
      summaryHost.querySelectorAll('[data-cart-fulfill]').forEach(function (b) {
        b.addEventListener('click', function () { fulfillment = this.dataset.cartFulfill; render(); });
      });
      var cForm = document.getElementById('cart-coupon-form');
      if (cForm) {
        cForm.addEventListener('submit', function (e) {
          e.preventDefault();
          couponCode = document.getElementById('cart-coupon-input').value.trim();
          render();
        });
      }
      var clr = document.getElementById('clear-cart-btn');
      if (clr) {
        clr.addEventListener('click', function () { S.clearCart(); render(); });
      }
    }

    render();
    global.addEventListener('vivano:cart-changed', render);
  }

  /* ---------------- CHECKOUT PAGE ---------------- */
  function initCheckoutPage() {
    var root = document.getElementById('checkout-root');
    if (!root) return;

    var cfg = S.getConfig();
    var params = new URLSearchParams(global.location.search);
    var fulfillment = params.get('mode') === 'pickup' ? 'pickup' : 'delivery';
    var couponCode = params.get('coupon') || '';
    var acc = S.getAccount();

    function renderCheckout() {
      var items = S.getHydratedCart();
      if (!items.length) {
        root.innerHTML =
          '<div class="card" style="text-align:center;padding:36px 20px;">' +
            '<h2>Your Cart is Empty</h2>' +
            '<p class="text-muted">Add dishes from the menu before checking out.</p>' +
            '<a href="menu.html" class="btn btn-primary mt-2">Browse Menu</a>' +
          '</div>';
        return;
      }

      var totals = S.calculateTotals(items, fulfillment, couponCode);
      var hasRazorpayKey = Boolean(cfg.paymentSettings && cfg.paymentSettings.razorpayKeyId);

      root.innerHTML =
        '<div class="grid grid-2" style="gap:24px;align-items:start;">' +
          '<form id="checkout-form" class="card form-grid">' +
            '<h2 style="margin-bottom:4px;">Customer &amp; Fulfillment Details</h2>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
              '<button type="button" class="filter-pill ' + (fulfillment === 'delivery' ? 'active' : '') + '" data-chk-mode="delivery">Home Delivery</button>' +
              '<button type="button" class="filter-pill ' + (fulfillment === 'pickup' ? 'active' : '') + '" data-chk-mode="pickup">In-Store Pickup</button>' +
            '</div>' +
            '<div class="form-grid cols-2">' +
              '<div class="field"><label for="chk-name">Full Name *</label><input id="chk-name" name="name" class="input" required value="' + S.escapeHtml(acc.name) + '"></div>' +
              '<div class="field"><label for="chk-phone">Phone Number *</label><input id="chk-phone" name="phone" class="input" type="tel" required placeholder="+91 98XXXXXXXX" value="' + S.escapeHtml(acc.phone) + '"></div>' +
            '</div>' +
            '<div class="field"><label for="chk-email">Email (Optional, for receipt)</label><input id="chk-email" name="email" class="input" type="email" value="' + S.escapeHtml(acc.email) + '"></div>' +
            (fulfillment === 'delivery'
              ? '<div class="field"><label for="chk-address">Delivery Address (Shibpur / Howrah) *</label><textarea id="chk-address" name="address" class="textarea" required placeholder="House/Flat no., Street, Landmark near Belepole / Shibpur...">' + S.escapeHtml(acc.savedAddress) + '</textarea></div>'
              : '<div class="notice"><strong>In-Store Pickup Address:</strong> ' + S.escapeHtml(cfg.address) + '</div>') +
            '<div class="field"><label for="chk-notes">Special Instructions (Optional)</label><input id="chk-notes" name="notes" class="input" placeholder="Cutlery, landmark, spice preference"></div>' +
            '<div class="field">' +
              '<label>Payment Method</label>' +
              '<div style="display:grid;gap:8px;">' +
                '<label class="card" style="padding:12px;display:flex;align-items:center;gap:10px;cursor:pointer;">' +
                  '<input type="radio" name="paymentMethod" value="' + (fulfillment === 'pickup' ? 'Pay at Pickup' : 'Cash on Delivery') + '" checked>' +
                  '<span><strong>' + (fulfillment === 'pickup' ? 'Pay at Restaurant Counter (Cash / UPI on Pickup)' : 'Cash on Delivery (Pay on Arrival)') + '</strong></span>' +
                '</label>' +
                '<label class="card" style="padding:12px;display:flex;align-items:flex-start;gap:10px;cursor:pointer;' + (!hasRazorpayKey ? 'opacity:0.75;' : '') + '">' +
                  '<input type="radio" name="paymentMethod" value="Razorpay Online">' +
                  '<span><strong>Online Payment (UPI / Cards / Net Banking / Wallets)</strong><br><small class="text-muted">' +
                    (hasRazorpayKey
                      ? 'Powered by Razorpay Checkout. Gateway signature verification requires a connected backend endpoint.'
                      : 'Requires Razorpay Key ID &amp; backend verification configured in Admin Settings (currently in static request mode).') +
                  '</small></span>' +
                '</label>' +
              '</div>' +
            '</div>' +
            '<div id="checkout-error" class="text-sm" style="color:#FCA5A5;"></div>' +
            '<button type="submit" class="btn btn-primary btn-block">Submit Order Request · ' + S.formatINR(totals.total) + '</button>' +
          '</form>' +
          '<div class="card">' +
            '<h3 style="margin-bottom:12px;">Items (' + items.length + ')</h3>' +
            '<div style="display:grid;gap:10px;margin-bottom:14px;">' +
              items.map(function (it) {
                return '<div class="flex-between text-sm">' +
                  '<span>' + it.qty + ' &times; ' + S.escapeHtml(it.name) + (it.variant ? ' (' + S.escapeHtml(it.variant) + ')' : '') + '</span>' +
                  '<strong>' + S.formatINR(it.lineTotal) + '</strong>' +
                '</div>';
              }).join('') +
            '</div>' +
            '<div class="field mb-2">' +
              '<label for="chk-coupon">Promo Code</label>' +
              '<div style="display:flex;gap:8px;">' +
                '<input id="chk-coupon" class="input" value="' + S.escapeHtml(couponCode) + '" placeholder="VIVANO10">' +
                '<button type="button" id="chk-apply-coupon" class="btn btn-outline btn-sm">Apply</button>' +
              '</div>' +
            '</div>' +
            '<div style="display:grid;gap:8px;font-size:0.94rem;border-top:1px solid var(--border-dark);padding-top:12px;">' +
              '<div class="flex-between"><span>Subtotal</span><span>' + S.formatINR(totals.subtotal) + '</span></div>' +
              (totals.discount > 0 ? '<div class="flex-between text-gold"><span>Discount</span><span>-' + S.formatINR(totals.discount) + '</span></div>' : '') +
              '<div class="flex-between"><span>Taxes (' + totals.taxRate + '%)</span><span>' + S.formatINR(totals.tax) + '</span></div>' +
              '<div class="flex-between"><span>' + (fulfillment === 'delivery' ? 'Delivery Charge' : 'Pickup') + '</span><span>' + (totals.deliveryFee === 0 ? 'Free' : S.formatINR(totals.deliveryFee)) + '</span></div>' +
              '<div class="flex-between" style="font-size:1.15rem;font-weight:700;border-top:1px solid var(--border-dark);padding-top:10px;"><span>Total Payable</span><span class="text-gold">' + S.formatINR(totals.total) + '</span></div>' +
            '</div>' +
            '<div class="notice mt-3 text-sm">' +
              '<strong>Honest Static Mode Notice:</strong> Submitting creates a genuine local order request reference. For instant automated Swiggy/Zomato dispatch, use our partner links on the <a href="order.html" class="text-gold" style="text-decoration:underline;">Online Ordering</a> page.' +
            '</div>' +
          '</div>' +
        '</div>';

      root.querySelectorAll('[data-chk-mode]').forEach(function (b) {
        b.addEventListener('click', function () {
          fulfillment = this.dataset.chkMode;
          renderCheckout();
        });
      });

      document.getElementById('chk-apply-coupon').addEventListener('click', function () {
        couponCode = document.getElementById('chk-coupon').value.trim();
        renderCheckout();
      });

      var form = document.getElementById('checkout-form');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var errBox = document.getElementById('checkout-error');
        errBox.textContent = '';

        var name = form.name.value.trim();
        var phone = form.phone.value.trim();
        var email = form.email.value.trim();
        var address = form.address ? form.address.value.trim() : '';
        var notes = form.notes.value.trim();
        var paymentMethod = form.paymentMethod.value;

        if (!name || !S.isValidPhone(phone)) {
          errBox.textContent = 'Please provide your full name and a valid 10-digit Indian phone number.';
          return;
        }
        if (fulfillment === 'delivery' && address.length < 8) {
          errBox.textContent = 'Please enter a complete delivery address in Shibpur / Howrah.';
          return;
        }

        function finalizeOrder(paymentStatus, paymentRef) {
          var order = S.createOrderRequest({
            customer: { name: name, phone: phone, email: email, address: address },
            fulfillment: fulfillment,
            notes: notes,
            items: items,
            subtotal: totals.subtotal,
            discount: totals.discount,
            tax: totals.tax,
            deliveryFee: totals.deliveryFee,
            total: totals.total,
            couponCode: totals.appliedCoupon ? totals.appliedCoupon.code : '',
            paymentMethod: paymentMethod,
            paymentStatus: paymentStatus,
            paymentRef: paymentRef || ''
          });

          S.saveAccount({
            signedIn: true,
            name: name,
            phone: phone,
            email: email,
            savedAddress: address || acc.savedAddress || ''
          });
          S.clearCart();
          renderReceipt(order);
        }

        if (paymentMethod === 'Razorpay Online') {
          if (!hasRazorpayKey || typeof global.Razorpay !== 'function') {
            errBox.textContent = 'Online payment gateway is not connected (no Razorpay Key ID / SDK active). Please select Cash on Delivery / Pay at Pickup, or configure Razorpay in Admin Settings.';
            return;
          }
          var rzp = new global.Razorpay({
            key: cfg.paymentSettings.razorpayKeyId,
            amount: totals.total * 100,
            currency: 'INR',
            name: cfg.name,
            description: 'Order Request at Vivano Grill, Shibpur',
            prefill: { name: name, contact: phone, email: email },
            handler: function (response) {
              finalizeOrder('Gateway Authorised (Verify Signature on Backend)', response.razorpay_payment_id || '');
            },
            modal: {
              ondismiss: function () {
                errBox.textContent = 'Payment window closed before completion. No charge confirmed.';
              }
            }
          });
          rzp.on('payment.failed', function (resp) {
            errBox.textContent = 'Payment failed: ' + ((resp && resp.error && resp.error.description) || 'Transaction declined.');
          });
          rzp.open();
          return;
        }

        finalizeOrder(fulfillment === 'pickup' ? 'Pay at Pickup Counter' : 'Cash on Delivery (Pending)');
      });
    }

    function renderReceipt(order) {
      root.innerHTML =
        '<div class="card" style="max-width:720px;margin-inline:auto;">' +
          '<span class="eyebrow">Order Request Recorded</span>' +
          '<h2 class="mt-1">Reference: ' + S.escapeHtml(order.orderNumber) + '</h2>' +
          '<div class="notice mt-2">' +
            '<strong>Status:</strong> ' + S.escapeHtml(order.status) + '<br>' +
            '<strong>Payment:</strong> ' + S.escapeHtml(order.paymentMethod) + ' (' + S.escapeHtml(order.paymentStatus) + ')<br>' +
            'Please call <a href="tel:' + S.escapeHtml(cfg.phoneTel) + '" class="text-gold" style="text-decoration:underline;">' + S.escapeHtml(cfg.phone) + '</a> if you need immediate kitchen confirmation.' +
          '</div>' +
          '<div style="display:grid;gap:8px;margin-top:16px;padding-top:14px;border-top:1px solid var(--border-dark);">' +
            order.items.map(function (it) {
              return '<div class="flex-between text-sm"><span>' + it.qty + ' &times; ' + S.escapeHtml(it.name) + '</span><strong>' + S.formatINR(it.lineTotal) + '</strong></div>';
            }).join('') +
            '<div class="flex-between mt-1"><span>Total Payable</span><strong class="text-gold">' + S.formatINR(order.total) + '</strong></div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px;">' +
            '<a href="order-tracking.html?ref=' + encodeURIComponent(order.orderNumber) + '" class="btn btn-primary">Track Order</a>' +
            '<button type="button" onclick="window.print()" class="btn btn-outline">Print Receipt</button>' +
            '<a href="tel:' + S.escapeHtml(cfg.phoneTel) + '" class="btn btn-gold">Call Restaurant</a>' +
          '</div>' +
        '</div>';
    }

    renderCheckout();
  }

  /* ---------------- ORDER TRACKING PAGE ---------------- */
  function initOrderTracking() {
    var form = document.getElementById('track-order-form');
    var resultBox = document.getElementById('track-order-result');
    if (!form || !resultBox) return;

    function showOrder(order) {
      if (!order) {
        resultBox.innerHTML = '<div class="notice">No order found with that reference number or phone number on this browser.</div>';
        return;
      }
      resultBox.innerHTML =
        '<div class="card">' +
          '<div class="flex-between">' +
            '<div><span class="eyebrow">Order Reference</span><h2 class="mt-1">' + S.escapeHtml(order.orderNumber) + '</h2></div>' +
            '<span class="status-chip ' + (order.status === 'Confirmed' || order.status === 'Completed' ? 'confirmed' : (order.status === 'Cancelled' ? 'cancelled' : '')) + '">' + S.escapeHtml(order.status) + '</span>' +
          '</div>' +
          '<p class="text-sm text-muted">Customer: ' + S.escapeHtml(order.customer.name) + ' · ' + S.escapeHtml(order.customer.phone) + ' · ' + S.escapeHtml(order.fulfillment.toUpperCase()) + '</p>' +
          '<div style="display:grid;gap:10px;margin-block:18px;">' +
            (order.timeline || []).map(function (step) {
              return '<div style="display:flex;align-items:center;gap:12px;">' +
                '<span style="width:14px;height:14px;border-radius:50%;background:' + (step.done ? 'var(--gold)' : '#444') + ';flex-shrink:0;"></span>' +
                '<div class="flex-between" style="flex:1;"><strong>' + S.escapeHtml(step.label) + '</strong><span class="text-sm text-muted">' + S.escapeHtml(step.time) + '</span></div>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<div style="border-top:1px solid var(--border-dark);padding-top:12px;display:grid;gap:6px;">' +
            order.items.map(function (it) {
              return '<div class="flex-between text-sm"><span>' + it.qty + ' &times; ' + S.escapeHtml(it.name) + '</span><span>' + S.formatINR(it.lineTotal) + '</span></div>';
            }).join('') +
            '<div class="flex-between mt-1"><strong>Total</strong><strong class="text-gold">' + S.formatINR(order.total) + '</strong></div>' +
          '</div>' +
        '</div>';
    }

    var params = new URLSearchParams(global.location.search);
    var initialRef = params.get('ref');
    if (initialRef) {
      form.query.value = initialRef;
      var found = S.getOrders().find(function (o) { return o.orderNumber.toLowerCase() === initialRef.toLowerCase(); });
      showOrder(found);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = form.query.value.trim().toLowerCase();
      var orders = S.getOrders();
      var found = orders.find(function (o) {
        return o.orderNumber.toLowerCase() === q || (o.customer && String(o.customer.phone).replace(/\D/g, '').endsWith(q.replace(/\D/g, '')) && q.replace(/\D/g, '').length >= 6);
      });
      showOrder(found);
    });
  }

  /* ---------------- RESERVATIONS PAGE ---------------- */
  function initReservationsPage() {
    var form = document.getElementById('reservation-form');
    if (!form) return;

    var cfg = S.getConfig();
    var dateInput = document.getElementById('res-date');
    var slotsGrid = document.getElementById('res-slots-grid');
    var timeHidden = document.getElementById('res-time');
    var guestsSelect = document.getElementById('res-guests');
    var seatingSelect = document.getElementById('res-seating');
    var msgBox = document.getElementById('res-feedback');
    var historyList = document.getElementById('res-history-list');

    var todayIso = new Date().toISOString().split('T')[0];
    dateInput.min = todayIso;
    if (!dateInput.value) dateInput.value = todayIso;

    if (guestsSelect) {
      var opts = [];
      for (var g = 1; g <= (cfg.reservationSettings.maxGuestsPerBooking || 16); g++) {
        opts.push('<option value="' + g + '">' + g + (g === 1 ? ' Guest' : ' Guests') + '</option>');
      }
      guestsSelect.innerHTML = opts.join('');
      guestsSelect.value = '4';
    }

    if (seatingSelect) {
      seatingSelect.innerHTML = cfg.reservationSettings.seatingAreas.map(function (s) {
        return '<option value="' + S.escapeHtml(s) + '">' + S.escapeHtml(s) + '</option>';
      }).join('');
    }

    // Partner booking links
    var partners = document.getElementById('res-partner-links');
    if (partners) {
      partners.innerHTML =
        '<a href="' + S.escapeHtml(cfg.DISTRICT_BOOK_URL) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">District by Zomato</a>' +
        '<a href="' + S.escapeHtml(cfg.ZOMATO_RESTAURANT_URL) + '" target="_blank" rel="noopener noreferrer" class="btn btn-zomato btn-sm">Zomato Dining</a>' +
        '<a href="' + S.escapeHtml(cfg.EAZYDINER_BOOK_URL) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">EazyDiner</a>' +
        '<a href="tel:' + S.escapeHtml(cfg.phoneTel) + '" class="btn btn-gold btn-sm">Call ' + S.escapeHtml(cfg.phone) + '</a>';
    }

    function renderSlots() {
      var dateVal = dateInput.value;
      var guestsVal = Number(guestsSelect.value || 2);
      var slots = cfg.reservationSettings.slots || [];
      slotsGrid.innerHTML = slots.map(function (slot) {
        var past = S.isSlotInPast(dateVal, slot);
        var rem = S.getSlotRemainingSeats(dateVal, slot);
        var disabled = past || rem < guestsVal;
        var selected = timeHidden.value === slot && !disabled;
        return '<button type="button" class="filter-pill ' + (selected ? 'active' : '') + '" data-slot="' + S.escapeHtml(slot) + '" ' + (disabled ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : '') + '>' +
          S.escapeHtml(slot) + ' <small>(' + (past ? 'Passed' : rem + ' seats') + ')</small>' +
        '</button>';
      }).join('');

      slotsGrid.querySelectorAll('[data-slot]:not([disabled])').forEach(function (btn) {
        btn.addEventListener('click', function () {
          timeHidden.value = this.dataset.slot;
          renderSlots();
        });
      });
    }

    function renderHistory() {
      if (!historyList) return;
      var list = S.getReservations();
      if (!list.length) {
        historyList.innerHTML = '<div class="notice">No local reservation requests submitted on this browser yet.</div>';
        return;
      }
      historyList.innerHTML = list.map(function (r) {
        return '<div class="card" style="margin-bottom:10px;">' +
          '<div class="flex-between">' +
            '<strong>' + S.escapeHtml(r.bookingRef) + ' · ' + S.escapeHtml(r.name) + '</strong>' +
            '<span class="status-chip ' + (r.status === 'Confirmed' ? 'confirmed' : (r.status === 'Cancelled' || r.status === 'Rejected' ? 'cancelled' : '')) + '">' + S.escapeHtml(r.status) + '</span>' +
          '</div>' +
          '<div class="text-sm text-muted mt-1">' + S.escapeHtml(r.date) + ' at ' + S.escapeHtml(r.time) + ' · ' + S.escapeHtml(r.guests) + ' Guests · ' + S.escapeHtml(r.seating) + '</div>' +
          (r.status !== 'Cancelled' && r.status !== 'Rejected'
            ? '<button type="button" class="btn btn-outline btn-sm mt-2" data-cancel-res="' + S.escapeHtml(r.bookingRef) + '">Cancel Request</button>'
            : '') +
        '</div>';
      }).join('');

      historyList.querySelectorAll('[data-cancel-res]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var all = S.getReservations();
          var target = all.find(function (x) { return x.bookingRef === btn.dataset.cancelRes; });
          if (target) {
            target.status = 'Cancelled';
            S.saveReservations(all);
            renderSlots();
            renderHistory();
            UI.showToast('Reservation request cancelled and seats released.');
          }
        });
      });
    }

    dateInput.addEventListener('change', function () { timeHidden.value = ''; renderSlots(); });
    guestsSelect.addEventListener('change', renderSlots);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      msgBox.innerHTML = '';
      var timeVal = timeHidden.value;
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var email = form.email.value.trim();
      var requests = form.requests.value.trim();

      if (!timeVal) {
        msgBox.innerHTML = '<div class="notice" style="border-color:#FCA5A5;">Please select an available time slot above.</div>';
        return;
      }
      if (!name || !S.isValidPhone(phone)) {
        msgBox.innerHTML = '<div class="notice" style="border-color:#FCA5A5;">Please enter your name and a valid 10-digit phone number.</div>';
        return;
      }

      var result = S.createReservationRequest({
        date: dateInput.value,
        time: timeVal,
        guests: Number(guestsSelect.value),
        seating: seatingSelect.value,
        name: name,
        phone: phone,
        email: email,
        requests: requests
      });

      if (result.error) {
        msgBox.innerHTML = '<div class="notice" style="border-color:#FCA5A5;">' + S.escapeHtml(result.error) + '</div>';
        return;
      }

      form.reset();
      dateInput.value = todayIso;
      timeHidden.value = '';
      renderSlots();
      renderHistory();
      msgBox.innerHTML =
        '<div class="notice">' +
          '<strong>Reservation Request Saved (' + S.escapeHtml(result.reservation.bookingRef) + ')</strong><br>' +
          'Status: Pending Restaurant Confirmation. For instant confirmation, call <a href="tel:' + S.escapeHtml(cfg.phoneTel) + '" class="text-gold" style="text-decoration:underline;">' + S.escapeHtml(cfg.phone) + '</a> or book via Zomato / District.' +
        '</div>';
      UI.showToast('Reservation request ' + result.reservation.bookingRef + ' saved.');
    });

    renderSlots();
    renderHistory();
  }

  /* ---------------- ACCOUNT PAGE ---------------- */
  function initAccountPage() {
    var profileForm = document.getElementById('account-profile-form');
    var ordersHost = document.getElementById('account-orders-list');
    var resHost = document.getElementById('account-res-list');
    if (!profileForm) return;

    var acc = S.getAccount();
    profileForm.name.value = acc.name || '';
    profileForm.phone.value = acc.phone || '';
    profileForm.email.value = acc.email || '';
    profileForm.address.value = acc.savedAddress || '';

    profileForm.addEventListener('submit', function (e) {
      e.preventDefault();
      S.saveAccount({
        signedIn: true,
        name: profileForm.name.value.trim(),
        phone: profileForm.phone.value.trim(),
        email: profileForm.email.value.trim(),
        savedAddress: profileForm.address.value.trim()
      });
      UI.showToast('Profile saved locally.');
      renderHistory();
    });

    function renderHistory() {
      var orders = S.getOrders();
      var reservations = S.getReservations();

      if (ordersHost) {
        if (!orders.length) {
          ordersHost.innerHTML = '<div class="notice">No order requests found on this device yet. <a href="menu.html" class="text-gold">Browse Menu</a></div>';
        } else {
          ordersHost.innerHTML = orders.map(function (o) {
            return '<div class="card" style="margin-bottom:12px;">' +
              '<div class="flex-between">' +
                '<strong>' + S.escapeHtml(o.orderNumber) + '</strong>' +
                '<span class="status-chip">' + S.escapeHtml(o.status) + '</span>' +
              '</div>' +
              '<div class="text-sm text-muted mt-1">' + new Date(o.createdAt).toLocaleString('en-IN') + ' · ' + S.formatINR(o.total) + '</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">' +
                '<button type="button" class="btn btn-primary btn-sm" data-reorder="' + S.escapeHtml(o.orderNumber) + '">Reorder Items</button>' +
                '<a href="order-tracking.html?ref=' + encodeURIComponent(o.orderNumber) + '" class="btn btn-outline btn-sm">Track</a>' +
              '</div>' +
            '</div>';
          }).join('');
          ordersHost.querySelectorAll('[data-reorder]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var found = orders.find(function (x) { return x.orderNumber === btn.dataset.reorder; });
              if (!found) return;
              found.items.forEach(function (it) { S.addToCart(it.itemId, it.qty, it.variant, it.notes); });
              UI.showToast('Items added back to your cart!');
            });
          });
        }
      }

      if (resHost) {
        if (!reservations.length) {
          resHost.innerHTML = '<div class="notice">No table reservation requests found on this device yet.</div>';
        } else {
          resHost.innerHTML = reservations.map(function (r) {
            return '<div class="card" style="margin-bottom:10px;">' +
              '<div class="flex-between"><strong>' + S.escapeHtml(r.bookingRef) + '</strong><span class="status-chip">' + S.escapeHtml(r.status) + '</span></div>' +
              '<div class="text-sm text-muted mt-1">' + S.escapeHtml(r.date) + ' · ' + S.escapeHtml(r.time) + ' · ' + S.escapeHtml(r.guests) + ' Guests</div>' +
            '</div>';
          }).join('');
        }
      }
    }

    renderHistory();
  }

  /* ---------------- ADMIN DASHBOARD ---------------- */
  function initAdminPage() {
    var gate = document.getElementById('admin-auth-gate');
    var app = document.getElementById('admin-app');
    if (!gate || !app) return;

    function toggleView() {
      var authed = S.isAdminAuthed();
      gate.style.display = authed ? 'none' : 'block';
      app.style.display = authed ? 'block' : 'none';
      if (authed) renderAdminDashboard('overview');
    }

    var loginForm = document.getElementById('admin-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var pass = document.getElementById('admin-passcode').value;
        var err = document.getElementById('admin-login-error');
        S.verifyAdminPasscode(pass).then(function (ok) {
          if (ok) {
            err.textContent = '';
            toggleView();
          } else {
            err.textContent = 'Incorrect passcode.';
          }
        });
      });
    }

    function renderAdminDashboard(activeTab) {
      var tabBtns = app.querySelectorAll('[data-admin-tab]');
      var panel = document.getElementById('admin-panel-host');
      tabBtns.forEach(function (b) {
        b.classList.toggle('active', b.dataset.adminTab === activeTab);
        b.onclick = function () { renderAdminDashboard(b.dataset.adminTab); };
      });

      var cfg = S.getConfig();
      var menu = S.getMenu();
      var orders = S.getOrders();
      var reservations = S.getReservations();
      var gallery = S.getGallery();
      var reviews = S.getGuestReviews();
      var messages = S.getMessages();

      if (activeTab === 'overview') {
        panel.innerHTML =
          '<div class="grid grid-4">' +
            '<div class="card"><span class="text-sm text-muted">Menu Items</span><h2 class="text-gold">' + menu.length + '</h2><div class="text-sm">' + menu.filter(function (m) { return m.available !== false; }).length + ' available</div></div>' +
            '<div class="card"><span class="text-sm text-muted">Order Requests</span><h2 class="text-gold">' + orders.length + '</h2><div class="text-sm">' + orders.filter(function (o) { return o.status === 'Pending Restaurant Confirmation'; }).length + ' pending</div></div>' +
            '<div class="card"><span class="text-sm text-muted">Reservations</span><h2 class="text-gold">' + reservations.length + '</h2><div class="text-sm">' + reservations.filter(function (r) { return r.status === 'Pending Confirmation'; }).length + ' pending</div></div>' +
            '<div class="card"><span class="text-sm text-muted">Inquiries &amp; Reviews</span><h2 class="text-gold">' + (messages.length + reviews.length) + '</h2><div class="text-sm">' + messages.length + ' msgs · ' + reviews.length + ' reviews</div></div>' +
          '</div>' +
          '<div class="card mt-3">' +
            '<h3>Security &amp; Storage Notice</h3>' +
            '<p class="text-sm text-muted">This pure static site persists admin changes in browser <code>localStorage</code>. For multi-device persistence, server-verified Razorpay payments, and true server-side admin authentication, connect a Node/Express or serverless API backend.</p>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">' +
              '<button type="button" id="admin-export-json" class="btn btn-outline btn-sm">Export Store Backup (JSON)</button>' +
              '<button type="button" id="admin-logout-btn" class="btn btn-primary btn-sm">Lock Admin Session</button>' +
            '</div>' +
          '</div>';

        document.getElementById('admin-logout-btn').onclick = function () {
          S.logoutAdmin();
          toggleView();
        };
        document.getElementById('admin-export-json').onclick = function () {
          var blob = new Blob([JSON.stringify({ config: cfg, menu: menu, gallery: gallery, orders: orders, reservations: reservations }, null, 2)], { type: 'application/json' });
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'vivano-grill-backup.json';
          a.click();
        };
      } else if (activeTab === 'orders') {
        if (!orders.length) {
          panel.innerHTML = '<div class="notice">No order requests recorded yet.</div>';
          return;
        }
        panel.innerHTML =
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
          orders.map(function (o) {
            return '<tr>' +
              '<td><strong>' + S.escapeHtml(o.orderNumber) + '</strong><br><small>' + S.escapeHtml(o.fulfillment) + '</small></td>' +
              '<td>' + S.escapeHtml(o.customer.name) + '<br><small>' + S.escapeHtml(o.customer.phone) + '</small></td>' +
              '<td>' + o.items.map(function (i) { return i.qty + '× ' + S.escapeHtml(i.name); }).join('<br>') + '</td>' +
              '<td>' + S.formatINR(o.total) + '<br><small>' + S.escapeHtml(o.paymentMethod) + '</small></td>' +
              '<td><select class="select" data-order-status="' + S.escapeHtml(o.orderNumber) + '">' +
                ['Pending Restaurant Confirmation', 'Confirmed', 'Preparing', 'Ready / Out for Delivery', 'Completed', 'Cancelled'].map(function (st) {
                  return '<option value="' + st + '" ' + (o.status === st ? 'selected' : '') + '>' + st + '</option>';
                }).join('') +
              '</select></td>' +
            '</tr>';
          }).join('') +
          '</tbody></table></div>';

        panel.querySelectorAll('[data-order-status]').forEach(function (sel) {
          sel.onchange = function () {
            S.updateOrderStatus(this.dataset.orderStatus, this.value);
            UI.showToast('Order ' + this.dataset.orderStatus + ' updated.');
          };
        });
      } else if (activeTab === 'menu') {
        panel.innerHTML =
          '<div class="card mb-3">' +
            '<h3>Add New Menu Item</h3>' +
            '<form id="admin-add-item-form" class="form-grid cols-2 mt-2">' +
              '<div class="field"><label>Dish Name *</label><input name="name" class="input" required></div>' +
              '<div class="field"><label>Price (₹) *</label><input name="price" type="number" min="1" class="input" required></div>' +
              '<div class="field"><label>Category</label><select name="category" class="select">' + D.CATEGORIES.filter(function (c) { return c !== 'All'; }).map(function (c) { return '<option>' + S.escapeHtml(c) + '</option>'; }).join('') + '</select></div>' +
              '<div class="field"><label>Dietary Type</label><select name="diet" class="select"><option value="nonveg">Non-Veg</option><option value="veg">Veg</option><option value="egg">Egg</option></select></div>' +
              '<div class="field"><label>Image URL (optional)</label><input name="image" class="input" placeholder="assets/images/kebab-platter.jpg"></div>' +
              '<div class="field"><label>Or Upload Image File</label><input name="imageFile" type="file" accept="image/*" class="input"></div>' +
              '<div class="field" style="grid-column:1/-1;"><label>Description</label><input name="description" class="input" placeholder="Freshly prepared dish description"></div>' +
              '<button type="submit" class="btn btn-primary">Add Menu Item</button>' +
            '</form>' +
          '</div>' +
          '<div class="field mb-2"><input id="admin-menu-search" class="input" placeholder="Search ' + menu.length + ' menu items..."></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Dish</th><th>Category</th><th>Price (₹)</th><th>Status</th><th>Actions</th></tr></thead><tbody id="admin-menu-tbody"></tbody></table></div>';

        var addForm = document.getElementById('admin-add-item-form');
        var uploadedDataUrl = '';
        addForm.imageFile.onchange = function () {
          var file = this.files[0];
          if (!file) return;
          var reader = new FileReader();
          reader.onload = function (ev) { uploadedDataUrl = ev.target.result; };
          reader.readAsDataURL(file);
        };
        addForm.onsubmit = function (e) {
          e.preventDefault();
          var current = S.getMenu();
          var cat = addForm.category.value;
          current.unshift({
            id: 'vg-' + Date.now(),
            slug: 'item-' + Date.now(),
            name: addForm.name.value.trim(),
            price: Number(addForm.price.value),
            category: cat,
            tags: [cat],
            diet: addForm.diet.value,
            description: addForm.description.value.trim() || 'Prepared fresh at Vivano Grill.',
            image: uploadedDataUrl || addForm.image.value.trim() || D.IMAGES.hero,
            popular: false,
            available: true
          });
          S.saveMenu(current);
          UI.showToast('Menu item added.');
          renderAdminDashboard('menu');
        };

        function drawMenuRows(filterQ) {
          var tbody = document.getElementById('admin-menu-tbody');
          var rows = S.getMenu().filter(function (m) {
            return !filterQ || m.name.toLowerCase().indexOf(filterQ.toLowerCase()) !== -1;
          });
          tbody.innerHTML = rows.map(function (m) {
            return '<tr>' +
              '<td><strong>' + S.escapeHtml(m.name) + '</strong></td>' +
              '<td>' + S.escapeHtml(m.category) + '</td>' +
              '<td><input type="number" class="input" style="min-height:38px;width:96px;" value="' + m.price + '" data-edit-price="' + S.escapeHtml(m.id) + '"></td>' +
              '<td><button type="button" class="btn btn-outline btn-sm" data-toggle-avail="' + S.escapeHtml(m.id) + '">' + (m.available !== false ? 'Available' : 'Sold Out') + '</button></td>' +
              '<td><button type="button" class="btn btn-outline btn-sm" data-del-item="' + S.escapeHtml(m.id) + '">Delete</button></td>' +
            '</tr>';
          }).join('');

          tbody.querySelectorAll('[data-edit-price]').forEach(function (inp) {
            inp.onchange = function () {
              var list = S.getMenu();
              var item = list.find(function (x) { return x.id === inp.dataset.editPrice; });
              if (item) { item.price = Math.max(1, Number(inp.value) || item.price); S.saveMenu(list); UI.showToast('Price updated'); }
            };
          });
          tbody.querySelectorAll('[data-toggle-avail]').forEach(function (btn) {
            btn.onclick = function () {
              var list = S.getMenu();
              var item = list.find(function (x) { return x.id === btn.dataset.toggleAvail; });
              if (item) { item.available = item.available === false; S.saveMenu(list); drawMenuRows(document.getElementById('admin-menu-search').value); }
            };
          });
          tbody.querySelectorAll('[data-del-item]').forEach(function (btn) {
            btn.onclick = function () {
              var list = S.getMenu().filter(function (x) { return x.id !== btn.dataset.delItem; });
              S.saveMenu(list);
              drawMenuRows(document.getElementById('admin-menu-search').value);
              UI.showToast('Item deleted');
            };
          });
        }
        drawMenuRows('');
        document.getElementById('admin-menu-search').oninput = function () { drawMenuRows(this.value); };
      } else if (activeTab === 'reservations') {
        panel.innerHTML =
          '<div class="card mb-3">' +
            '<h3>Hours &amp; Capacity</h3>' +
            '<form id="admin-res-cfg" class="form-grid cols-2 mt-2">' +
              '<div class="field"><label>Opening Hours Display</label><input name="hours" class="input" value="' + S.escapeHtml(cfg.openingHoursDisplay) + '"></div>' +
              '<div class="field"><label>Total Seats Per Time Slot</label><input name="seats" type="number" min="4" class="input" value="' + S.escapeHtml(cfg.reservationSettings.totalSeatsPerSlot) + '"></div>' +
              '<div class="field" style="grid-column:1/-1;"><label>Available Time Slots (comma-separated)</label><input name="slots" class="input" value="' + S.escapeHtml(cfg.reservationSettings.slots.join(', ')) + '"></div>' +
              '<button type="submit" class="btn btn-primary">Save Reservation Settings</button>' +
            '</form>' +
          '</div>' +
          (reservations.length
            ? '<div class="table-wrap"><table class="data-table"><thead><tr><th>Ref</th><th>Guest</th><th>Date &amp; Time</th><th>Guests</th><th>Status</th></tr></thead><tbody>' +
              reservations.map(function (r) {
                return '<tr>' +
                  '<td><strong>' + S.escapeHtml(r.bookingRef) + '</strong></td>' +
                  '<td>' + S.escapeHtml(r.name) + '<br><small>' + S.escapeHtml(r.phone) + '</small></td>' +
                  '<td>' + S.escapeHtml(r.date) + ' · ' + S.escapeHtml(r.time) + '</td>' +
                  '<td>' + S.escapeHtml(r.guests) + ' (' + S.escapeHtml(r.seating) + ')</td>' +
                  '<td><select class="select" data-res-status="' + S.escapeHtml(r.bookingRef) + '">' +
                    ['Pending Confirmation', 'Confirmed', 'Rejected', 'Cancelled'].map(function (st) {
                      return '<option value="' + st + '" ' + (r.status === st ? 'selected' : '') + '>' + st + '</option>';
                    }).join('') +
                  '</select></td>' +
                '</tr>';
              }).join('') +
              '</tbody></table></div>'
            : '<div class="notice">No reservations submitted yet.</div>');

        document.getElementById('admin-res-cfg').onsubmit = function (e) {
          e.preventDefault();
          cfg.openingHoursDisplay = this.hours.value.trim();
          cfg.reservationSettings.totalSeatsPerSlot = Number(this.seats.value) || 40;
          cfg.reservationSettings.slots = this.slots.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          S.saveConfig(cfg);
          UI.showToast('Reservation settings saved.');
        };
        panel.querySelectorAll('[data-res-status]').forEach(function (sel) {
          sel.onchange = function () {
            var all = S.getReservations();
            var r = all.find(function (x) { return x.bookingRef === sel.dataset.resStatus; });
            if (r) { r.status = sel.value; S.saveReservations(all); UI.showToast('Reservation status updated.'); }
          };
        });
      } else if (activeTab === 'coupons') {
        var coupons = Array.isArray(cfg.coupons) ? cfg.coupons : [];
        panel.innerHTML =
          '<div class="card mb-3">' +
            '<h3>Add Discount Coupon</h3>' +
            '<form id="admin-add-coupon" class="form-grid cols-2 mt-2">' +
              '<div class="field"><label>Code *</label><input name="code" class="input" required placeholder="SHIBPUR15"></div>' +
              '<div class="field"><label>Discount Type</label><select name="type" class="select"><option value="percent">Percent (%)</option><option value="flat">Flat (₹)</option></select></div>' +
              '<div class="field"><label>Value *</label><input name="value" type="number" min="1" class="input" required></div>' +
              '<div class="field"><label>Minimum Order (₹)</label><input name="minOrder" type="number" min="0" class="input" value="300"></div>' +
              '<button type="submit" class="btn btn-primary" style="grid-column:1/-1;">Save Coupon</button>' +
            '</form>' +
          '</div>' +
          '<div class="grid grid-2">' +
            coupons.map(function (c, idx) {
              return '<div class="card">' +
                '<div class="flex-between"><strong>' + S.escapeHtml(c.code) + '</strong><span class="status-chip">' + (c.active ? 'Active' : 'Paused') + '</span></div>' +
                '<div class="text-sm text-muted mt-1">' + (c.type === 'percent' ? c.value + '% off' : S.formatINR(c.value) + ' off') + ' · Min order ' + S.formatINR(c.minOrder) + '</div>' +
                '<div style="display:flex;gap:8px;margin-top:10px;">' +
                  '<button type="button" class="btn btn-outline btn-sm" data-toggle-coupon="' + idx + '">' + (c.active ? 'Pause' : 'Activate') + '</button>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-del-coupon="' + idx + '">Delete</button>' +
                '</div>' +
              '</div>';
            }).join('') +
          '</div>';

        document.getElementById('admin-add-coupon').onsubmit = function (e) {
          e.preventDefault();
          cfg.coupons = cfg.coupons || [];
          cfg.coupons.push({
            code: this.code.value.trim().toUpperCase(),
            type: this.type.value,
            value: Number(this.value.value),
            minOrder: Number(this.minOrder.value) || 0,
            active: true
          });
          S.saveConfig(cfg);
          UI.showToast('Coupon added.');
          renderAdminDashboard('coupons');
        };
        panel.querySelectorAll('[data-toggle-coupon]').forEach(function (b) {
          b.onclick = function () {
            var i = Number(b.dataset.toggleCoupon);
            cfg.coupons[i].active = !cfg.coupons[i].active;
            S.saveConfig(cfg);
            renderAdminDashboard('coupons');
          };
        });
        panel.querySelectorAll('[data-del-coupon]').forEach(function (b) {
          b.onclick = function () {
            var i = Number(b.dataset.delCoupon);
            cfg.coupons.splice(i, 1);
            S.saveConfig(cfg);
            renderAdminDashboard('coupons');
          };
        });
      } else if (activeTab === 'content') {
        panel.innerHTML =
          '<div class="card mb-3">' +
            '<h3>Add Gallery Image</h3>' +
            '<form id="admin-add-gal" class="form-grid cols-2 mt-2">' +
              '<div class="field"><label>Title *</label><input name="title" class="input" required></div>' +
              '<div class="field"><label>Category</label><input name="category" class="input" value="Dining Ambience"></div>' +
              '<div class="field"><label>Image URL</label><input name="image" class="input" placeholder="assets/images/hero-feast.jpg"></div>' +
              '<div class="field"><label>Or Upload Photo</label><input name="galFile" type="file" accept="image/*" class="input"></div>' +
              '<div class="field" style="grid-column:1/-1;"><label>Caption</label><input name="caption" class="input"></div>' +
              '<button type="submit" class="btn btn-primary" style="grid-column:1/-1;">Add to Gallery</button>' +
            '</form>' +
          '</div>' +
          '<div class="grid grid-3 mb-3">' +
            gallery.map(function (g) {
              return '<div class="card" style="padding:12px;">' +
                '<img src="' + S.escapeHtml(g.image) + '" alt="' + S.escapeHtml(g.title) + '" style="width:100%;height:130px;object-fit:cover;border-radius:8px;">' +
                '<strong class="mt-1" style="display:block;">' + S.escapeHtml(g.title) + '</strong>' +
                '<button type="button" class="btn btn-outline btn-sm mt-2" data-del-gal="' + S.escapeHtml(g.id) + '">Remove</button>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<div class="grid grid-2">' +
            '<div class="card"><h3>Customer Feedback (' + reviews.length + ')</h3>' +
              (reviews.length ? reviews.map(function (r) { return '<div class="notice mt-1"><strong>' + S.escapeHtml(r.name) + ' (' + S.escapeHtml(r.rating) + '/5)</strong><br>' + S.escapeHtml(r.comment) + '</div>'; }).join('') : '<p class="text-sm text-muted">No local reviews yet.</p>') +
            '</div>' +
            '<div class="card"><h3>Contact Messages (' + messages.length + ')</h3>' +
              (messages.length ? messages.map(function (m) { return '<div class="notice mt-1"><strong>' + S.escapeHtml(m.name) + ' · ' + S.escapeHtml(m.phone) + '</strong><br>' + S.escapeHtml(m.message) + '</div>'; }).join('') : '<p class="text-sm text-muted">No contact inquiries yet.</p>') +
            '</div>' +
          '</div>';

        var galFileData = '';
        var galForm = document.getElementById('admin-add-gal');
        galForm.galFile.onchange = function () {
          var f = this.files[0];
          if (!f) return;
          var r = new FileReader();
          r.onload = function (ev) { galFileData = ev.target.result; };
          r.readAsDataURL(f);
        };
        galForm.onsubmit = function (e) {
          e.preventDefault();
          var list = S.getGallery();
          list.unshift({
            id: 'gal-' + Date.now(),
            title: galForm.title.value.trim(),
            category: galForm.category.value.trim() || 'Food Photography',
            image: galFileData || galForm.image.value.trim() || D.IMAGES.hero,
            caption: galForm.caption.value.trim()
          });
          S.saveGallery(list);
          UI.showToast('Gallery updated.');
          renderAdminDashboard('content');
        };
        panel.querySelectorAll('[data-del-gal]').forEach(function (b) {
          b.onclick = function () {
            S.saveGallery(S.getGallery().filter(function (x) { return x.id !== b.dataset.delGal; }));
            renderAdminDashboard('content');
          };
        });
      } else if (activeTab === 'settings') {
        panel.innerHTML =
          '<form id="admin-settings-form" class="card form-grid cols-2">' +
            '<h3 style="grid-column:1/-1;">Delivery, Platforms, Razorpay &amp; Info</h3>' +
            '<div class="field"><label>SWIGGY_RESTAURANT_URL</label><input name="swiggy" class="input" value="' + S.escapeHtml(cfg.SWIGGY_RESTAURANT_URL) + '"></div>' +
            '<div class="field"><label>ZOMATO_RESTAURANT_URL</label><input name="zomato" class="input" value="' + S.escapeHtml(cfg.ZOMATO_RESTAURANT_URL) + '"></div>' +
            '<div class="field"><label>Tax Rate (%)</label><input name="tax" type="number" class="input" value="' + cfg.deliverySettings.taxRatePercent + '"></div>' +
            '<div class="field"><label>Delivery Charge (₹)</label><input name="fee" type="number" class="input" value="' + cfg.deliverySettings.deliveryFee + '"></div>' +
            '<div class="field"><label>Free Delivery Threshold (₹)</label><input name="freeAt" type="number" class="input" value="' + cfg.deliverySettings.freeDeliveryThreshold + '"></div>' +
            '<div class="field"><label>Razorpay Key ID (Optional, public key only)</label><input name="rzp" class="input" placeholder="rzp_live_..." value="' + S.escapeHtml(cfg.paymentSettings.razorpayKeyId) + '"></div>' +
            '<div class="field"><label>Contact Email (Optional)</label><input name="email" class="input" value="' + S.escapeHtml(cfg.contactEmail) + '"></div>' +
            '<div class="field"><label>Phone Number</label><input name="phone" class="input" value="' + S.escapeHtml(cfg.phone) + '"></div>' +
            '<div class="field" style="grid-column:1/-1;"><label>Hero Lead Paragraph</label><textarea name="heroLead" class="textarea">' + S.escapeHtml(cfg.content.heroLead) + '</textarea></div>' +
            '<button type="submit" class="btn btn-primary" style="grid-column:1/-1;">Save Website Configuration</button>' +
          '</form>' +
          '<form id="admin-pass-form" class="card form-grid mt-3">' +
            '<h3>Change Admin Passcode</h3>' +
            '<div class="field"><label>New Passcode (min 6 characters)</label><input name="pass" type="password" minlength="6" class="input" required></div>' +
            '<button type="submit" class="btn btn-outline">Update Passcode</button>' +
          '</form>';

        document.getElementById('admin-settings-form').onsubmit = function (e) {
          e.preventDefault();
          cfg.SWIGGY_RESTAURANT_URL = this.swiggy.value.trim();
          cfg.ZOMATO_RESTAURANT_URL = this.zomato.value.trim();
          cfg.deliverySettings.taxRatePercent = Number(this.tax.value) || 0;
          cfg.deliverySettings.deliveryFee = Number(this.fee.value) || 0;
          cfg.deliverySettings.freeDeliveryThreshold = Number(this.freeAt.value) || 0;
          cfg.paymentSettings.razorpayKeyId = this.rzp.value.trim();
          cfg.contactEmail = this.email.value.trim();
          cfg.phone = this.phone.value.trim();
          cfg.content.heroLead = this.heroLead.value.trim();
          S.saveConfig(cfg);
          UI.showToast('Configuration updated.');
        };

        document.getElementById('admin-pass-form').onsubmit = function (e) {
          e.preventDefault();
          var val = this.pass.value;
          S.setAdminPasscode(val).then(function () {
            UI.showToast('Admin passcode updated.');
          });
          this.reset();
        };
      }
    }

    toggleView();
  }

  global.VivanoCommercePages = {
    initCartPage: initCartPage,
    initCheckoutPage: initCheckoutPage,
    initOrderTracking: initOrderTracking,
    initReservationsPage: initReservationsPage,
    initAccountPage: initAccountPage,
    initAdminPage: initAdminPage
  };
})(window);
