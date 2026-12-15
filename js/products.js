/* =========================================================
   ALBERTO CLOCKS - Products, Cart, Checkout, Order Success
   (jQuery + Bootstrap 5)
========================================================= */
$(document).ready(function () {

  var catNames = {
    luxury: 'Luxury',
    vintage: 'Vintage',
    classic: 'Classic',
    smart: 'Smart Watches'
  };

  var SHIPPING_FEE = 300;        /* delivery charge in Rs. */
  var FREE_SHIPPING_AT = 15000;  /* free delivery above this subtotal */

  /* img: images/products/<line-up>-<number>.jpg */
  var products = [
    /* Luxury */
    { id: 1,  name: 'Royal Black Watch',  cat: 'luxury',  img: 'luxury-1',  price: 10000, rating: 5, desc: 'Sleek black design with elegant golden details for a timeless luxury look.' },
    { id: 2,  name: 'Royal Silver',       cat: 'luxury',  img: 'luxury-2',  price: 12000, rating: 5, desc: 'Elegant steel strap watch with a timeless classic look.' },
    { id: 3,  name: 'Pablo Raez Classic', cat: 'luxury',  img: 'luxury-3',  price: 9500,  rating: 5, desc: 'Minimalist black dial with a polished stainless steel strap for everyday wear.' },
    { id: 4,  name: 'Curren Apex',        cat: 'luxury',  img: 'luxury-4',  price: 10500, rating: 5, desc: 'A confident design with a polished stainless steel strap, made for a strong everyday statement.' },
    { id: 5,  name: 'Aurelia Gold',       cat: 'luxury',  img: 'luxury-5',  price: 16500, rating: 5, desc: 'Luxurious gold-plated finish with a rich dial for a royal aesthetic.' },
    { id: 6,  name: 'Poedagar Royale',    cat: 'luxury',  img: 'luxury-6',  price: 13000, rating: 5, desc: 'Two-tone silver and gold stainless steel watch with a textured black dial and day-date display.' },
    /* Vintage */
    { id: 7,  name: 'Retro Belle',          cat: 'vintage', img: 'vintage-1', price: 5000, rating: 5, desc: 'Charming retro dial paired with a slim brown leather strap for a classic vintage look.' },
    { id: 8,  name: 'Titan Epoch',          cat: 'vintage', img: 'vintage-2', price: 6500, rating: 5, desc: 'Sleek black dial paired with a soft cream leather strap for a vintage look.' },
    { id: 9,  name: 'Classic Recto',        cat: 'vintage', img: 'vintage-3', price: 7000, rating: 5, desc: 'Chic rectangular gold dial paired with a slim black leather strap for a timeless retro look.' },
    { id: 10, name: 'IEKE Vintage Hex',     cat: 'vintage', img: 'vintage-4', price: 7200, rating: 5, desc: 'Unique geometric dial with Roman numerals and a classic dark leather strap.' },
    { id: 11, name: 'Antique Gold Classic', cat: 'vintage', img: 'vintage-5', price: 8200, rating: 5, desc: 'Classic golden dial paired with a matching flexible metal strap for a timeless retro look.' },
    { id: 12, name: 'Emerald Chain',        cat: 'vintage', img: 'vintage-6', price: 8500, rating: 5, desc: 'Minimalist emerald green dial paired with a delicate gold chain strap for a timeless vintage look.' },
    /* Classic */
    { id: 13, name: 'Virakti Rose-Gold', cat: 'classic', img: 'classic-1', price: 2499, rating: 5, desc: 'Classy rose-gold metal strap and a classic Roman dial, perfect for daily wear and special events.' },
    { id: 14, name: 'Aurelia Pearl',     cat: 'classic', img: 'classic-2', price: 2000, rating: 5, desc: 'Analog watch with a clean white textured dial, ideal for a classy everyday look.' },
    { id: 15, name: 'Rose Silver',       cat: 'classic', img: 'classic-3', price: 3000, rating: 5, desc: 'Beautiful, elegant watch with a rose-silver chain strap and a stylish, aesthetic look.' },
    { id: 16, name: 'Blush Pink',        cat: 'classic', img: 'classic-4', price: 3500, rating: 5, desc: 'A modern watch with a polished silver tone and an elegant, aesthetic look.' },
    { id: 17, name: 'Luvia',             cat: 'classic', img: 'classic-5', price: 3999, rating: 5, desc: 'A sophisticated rectangular analog watch with a deep emerald-green dial, perfect for a bold look.' },
    { id: 18, name: 'Crystal Gold',      cat: 'classic', img: 'classic-6', price: 4000, rating: 5, desc: 'A glamorous watch with a dark brown dial and a polished rose-gold finish.' },
    /* Smart Watches */
    { id: 19, name: 'Gamesir Rose',       cat: 'smart', img: 'smart-1', price: 5500,  rating: 5, desc: 'A sleek, modern smartwatch with a large square digital display and a luxurious rose-gold look.' },
    { id: 20, name: 'Milanese Rose-Gold', cat: 'smart', img: 'smart-2', price: 4299,  rating: 5, desc: 'A sleek rectangular smartwatch with a curved full-touch display and a flexible rose-gold magnetic strap, stylish for everyday wear.' },
    { id: 21, name: 'Stealth Black',      cat: 'smart', img: 'smart-3', price: 10000, rating: 5, desc: 'A luxury smartwatch with a dark metallic case and a rotating crown, with a modern classic look for everyday wear.' },
    { id: 22, name: 'Round Rose-Black',   cat: 'smart', img: 'smart-4', price: 3199,  rating: 5, desc: 'A sleek circular smartwatch with a smooth black full-touch display and an aesthetic look for everyday wear.' },
    { id: 23, name: 'Diamond Rose-Gold',  cat: 'smart', img: 'smart-5', price: 3650,  rating: 5, desc: 'A glamorous square smartwatch with a dazzling, luxurious rose-gold-plated look.' },
    { id: 24, name: 'Matte Black',        cat: 'smart', img: 'smart-6', price: 4999,  rating: 5, desc: 'A rugged black round watch with a bold LED time and date display, multiple side buttons and a rose-black luxury look.' }
  ];

  /* ---------- helpers ---------- */
  function money(n) { return 'Rs. ' + n.toLocaleString('en-US'); }
  function stars(n) { var s = ''; for (var i = 0; i < n; i++) { s += '\u2605'; } return s; }
  function src(p) { return 'images/products/' + p.img + '.jpg'; }
  function find(id) {
    for (var i = 0; i < products.length; i++) { if (products[i].id === id) { return products[i]; } }
    return null;
  }
  function esc(t) { return $('<div>').text(t).html(); }

  /* ---------- cart state (saved in the browser) ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('albertoCart')) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (i) { return find(i.id) && i.qty > 0; });

  var wishlist = [];
  try { wishlist = JSON.parse(localStorage.getItem('albertoWish')) || []; } catch (e) { wishlist = []; }

  function saveCart() {
    try { localStorage.setItem('albertoCart', JSON.stringify(cart)); } catch (e) {}
  }

  function totals() {
    var items = 0, sub = 0;
    $.each(cart, function (i, it) {
      var p = find(it.id);
      if (p) { items += it.qty; sub += p.price * it.qty; }
    });
    var ship = (sub === 0 || sub >= FREE_SHIPPING_AT) ? 0 : SHIPPING_FEE;
    return { items: items, sub: sub, ship: ship, total: sub + ship };
  }

  function updateBadges(bump) {
    var t = totals();
    $('#prodCartCount, #navCartCount, #drawerCount').text(t.items);
    $('#navCartCount').toggleClass('has-items', t.items > 0);
    if (bump) {
      $('#navCartBtn').removeClass('cart-bump');
      void document.getElementById('navCartBtn').offsetWidth;
      $('#navCartBtn').addClass('cart-bump');
    }
  }

  /* ---------- 1. product cards (4 per row on desktop) ---------- */
  var $grid = $('#prodGrid');

  $.each(products, function (i, p) {
    var liked = wishlist.indexOf(p.id) > -1;
    $grid.append(
      '<div class="col-6 col-md-4 col-lg-3 prod-item reveal" data-cat="' + p.cat + '">' +
        '<article class="prod-card">' +
          '<div class="prod-media">' +
            '<img src="' + src(p) + '" alt="' + p.name + '" class="prod-img prod-view" data-id="' + p.id + '" loading="lazy">' +
            '<span class="prod-badge">' + catNames[p.cat] + '</span>' +
            '<button type="button" class="prod-wish' + (liked ? ' active' : '') + '" data-id="' + p.id + '" aria-label="Add to wishlist">&#9829;</button>' +
            '<button type="button" class="prod-quick prod-view" data-id="' + p.id + '">Quick View</button>' +
          '</div>' +
          '<div class="prod-body">' +
            '<h5 class="prod-title">' + p.name + '</h5>' +
            '<p class="prod-stars" aria-label="' + p.rating + ' out of 5 stars">' + stars(p.rating) + '</p>' +
            '<p class="prod-text">' + p.desc + '</p>' +
            '<div class="prod-foot">' +
              '<p class="prod-price">' + money(p.price) + '</p>' +
              '<button type="button" class="btn btn-silver btn-sm prod-add" data-id="' + p.id + '">' +
                '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>' +
                ' Add' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>' +
      '</div>'
    );
  });
  if (window.albertoReveal) { window.albertoReveal($grid.find('.reveal')); }

  /* ---------- 2. price list (with thumbnails) ---------- */
  $.each(products, function (i, p) {
    $('#prodPriceBody').append(
      '<tr><td>' + (i + 1) + '</td>' +
      '<td><span class="pl-watch"><img src="' + src(p) + '" alt="" loading="lazy">' + p.name + '</span></td>' +
      '<td>' + catNames[p.cat] + '</td>' +
      '<td class="text-end">' + money(p.price) + '</td></tr>'
    );
  });

  /* ---------- 3. filter ---------- */
  $('.prod-filters .btn').on('click', function () {
    $('.prod-filters .btn').removeClass('active');
    $(this).addClass('active');
    var f = $(this).data('filter');
    var $items = (f === 'all') ? $('.prod-item') : $('.prod-item[data-cat="' + f + '"]');
    $('.prod-item').hide();
    $items.each(function (i) {
      $(this).addClass('in').css('--d', (i % 4) * 70 + 'ms').delay(0).fadeIn(380);
    });
  });

  /* ---------- 4. details popup ---------- */
  var modal = new bootstrap.Modal(document.getElementById('prodModal'));
  $(document).on('click', '#prodGrid .prod-view', function () {
    var p = find(parseInt($(this).data('id'), 10));
    if (!p) { return; }
    $('#prodModalTitle').text(p.name);
    $('#prodModalImg').attr({ src: src(p), alt: p.name });
    $('#prodModalCat').text(catNames[p.cat]);
    $('#prodModalStars').text(stars(p.rating));
    $('#prodModalDesc').text(p.desc);
    $('#prodModalPrice').text(money(p.price));
    $('#prodModalAdd').attr('data-id', p.id);
    modal.show();
  });

  /* wishlist heart */
  $(document).on('click', '.prod-wish', function () {
    var id = parseInt($(this).data('id'), 10);
    var idx = wishlist.indexOf(id);
    if (idx > -1) { wishlist.splice(idx, 1); } else { wishlist.push(id); }
    $(this).toggleClass('active', idx === -1);
    try { localStorage.setItem('albertoWish', JSON.stringify(wishlist)); } catch (e) {}
  });

  /* ---------- 5. add to cart (toast with picture + price + fly animation) ---------- */
  var toastEl = document.getElementById('cartToast');
  var toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3500 });

  function showToast(p) {
    $('#toastImg').attr({ src: src(p), alt: p.name });
    $('#toastName').text(p.name);
    $('#toastPrice').text(money(p.price));
    toast.show();
  }

  function flyToCart($fromImg) {
    var target = document.getElementById('navCartBtn');
    if (!$fromImg || !$fromImg.length || !target ||
        (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) { return; }
    var from = $fromImg[0].getBoundingClientRect();
    var to = target.getBoundingClientRect();
    var $fly = $('<img class="fly-img">').attr('src', $fromImg.attr('src')).css({
      left: from.left, top: from.top, width: from.width, height: from.height
    }).appendTo('body');
    requestAnimationFrame(function () {
      $fly.css({
        left: to.left + to.width / 2 - 22,
        top: to.top + to.height / 2 - 22,
        width: 44, height: 44, opacity: .25, transform: 'rotate(360deg)'
      });
    });
    setTimeout(function () { $fly.remove(); }, 850);
  }

  function addToCart(id, qty) {
    var p = find(id);
    if (!p) { return; }
    var existing = cart.filter(function (i) { return i.id === id; })[0];
    if (existing) { existing.qty += (qty || 1); } else { cart.push({ id: id, qty: qty || 1 }); }
    saveCart();
    updateBadges(true);
    showToast(p);
  }

  $(document).on('click', '.prod-add', function () {
    var $b = $(this);
    var id = parseInt($b.attr('data-id'), 10);
    var $img = $b.closest('.prod-card').find('.prod-img');
    if (!$img.length) { $img = $('#prodModalImg'); }
    flyToCart($img);
    addToCart(id, 1);

    if ($b.data('busy')) { return; }
    $b.data('busy', true);
    var old = $b.html();
    $b.addClass('added').html('Added &#10003;');
    setTimeout(function () { $b.removeClass('added').html(old).data('busy', false); }, 1100);
  });

  $('#toastViewCart').on('click', function () {
    toast.hide();
    bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('cartDrawer')).show();
  });

  /* ---------- 6. cart drawer ---------- */
  function renderCart() {
    var $list = $('#cartItems');
    var t = totals();

    if (cart.length === 0) {
      $list.html(
        '<div class="cart-empty">' +
          '<div class="cart-empty-ico">&#8987;</div>' +
          '<h6>Your cart is empty</h6>' +
          '<p>Browse our collection and add a watch you love.</p>' +
          '<a href="#products" class="btn btn-silver btn-sm" data-bs-dismiss="offcanvas">Shop Watches</a>' +
        '</div>'
      );
      $('#cartFooter, #shipBar').hide();
      return;
    }

    $('#cartFooter, #shipBar').show();
    var html = '';
    $.each(cart, function (i, it) {
      var p = find(it.id);
      if (!p) { return; }
      html +=
        '<div class="cart-item" data-id="' + p.id + '">' +
          '<img src="' + src(p) + '" alt="' + p.name + '" class="cart-product-img">' +
          '<div class="cart-item-info">' +
            '<h6>' + p.name + '</h6>' +
            '<small>' + catNames[p.cat] + '</small>' +
            '<div class="cart-item-price">' + money(p.price) + '</div>' +
            '<div class="qty-box">' +
              '<button type="button" class="qty-minus" data-id="' + p.id + '" aria-label="Decrease quantity">&minus;</button>' +
              '<span>' + it.qty + '</span>' +
              '<button type="button" class="qty-plus" data-id="' + p.id + '" aria-label="Increase quantity">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="cart-item-side">' +
            '<button type="button" class="remove-cart" data-id="' + p.id + '" aria-label="Remove ' + p.name + '">&times;</button>' +
            '<b>' + money(p.price * it.qty) + '</b>' +
          '</div>' +
        '</div>';
    });
    $list.html(html);

    $('#cartSubtotal').text(money(t.sub));
    $('#cartShipping').text(t.ship === 0 ? 'FREE' : money(t.ship));
    $('#cartTotal').text(money(t.total));

    var left = FREE_SHIPPING_AT - t.sub;
    $('#shipMsg').html(left > 0
      ? 'Add <b>' + money(left) + '</b> more for <b>free delivery</b>'
      : '&#127881; You have unlocked <b>free delivery</b>!');
    $('#shipFill').css('width', Math.min(100, (t.sub / FREE_SHIPPING_AT) * 100) + '%');
  }

  function changeQty(id, delta) {
    var it = cart.filter(function (i) { return i.id === id; })[0];
    if (!it) { return; }
    it.qty += delta;
    if (it.qty <= 0) { cart = cart.filter(function (i) { return i.id !== id; }); }
    saveCart(); updateBadges(); renderCart();
  }

  $(document).on('click', '.qty-plus', function () { changeQty(parseInt($(this).data('id'), 10), 1); });
  $(document).on('click', '.qty-minus', function () { changeQty(parseInt($(this).data('id'), 10), -1); });
  $(document).on('click', '.remove-cart', function () {
    var id = parseInt($(this).data('id'), 10);
    var $row = $(this).closest('.cart-item');
    $row.addClass('removing');
    setTimeout(function () {
      cart = cart.filter(function (i) { return i.id !== id; });
      saveCart(); updateBadges(); renderCart();
    }, 260);
  });
  $('#clearCartBtn').on('click', function () {
    cart = []; saveCart(); updateBadges(); renderCart();
  });

  document.getElementById('cartDrawer').addEventListener('show.bs.offcanvas', function () {
    toast.hide();
    renderCart();
  });

  /* ---------- 7. checkout ---------- */
  var checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
  var successModal = new bootstrap.Modal(document.getElementById('orderSuccessModal'));

  function summaryRows(listCls) {
    var html = '';
    $.each(cart, function (i, it) {
      var p = find(it.id);
      if (!p) { return; }
      html +=
        '<div class="' + listCls + '">' +
          '<div class="sum-thumb"><img src="' + src(p) + '" alt="' + p.name + '"><em>' + it.qty + '</em></div>' +
          '<div class="sum-info"><b>' + p.name + '</b><small>' + money(p.price) + ' &times; ' + it.qty + '</small></div>' +
          '<span class="sum-price">' + money(p.price * it.qty) + '</span>' +
        '</div>';
    });
    return html;
  }

  $('#checkoutBtn').on('click', function () {
    if (cart.length === 0) { return; }
    var t = totals();
    $('#checkoutItems').html(summaryRows('sum-row'));
    $('#coSubtotal').text(money(t.sub));
    $('#coShipping').text(t.ship === 0 ? 'FREE' : money(t.ship));
    $('#coTotal').text(money(t.total));
    $('#checkoutForm .is-invalid').removeClass('is-invalid');

    var drawerEl = document.getElementById('cartDrawer');
    drawerEl.addEventListener('hidden.bs.offcanvas', function openCo() {
      drawerEl.removeEventListener('hidden.bs.offcanvas', openCo);
      checkoutModal.show();
    });
    bootstrap.Offcanvas.getOrCreateInstance(drawerEl).hide();
  });

  function validField(id, test) {
    var $f = $(id);
    var ok = test($.trim($f.val()));
    $f.toggleClass('is-invalid', !ok);
    return ok;
  }

  $('#checkoutForm input, #checkoutForm select').on('input change', function () {
    $(this).removeClass('is-invalid');
  });

  $('#checkoutForm').on('submit', function (e) {
    e.preventDefault();
    if (cart.length === 0) { return; }

    var ok = true;
    ok = validField('#coName', function (v) { return v.length >= 3; }) && ok;
    ok = validField('#coPhone', function (v) { return /^[+]?[0-9\s-]{10,15}$/.test(v); }) && ok;
    ok = validField('#coEmail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }) && ok;
    ok = validField('#coAddress', function (v) { return v.length >= 8; }) && ok;
    ok = validField('#coCity', function (v) { return v !== ''; }) && ok;
    if (!ok) { $('#checkoutForm .is-invalid').first().trigger('focus'); return; }

    var $btn = $('#placeOrderBtn');
    $btn.prop('disabled', true).find('.spinner-border').removeClass('d-none');
    $btn.find('.btn-label').text('Placing order...');

    /* short delay to feel like a real order being processed */
    setTimeout(function () {
      var t = totals();
      var orderId = 'AC-' + Date.now().toString().slice(-6) + Math.floor(Math.random() * 90 + 10);
      var pay = $('input[name="payMethod"]:checked').val();

      var d1 = new Date(); d1.setDate(d1.getDate() + 3);
      var d2 = new Date(); d2.setDate(d2.getDate() + 5);
      var fmt = function (d) { return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };

      var order = {
        id: orderId,
        date: new Date().toISOString(),
        customer: {
          name: $.trim($('#coName').val()), phone: $.trim($('#coPhone').val()),
          email: $.trim($('#coEmail').val()), address: $.trim($('#coAddress').val()),
          city: $('#coCity').val()
        },
        payment: pay, items: cart.slice(), totals: t
      };
      try {
        var all = JSON.parse(localStorage.getItem('albertoOrders')) || [];
        all.push(order);
        localStorage.setItem('albertoOrders', JSON.stringify(all));
      } catch (err) {}

      /* fill success modal */
      $('#osName').text(order.customer.name.split(' ')[0]);
      $('#osOrderId').text('#' + orderId);
      $('#osPayment').text(pay);
      $('#osDelivery').text(fmt(d1) + ' - ' + fmt(d2));
      $('#osItems').html(summaryRows('sum-row'));
      $('#osTotal').text(money(t.total));

      /* clear cart + reset form */
      cart = []; saveCart(); updateBadges(); renderCart();
      $('#checkoutForm')[0].reset();
      $btn.prop('disabled', false).find('.spinner-border').addClass('d-none');
      $btn.find('.btn-label').text('Place Order');

      var coEl = document.getElementById('checkoutModal');
      coEl.addEventListener('hidden.bs.modal', function showOk() {
        coEl.removeEventListener('hidden.bs.modal', showOk);
        successModal.show();
      });
      checkoutModal.hide();
    }, 1300);
  });

  /* restart the tick animation every time the success modal opens */
  document.getElementById('orderSuccessModal').addEventListener('show.bs.modal', function () {
    var $c = $('.success-check').removeClass('play');
    void $c[0].offsetWidth;
    $c.addClass('play');
  });

  /* initial state */
  updateBadges();
  renderCart();
});
