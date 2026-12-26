// KAIRO boutique — moteur partagé : panier, drawer, badge, toast, grille produits.
// Toutes les pages incluent : products.js puis cart.js.

(function () {
  "use strict";
  var KEY = "kairo_cart";

  // ---------- état du panier ----------
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { cart = []; }
  if (!Array.isArray(cart)) cart = [];

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  }
  function lineOf(item) {
    var p = KAIRO_PRODUCTS.filter(function (x) { return x.slug === item.slug; })[0];
    return p ? p.price * (item.qty || 1) : 0;
  }
  function cartTotal() {
    return cart.reduce(function (s, i) { return s + lineOf(i); }, 0);
  }

  // ---------- visuel produit (généré, pas de photo) ----------
  function productSVG(p, colorIdx) {
    var c = (p.colors && p.colors[colorIdx]) || { swatch: "#DFDDD0", liquid: "#8FB4E8" };
    var isTote = p.slug === "kairo-tote";
    var isDuo = p.slug === "kairo-duo";
    var isCapsule = p.slug === "kairo-capsule";
    var bottle = function (x, w, body, h) {
      return '<g transform="translate(' + x + ',0)">' +
        '<rect x="' + (w * 0.28) + '" y="' + (h * 0.16) + '" width="' + (w * 0.44) + '" height="' + (h * 0.09) + '" rx="' + (w * 0.08) + '" fill="#191B19"/>' +
        '<rect x="' + (w * 0.2) + '" y="' + (h * 0.22) + '" width="' + (w * 0.6) + '" height="' + (h * 0.74) + '" rx="' + (w * 0.2) + '" fill="' + body + '"/>' +
        '<rect x="' + (w * 0.2) + '" y="' + (h * 0.22) + '" width="' + (w * 0.6) + '" height="' + (h * 0.74) + '" rx="' + (w * 0.2) + '" fill="none" stroke="#191B19" stroke-width="2.5"/>' +
        '<rect x="' + (w * 0.24) + '" y="' + (h * 0.30) + '" width="' + (w * 0.1) + '" height="' + (h * 0.52) + '" rx="6" fill="#fff" opacity="0.35"/>' +
        '</g>';
    };
    var body = c.swatch;
    var vis = "";
    if (isTote) {
      vis = '<g>' +
        '<path d="M120 140 L180 90 L220 90 L280 140 L280 320 L120 320 Z" fill="' + body + '" stroke="#191B19" stroke-width="2.5"/>' +
        '<path d="M150 140 Q200 60 250 140" fill="none" stroke="#191B19" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="140" y="250" width="120" height="34" rx="8" fill="#191B19" opacity="0.18"/>' +
        '<text x="200" y="273" text-anchor="middle" font-family="Anton" font-size="17" fill="#191B19" opacity="0.8">KAIRO</text>' +
        '</g>';
    } else if (isDuo) {
      vis = bottle(48, 130, body, 300) + bottle(190, 130, "#191B19", 300);
    } else if (isCapsule) {
      vis = bottle(120, 140, body, 240).replace('translate(120,0)', 'translate(135,60)');
    } else {
      vis = bottle(115, 150, body, 320).replace('translate(115,0)', 'translate(125,10)');
    }
    return '<svg viewBox="0 0 400 380" role="img" aria-label="' + p.name + '" class="p-svg">' +
      '<rect x="0" y="0" width="400" height="380" fill="var(--paper-deep)"/>' +
      '<ellipse cx="200" cy="352" rx="130" ry="14" fill="#191B19" opacity="0.08"/>' +
      vis + '</svg>';
  }

  // ---------- rendu des cartes produits (grilles) ----------
  function productCard(p) {
    return '<a class="p-card" href="product.html?slug=' + p.slug + '">' +
      '<div class="p-card-visual">' + productSVG(p, 0) + '</div>' +
      '<div class="p-card-body">' +
        '<p class="p-card-name">' + p.name + ' · ' + p.size + '</p>' +
        '<p class="p-card-tag">' + p.tagline + '</p>' +
        '<p class="p-card-price"><s>' + p.oldPrice + ' €</s> <strong>' + p.price + ' €</strong></p>' +
      '</div></a>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    // grilles (data-products, ou un filtre data-cat)
    document.querySelectorAll("[data-products]").forEach(function (grid) {
      var items = KAIRO_PRODUCTS.slice();
      if (grid.hasAttribute("data-featured") && !grid.hasAttribute("data-featured-all")) {
        // accueil : on ne montre pas tout, seulement 3
        items = items.slice(0, 3);
      }
      grid.innerHTML = items.map(productCard).join("");
    });

    // ---------- fiche produit ----------
    var detail = document.querySelector("[data-product-detail]");
    if (detail) {
      var slug = new URLSearchParams(location.search).get("slug");
      var p = KAIRO_PRODUCTS.filter(function (x) { return x.slug === slug; })[0] || KAIRO_PRODUCTS[0];
      document.title = p.name + " — KAIRO";
      var wrap = document.querySelector("[data-detail-root]");
      var sw = (p.colors || [{ swatch: "#DFDDD0" }]).map(function (c, i) {
        return '<button class="swatch' + (i === 0 ? " is-active" : "") + '" type="button" ' +
          'data-color="' + c.name + '" style="--sw:' + c.swatch + '" aria-pressed="' + (i === 0) + '" title="' + c.name + '"></button>';
      }).join("");
      wrap.innerHTML =
        '<div class="pd-visual">' + productSVG(p, 0) + '</div>' +
        '<div class="pd-info">' +
          '<p class="pd-ref">' + p.tagline + ' · ' + p.size + '</p>' +
          '<h1 class="pd-name">' + p.name + '</h1>' +
          '<p class="pd-price"><s>' + p.oldPrice + ' €</s> <strong>' + p.price + ' €</strong> <span class="pd-offre">— livraison offerte</span></p>' +
          '<p class="pd-short">' + p.short + '</p>' +
          '<div class="swatches" role="group" aria-label="Couleur">' + sw + '</div>' +
          '<p class="swatch-name" id="swatchName">Couleur : ' + (p.colors[0] ? p.colors[0].name : "porcelaine") + '</p>' +
          '<button class="btn btn-primary js-add" type="button" data-slug="' + p.slug + '">Ajouter au panier · ' + p.price + ' €</button>' +
          '<ul class="offer-list">' + p.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join("") + '</ul>' +
          '<p class="pd-stock">' + p.stock + '</p>' +
        '</div>';

      var visEl = wrap.querySelector(".pd-visual");
      var activeSwatch = 0;
      wrap.querySelectorAll(".swatch").forEach(function (btn, i) {
        btn.addEventListener("click", function () {
          wrap.querySelectorAll(".swatch").forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
          btn.classList.add("is-active"); btn.setAttribute("aria-pressed", "true");
          var liq = p.colors[i] ? p.colors[i].liquid : "#8FB4E8";
          visEl.innerHTML = productSVG(p, i).replace('<svg', '<svg style="--liquid:' + liq + '"');
          var nm = document.getElementById("swatchName");
          if (nm) nm.textContent = "Couleur : " + p.colors[i].name;
        });
      });
    }

    // ---------- drawer panier + badge ----------
    var drawer = document.createElement("div");
    drawer.innerHTML =
      '<div class="drawer" id="drawer" aria-hidden="true">' +
        '<div class="drawer-inner" role="dialog" aria-label="Panier">' +
          '<div class="drawer-head"><strong>Panier</strong>' +
            '<button class="drawer-close" type="button" aria-label="Fermer">✕</button></div>' +
          '<div class="drawer-body" id="drawerBody"></div>' +
          '<div class="drawer-foot">' +
            '<div class="drawer-total"><span>Total</span><strong id="drawerTotal">0 €</strong></div>' +
            '<a class="btn btn-primary btn-block" href="checkout.html">Passer commande</a>' +
            '<a class="btn btn-ghost btn-block" href="shop.html">Continuer mes achats</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(drawer);
    var drawerEl = drawer.querySelector("#drawer");
    var body_ = drawer.querySelector("#drawerBody");
    var totalEl = drawer.querySelector("#drawerTotal");
    var overlay = document.createElement("div");
    overlay.className = "drawer-overlay";
    document.body.appendChild(overlay);

    function renderDrawer() {
      var badge = document.querySelector(".cart-count");
      var n = cart.reduce(function (s, i) { return s + (i.qty || 1); }, 0);
      if (badge) badge.textContent = String(n);
      if (!cart.length) {
        body_.innerHTML = '<p class="drawer-empty">Votre panier est vide.<br><a href="shop.html">Voir la boutique</a></p>';
      } else {
        body_.innerHTML = cart.map(function (item, idx) {
          var p = KAIRO_PRODUCTS.filter(function (x) { return x.slug === item.slug; })[0];
          if (!p) return "";
          var color = item.color ? (" · " + item.color) : "";
          return '<div class="d-item">' +
            '<div class="d-item-info"><strong>' + p.name + '</strong><span>' + p.size + color + '</span></div>' +
            '<div class="d-item-qty">' +
              '<button class="qty-btn" type="button" data-idx="' + idx + '" data-d="-1" aria-label="Réduire">−</button>' +
              '<span>' + (item.qty || 1) + '</span>' +
              '<button class="qty-btn" type="button" data-idx="' + idx + '" data-d="1" aria-label="Augmenter">+</button>' +
            '</div>' +
            '<div class="d-item-price">' + (p.price * (item.qty || 1)) + ' €</div>' +
          '</div>';
        }).join("");
      }
      totalEl.textContent = cartTotal() + " €";
    }

    function openDrawer() { drawerEl.classList.add("open"); overlay.classList.add("open"); drawerEl.setAttribute("aria-hidden", "false"); }
    function closeDrawer() { drawerEl.classList.remove("open"); overlay.classList.remove("open"); drawerEl.setAttribute("aria-hidden", "true"); }

    document.querySelectorAll(".cart-btn").forEach(function (b) { b.addEventListener("click", openDrawer); });
    drawer.querySelector(".drawer-close").addEventListener("click", closeDrawer);
    overlay.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });

    body_.addEventListener("click", function (e) {
      var b = e.target.closest(".qty-btn");
      if (!b) return;
      var idx = +b.dataset.idx;
      var d = +b.dataset.d;
      cart[idx].qty = (cart[idx].qty || 1) + d;
      if (cart[idx].qty < 1) cart.splice(idx, 1);
      save(); renderDrawer();
    });

    // ---------- ajout au panier (boutons .js-add) ----------
    document.querySelectorAll(".js-add").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var slug = btn.dataset.slug || KAIRO_PRODUCTS.filter(function (x) { return x.hero; })[0].slug;
        var p = KAIRO_PRODUCTS.filter(function (x) { return x.slug === slug; })[0];
        var color = null;
        var active = document.querySelector(".swatch.is-active, .swatch[aria-pressed='true']");
        if (active) color = active.getAttribute("data-color") || active.getAttribute("title");
        var found = cart.filter(function (i) { return i.slug === slug && i.color === color; })[0];
        if (found) found.qty = (found.qty || 1) + 1;
        else cart.push({ slug: slug, color: color, qty: 1 });
        save(); renderDrawer(); openDrawer();
        showToast(p.name + " · " + p.price + " € ajoutée au panier");
      });
    });

    // ---------- toast ----------
    var toastEl = document.getElementById("toast");
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "toast"; toastEl.className = "toast"; toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    var tTimer = null;
    function showToast(msg) {
      toastEl.textContent = msg; toastEl.classList.add("show");
      clearTimeout(tTimer); tTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3000);
    }

    // ---------- checkout ----------
    var checkout = document.querySelector("[data-checkout]");
    if (checkout) {
      var sumEl = document.querySelector("[data-checkout-summary]");
      if (sumEl) {
        if (!cart.length) {
          sumEl.innerHTML = '<p class="drawer-empty">Votre panier est vide.<br><a href="shop.html">Voir la boutique</a></p>';
        } else {
          sumEl.innerHTML = cart.map(function (item) {
            var p = KAIRO_PRODUCTS.filter(function (x) { return x.slug === item.slug; })[0];
            var color = item.color ? (" · " + item.color) : "";
            return '<div class="co-line"><span>' + p.name + color + '</span><span>' + (item.qty || 1) + ' × ' + p.price + ' €</span><strong>' + lineOf(item) + ' €</strong></div>';
          }).join("") +
          '<div class="co-total"><span>Total</span><strong>' + cartTotal() + ' €</strong></div>' +
          '<p class="co-shipping">Livraison 48 h <em>offerte</em> · 30 jours pour essayer</p>';
        }
      }
      var form = document.querySelector("[data-checkout-form]");
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          if (!cart.length) return;
          var orderId = "KA-" + Date.now().toString(36).toUpperCase();
          cart = []; save();
          document.querySelector("[data-checkout-root]").innerHTML =
            '<div class="co-success" role="status">' +
              '<p class="co-success-mark">✓</p>' +
              '<h1>Commande ' + orderId + '</h1>' +
              '<p>Merci. Votre KAIRO est en préparation. Un e-mail de confirmation vient de partir — livraison 48 h, 30 jours pour essayer.</p>' +
              '<a class="btn btn-primary" href="shop.html">Retour à la boutique</a>' +
            '</div>';
          renderDrawer();
        });
      }
    }

    renderDrawer();
  });
})();
