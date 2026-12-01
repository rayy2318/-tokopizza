(() => {
  "use strict";

  const STORAGE_KEYS = {
    cart: "pizzahouse_cart_v2",
    address: "pizzahouse_address_v2",
    hours: "pizzahouse_hours_v2",
  };

  const CATEGORY_ICONS = {
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    pizza: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 3 19c5.8 2.6 12.2 2.6 18 0L12 2Z"/><circle cx="12" cy="12" r="1.3"/><circle cx="9.5" cy="15.5" r="1.2"/><circle cx="14.8" cy="15" r="1.2"/></svg>`,
    utensils: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3v18M17 3c2.5 2 3 5 3 8h-3"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c2.5 3.5 5 6 5 10a5 5 0 1 1-10 0c0-2.5 1.2-4.8 3-6.5.2 1.8 1 2.8 2 3.5-.2-2.2.3-4.5 0-7Z"/></svg>`,
    cup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8h12l-1.4 11a2 2 0 0 1-2 1.8H9.4a2 2 0 0 1-2-1.8L6 8Z"/><path d="M5 8h14M14 8l2-5"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z"/><path d="M5 17l.9 2.1L8 20l-2.1.9L5 23l-.9-2.1L2 20l2.1-.9L5 17Z"/></svg>`,
  };

  const state = {
    activeCategory: "all",
    searchQuery: "",
    cart: loadStorage(STORAGE_KEYS.cart, []),
    address: loadStorage(STORAGE_KEYS.address, SITE_CONFIG.defaultAddress.detail),
    hours: loadStorage(STORAGE_KEYS.hours, SITE_CONFIG.restaurantInfo.operatingHours),
    notifications: NOTIFICATIONS.map((item) => ({ ...item })),
  };

  // DOM References
  const els = {
    headerAddressText: document.getElementById("headerAddressText"),
    openAddressModalBtn: document.getElementById("openAddressModalBtn"),
    headerSearchBtn: document.getElementById("headerSearchBtn"),
    searchSection: document.getElementById("searchSection"),
    menuSearchInput: document.getElementById("menuSearchInput"),
    inlineSearchInput: document.getElementById("inlineSearchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    notifBtn: document.getElementById("notifBtn"),
    notifDot: document.getElementById("notifDot"),
    notifPopover: document.getElementById("notifPopover"),
    notifList: document.getElementById("notifList"),
    markReadBtn: document.getElementById("markReadBtn"),
    headerCartCount: document.getElementById("headerCartCount"),
    categoryList: document.getElementById("categoryList"),
    menuSectionTitle: document.getElementById("menuSectionTitle"),
    menuResultCount: document.getElementById("menuResultCount"),
    menuGrid: document.getElementById("menuGrid"),
    menuEmptyState: document.getElementById("menuEmptyState"),
    resetFilterBtn: document.getElementById("resetFilterBtn"),
    promoBadge: document.getElementById("promoBadge"),
    promoTitle: document.getElementById("promoTitle"),
    promoDesc: document.getElementById("promoDesc"),
    promoPriceNow: document.getElementById("promoPriceNow"),
    promoPriceOld: document.getElementById("promoPriceOld"),
    promoSeeMenuBtn: document.getElementById("promoSeeMenuBtn"),
    promoAddBtn: document.getElementById("promoAddBtn"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartItemSummary: document.getElementById("cartItemSummary"),
    clearCartBtn: document.getElementById("clearCartBtn"),
    cartFormSection: document.getElementById("cartFormSection"),
    customerNameInput: document.getElementById("customerNameInput"),
    customerAddressInput: document.getElementById("customerAddressInput"),
    customerNoteInput: document.getElementById("customerNoteInput"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartDeliveryFee: document.getElementById("cartDeliveryFee"),
    freeDeliveryHint: document.getElementById("freeDeliveryHint"),
    cartTotal: document.getElementById("cartTotal"),
    checkoutBtn: document.getElementById("checkoutBtn"),
    mobileCartBar: document.getElementById("mobileCartBar"),
    mobileCartCount: document.getElementById("mobileCartCount"),
    mobileCartTotal: document.getElementById("mobileCartTotal"),
    footerDescription: document.getElementById("footerDescription"),
    footerContactList: document.getElementById("footerContactList"),
    footerSocials: document.getElementById("footerSocials"),
    footerHoursList: document.getElementById("footerHoursList"),
    editHoursBtn: document.getElementById("editHoursBtn"),
    currentYear: document.getElementById("currentYear"),
    addressModal: document.getElementById("addressModal"),
    addressPresetsList: document.getElementById("addressPresetsList"),
    modalAddressInput: document.getElementById("modalAddressInput"),
    saveAddressBtn: document.getElementById("saveAddressBtn"),
    hoursModal: document.getElementById("hoursModal"),
    weekdayHoursInput: document.getElementById("weekdayHoursInput"),
    weekendHoursInput: document.getElementById("weekendHoursInput"),
    saveHoursBtn: document.getElementById("saveHoursBtn"),
    whatsappModal: document.getElementById("whatsappModal"),
    waPreviewText: document.getElementById("waPreviewText"),
    copyWaTextBtn: document.getElementById("copyWaTextBtn"),
    confirmWaLink: document.getElementById("confirmWaLink"),
    toastContainer: document.getElementById("toastContainer"),
  };

  /* ========================================================================
     UTILITIES
     ======================================================================== */

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }

  function formatRupiah(amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
  }

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
  }

  function getCategoryName(categoryId) {
    const found = CATEGORIES.find((c) => c.id === categoryId);
    return found ? found.name : categoryId;
  }

  function getProductById(id) {
    return MENU_ITEMS.find((item) => item.id === id);
  }

  function getCartQty(productId) {
    const entry = state.cart.find((item) => item.id === productId);
    return entry ? entry.qty : 0;
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2400);
  }

  /* ========================================================================
     RENDERING
     ======================================================================== */

  function renderAddress() {
    els.headerAddressText.textContent = state.address;
    if (els.customerAddressInput && !els.customerAddressInput.matches(":focus")) {
      els.customerAddressInput.value = state.address;
    }
  }

  function renderNotifications() {
    const unreadCount = state.notifications.filter((n) => n.unread).length;
    els.notifDot.hidden = unreadCount === 0;
    els.notifList.innerHTML = state.notifications
      .map(
        (n) => `
        <li class="notif-item ${n.unread ? "notif-item--unread" : ""}">
          <div class="notif-item__title">
            <span>${escapeHtml(n.title)}</span>
            <span class="notif-item__time">${escapeHtml(n.time)}</span>
          </div>
          <p class="notif-item__msg">${escapeHtml(n.message)}</p>
        </li>`
      )
      .join("");
  }

  function renderCategories() {
    els.categoryList.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === "all"
          ? MENU_ITEMS.length
          : MENU_ITEMS.filter((item) => item.category === cat.id).length;
      const isActive = state.activeCategory === cat.id;
      return `
        <button
          type="button"
          class="category-pill ${isActive ? "is-active" : ""}"
          data-category="${escapeHtml(cat.id)}"
          role="tab"
          aria-selected="${isActive ? "true" : "false"}"
        >
          ${CATEGORY_ICONS[cat.icon] || ""}
          <span>${escapeHtml(cat.name)}</span>
          <span class="category-pill__count">${count}</span>
        </button>`;
    }).join("");
  }

  function getFilteredMenu() {
    const q = state.searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        state.activeCategory === "all" || item.category === state.activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const categoryLabel = getCategoryName(item.category).toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        categoryLabel.includes(q)
      );
    });
  }

  function renderMenu() {
    const filtered = getFilteredMenu();
    const isSearching = state.searchQuery.trim().length > 0;

    if (state.activeCategory === "all" && !isSearching) {
      els.menuSectionTitle.textContent = "Menu Populer";
      els.menuResultCount.textContent = `Menampilkan ${filtered.length} menu pilihan Pizza House`;
    } else if (isSearching) {
      els.menuSectionTitle.textContent = "Hasil Pencarian";
      els.menuResultCount.textContent = `Ditemukan ${filtered.length} menu untuk "${state.searchQuery.trim()}"`;
    } else {
      els.menuSectionTitle.textContent = `Kategori: ${getCategoryName(state.activeCategory)}`;
      els.menuResultCount.textContent = `Menampilkan ${filtered.length} produk di kategori ini`;
    }

    if (filtered.length === 0) {
      els.menuGrid.innerHTML = "";
      els.menuEmptyState.hidden = false;
      return;
    }

    els.menuEmptyState.hidden = true;
    els.menuGrid.innerHTML = filtered
      .map((item) => {
        const qty = getCartQty(item.id);
        const categoryName = getCategoryName(item.category);
        return `
        <article class="menu-card" data-id="${escapeHtml(item.id)}">
          <div class="menu-card__media">
            <img
              src="${escapeHtml(item.image)}"
              alt="${escapeHtml(item.name)}"
              class="menu-card__img"
              loading="lazy"
            />
            ${
              item.badge
                ? `<span class="menu-card__badge">${escapeHtml(item.badge)}</span>`
                : ""
            }
            <span class="menu-card__time">${escapeHtml(item.prepTime)}</span>
          </div>
          <div class="menu-card__body">
            <span class="menu-card__category">${escapeHtml(categoryName)}</span>
            <h3 class="menu-card__title">${escapeHtml(item.name)}</h3>
            <p class="menu-card__desc">${escapeHtml(item.description)}</p>
            <div class="menu-card__footer">
              <div class="menu-card__price-wrap">
                ${
                  item.originalPrice
                    ? `<span class="menu-card__price-old">${formatRupiah(item.originalPrice)}</span>`
                    : ""
                }
                <span class="menu-card__price">${formatRupiah(item.price)}</span>
              </div>
              ${
                qty > 0
                  ? `<div class="qty-stepper" aria-label="Jumlah ${escapeHtml(item.name)}">
                      <button type="button" class="qty-stepper__btn" data-action="dec" data-id="${escapeHtml(item.id)}" aria-label="Kurangi jumlah ${escapeHtml(item.name)}">&minus;</button>
                      <span class="qty-stepper__value">${qty}</span>
                      <button type="button" class="qty-stepper__btn qty-stepper__btn--plus" data-action="inc" data-id="${escapeHtml(item.id)}" aria-label="Tambah jumlah ${escapeHtml(item.name)}">+</button>
                    </div>`
                  : `<button type="button" class="add-btn" data-action="add" data-id="${escapeHtml(item.id)}">
                      + Tambah
                    </button>`
              }
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderPromo() {
    els.promoBadge.textContent = PROMO_DATA.badge;
    els.promoTitle.textContent = PROMO_DATA.title;
    els.promoDesc.textContent = PROMO_DATA.description;
    els.promoPriceNow.textContent = formatRupiah(PROMO_DATA.highlightPrice);
    els.promoPriceOld.textContent = formatRupiah(PROMO_DATA.originalPrice);
  }

  function calculateTotals() {
    let totalItems = 0;
    let subtotal = 0;
    const validCart = [];

    for (const entry of state.cart) {
      const product = getProductById(entry.id);
      if (!product || entry.qty <= 0) continue;
      validCart.push({ product, qty: entry.qty, lineTotal: product.price * entry.qty });
      totalItems += entry.qty;
      subtotal += product.price * entry.qty;
    }

    const isFreeDelivery = subtotal >= SITE_CONFIG.freeDeliveryThreshold;
    const deliveryFee = totalItems === 0 ? 0 : isFreeDelivery ? 0 : SITE_CONFIG.deliveryFee;
    const total = subtotal + deliveryFee;

    return { validCart, totalItems, subtotal, deliveryFee, total, isFreeDelivery };
  }

  function renderCart() {
    const { validCart, totalItems, subtotal, deliveryFee, total, isFreeDelivery } =
      calculateTotals();

    els.headerCartCount.textContent = totalItems;
    els.clearCartBtn.hidden = totalItems === 0;
    els.cartFormSection.hidden = totalItems === 0;
    els.checkoutBtn.disabled = totalItems === 0;

    if (totalItems === 0) {
      els.cartItemSummary.textContent = "Belum ada menu dipilih";
      els.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty__icon" aria-hidden="true">🛒</div>
          <p>Keranjang masih kosong. Pilih menu favoritmu untuk memulai simulasi pesanan.</p>
        </div>`;
      els.mobileCartBar.hidden = true;
    } else {
      els.cartItemSummary.textContent = `${totalItems} item dipilih`;
      els.cartItemsContainer.innerHTML = validCart
        .map(
          ({ product, qty, lineTotal }) => `
        <div class="cart-item" data-id="${escapeHtml(product.id)}">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="cart-item__img" />
          <div class="cart-item__info">
            <div class="cart-item__top">
              <h4 class="cart-item__name">${escapeHtml(product.name)}</h4>
              <button type="button" class="cart-item__remove" data-action="remove" data-id="${escapeHtml(product.id)}" aria-label="Hapus ${escapeHtml(product.name)}">&times;</button>
            </div>
            <div class="cart-item__price">${formatRupiah(product.price)} / item</div>
            <div class="cart-item__bottom">
              <div class="qty-stepper">
                <button type="button" class="qty-stepper__btn" data-action="dec" data-id="${escapeHtml(product.id)}" aria-label="Kurangi">&minus;</button>
                <span class="qty-stepper__value">${qty}</span>
                <button type="button" class="qty-stepper__btn qty-stepper__btn--plus" data-action="inc" data-id="${escapeHtml(product.id)}" aria-label="Tambah">+</button>
              </div>
              <span class="cart-item__subtotal">${formatRupiah(lineTotal)}</span>
            </div>
          </div>
        </div>`
        )
        .join("");

      els.mobileCartBar.hidden = false;
      els.mobileCartCount.textContent = `${totalItems} item`;
      els.mobileCartTotal.textContent = formatRupiah(total);
    }

    els.cartSubtotal.textContent = formatRupiah(subtotal);
    els.cartDeliveryFee.textContent =
      totalItems === 0 ? "Rp 0" : isFreeDelivery ? "Gratis" : formatRupiah(deliveryFee);

    if (totalItems === 0) {
      els.freeDeliveryHint.classList.remove("is-free");
      els.freeDeliveryHint.textContent = `Belanja ${formatRupiah(
        SITE_CONFIG.freeDeliveryThreshold
      )} untuk gratis ongkir`;
    } else if (isFreeDelivery) {
      els.freeDeliveryHint.classList.add("is-free");
      els.freeDeliveryHint.textContent = "Gratis ongkos kirim aktif!";
    } else {
      const remaining = SITE_CONFIG.freeDeliveryThreshold - subtotal;
      els.freeDeliveryHint.classList.remove("is-free");
      els.freeDeliveryHint.textContent = `Tambah ${formatRupiah(
        remaining
      )} lagi untuk gratis ongkir`;
    }

    els.cartTotal.textContent = formatRupiah(total);
  }

  function renderFooter() {
    const info = SITE_CONFIG.restaurantInfo;
    els.footerDescription.textContent = info.description;
    els.currentYear.textContent = new Date().getFullYear();

    els.footerContactList.innerHTML = `
      <li>📍 ${escapeHtml(info.address)}</li>
      <li>📞 ${escapeHtml(info.phoneDisplay)}</li>
      <li>✉️ ${escapeHtml(info.email)}</li>
    `;

    els.footerSocials.innerHTML = info.socials
      .map(
        (s) =>
          `<a href="${escapeHtml(s.url)}" class="social-chip">${escapeHtml(s.name)}: ${escapeHtml(
            s.handle
          )}</a>`
      )
      .join("");

    els.footerHoursList.innerHTML = state.hours
      .map(
        (row) => `
        <li class="footer-hours-item">
          <span>${escapeHtml(row.day)}</span>
          <strong>${escapeHtml(row.hours)}</strong>
        </li>`
      )
      .join("");
  }

  /* ========================================================================
     CART & FILTER ACTIONS
     ======================================================================== */

  function updateCartItem(productId, delta) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (!existing && delta > 0) {
      state.cart.push({ id: productId, qty: delta });
      showToast(`${product.name} ditambahkan ke keranjang`);
    } else if (existing) {
      existing.qty += delta;
      if (existing.qty <= 0) {
        state.cart = state.cart.filter((item) => item.id !== productId);
        showToast(`${product.name} dihapus dari keranjang`);
      }
    }

    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderMenu();
    renderCart();
  }

  function removeCartItem(productId) {
    const product = getProductById(productId);
    state.cart = state.cart.filter((item) => item.id !== productId);
    saveStorage(STORAGE_KEYS.cart, state.cart);
    if (product) showToast(`${product.name} dihapus dari keranjang`);
    renderMenu();
    renderCart();
  }

  function clearCart() {
    state.cart = [];
    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderMenu();
    renderCart();
    showToast("Keranjang dikosongkan");
  }

  function setSearchQuery(value) {
    state.searchQuery = value;
    els.menuSearchInput.value = value;
    els.inlineSearchInput.value = value;
    els.clearSearchBtn.hidden = value.length === 0;
    renderMenu();
  }

  function setCategory(categoryId) {
    state.activeCategory = categoryId;
    renderCategories();
    renderMenu();
  }

  /* ========================================================================
     WHATSAPP ORDER SUMMARY
     ======================================================================== */

  function buildWhatsAppSummary() {
    const { validCart, subtotal, deliveryFee, total, isFreeDelivery } = calculateTotals();
    const customerName = els.customerNameInput.value.trim() || "Pelanggan";
    const customerAddress = els.customerAddressInput.value.trim() || state.address;
    const note = els.customerNoteInput.value.trim();

    const itemLines = validCart
      .map(
        ({ product, qty, lineTotal }) =>
          `• ${qty}x ${product.name} (${formatRupiah(product.price)}) = ${formatRupiah(lineTotal)}`
      )
      .join("\n");

    const lines = [
      `*PESANAN BARU — ${SITE_CONFIG.brandName.toUpperCase()}*`,
      `Nama: ${customerName}`,
      `Alamat Pengiriman: ${customerAddress}`,
      note ? `Catatan: ${note}` : null,
      ``,
      `*Rincian Pesanan:*`,
      itemLines,
      ``,
      `Subtotal: ${formatRupiah(subtotal)}`,
      `Ongkos Kirim: ${isFreeDelivery ? "Gratis" : formatRupiah(deliveryFee)}`,
      `*Total Bayar: ${formatRupiah(total)}*`,
      ``,
      `Terima kasih telah memesan di Pizza House!`,
    ].filter((line) => line !== null);

    return lines.join("\n");
  }

  /* ========================================================================
     MODALS
     ======================================================================== */

  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    document.body.style.overflow = "";
  }

  function openAddressModal() {
    els.addressPresetsList.innerHTML = SITE_CONFIG.addressPresets
      .map(
        (preset) => `
        <button type="button" class="address-preset-btn" data-preset="${escapeHtml(preset.detail)}">
          <strong>${escapeHtml(preset.label)}</strong>
          <span>${escapeHtml(preset.detail)}</span>
        </button>`
      )
      .join("");
    els.modalAddressInput.value = state.address;
    openModal(els.addressModal);
  }

  function openHoursModal() {
    els.weekdayHoursInput.value = state.hours[0]?.hours || "10.00 - 22.00 WIB";
    els.weekendHoursInput.value = state.hours[1]?.hours || "10.00 - 23.00 WIB";
    openModal(els.hoursModal);
  }

  /* ========================================================================
     EVENT LISTENERS
     ======================================================================== */

  function bindEvents() {
    // Category selection
    els.categoryList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      setCategory(btn.dataset.category);
    });

    // Menu grid actions (add, inc, dec)
    els.menuGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === "add" || action === "inc") updateCartItem(id, 1);
      if (action === "dec") updateCartItem(id, -1);
    });

    // Cart items actions (inc, dec, remove)
    els.cartItemsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === "inc") updateCartItem(id, 1);
      if (action === "dec") updateCartItem(id, -1);
      if (action === "remove") removeCartItem(id);
    });

    els.clearCartBtn.addEventListener("click", clearCart);

    // Search controls
    els.headerSearchBtn.addEventListener("click", () => {
      const willOpen = els.searchSection.hidden;
      els.searchSection.hidden = !willOpen;
      els.headerSearchBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        els.menuSearchInput.focus();
      }
    });

    els.menuSearchInput.addEventListener("input", (e) => {
      setSearchQuery(e.target.value);
    });

    els.inlineSearchInput.addEventListener("input", (e) => {
      setSearchQuery(e.target.value);
    });

    els.clearSearchBtn.addEventListener("click", () => {
      setSearchQuery("");
      els.menuSearchInput.focus();
    });

    els.resetFilterBtn.addEventListener("click", () => {
      setSearchQuery("");
      setCategory("all");
    });

    // Promo actions
    els.promoSeeMenuBtn.addEventListener("click", () => {
      setSearchQuery("");
      setCategory(PROMO_DATA.targetCategory);
      document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    });

    els.promoAddBtn.addEventListener("click", () => {
      updateCartItem(PROMO_DATA.featuredComboId, 1);
    });

    // Notifications popover
    els.notifBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = els.notifPopover.hidden;
      els.notifPopover.hidden = !willOpen;
      els.notifBtn.setAttribute("aria-expanded", String(willOpen));
    });

    els.markReadBtn.addEventListener("click", () => {
      state.notifications = state.notifications.map((n) => ({ ...n, unread: false }));
      renderNotifications();
      showToast("Semua notifikasi ditandai dibaca");
    });

    document.addEventListener("click", (e) => {
      if (
        !els.notifPopover.hidden &&
        !els.notifPopover.contains(e.target) &&
        !els.notifBtn.contains(e.target)
      ) {
        els.notifPopover.hidden = true;
        els.notifBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Address modal
    els.openAddressModalBtn.addEventListener("click", openAddressModal);

    els.addressPresetsList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset]");
      if (!btn) return;
      els.modalAddressInput.value = btn.dataset.preset;
    });

    els.saveAddressBtn.addEventListener("click", () => {
      const next = els.modalAddressInput.value.trim();
      if (!next) {
        showToast("Masukkan alamat pengiriman terlebih dahulu");
        return;
      }
      state.address = next;
      saveStorage(STORAGE_KEYS.address, state.address);
      renderAddress();
      closeModal(els.addressModal);
      showToast("Alamat pengiriman diperbarui");
    });

    els.customerAddressInput.addEventListener("input", (e) => {
      state.address = e.target.value;
      els.headerAddressText.textContent =
        state.address.trim() || SITE_CONFIG.defaultAddress.detail;
      saveStorage(STORAGE_KEYS.address, state.address);
    });

    // Operating hours modal
    els.editHoursBtn.addEventListener("click", openHoursModal);

    els.saveHoursBtn.addEventListener("click", () => {
      const weekday = els.weekdayHoursInput.value.trim() || "10.00 - 22.00 WIB";
      const weekend = els.weekendHoursInput.value.trim() || "10.00 - 23.00 WIB";
      state.hours = [
        { day: "Senin - Kamis", hours: weekday },
        { day: "Jumat - Minggu", hours: weekend },
      ];
      saveStorage(STORAGE_KEYS.hours, state.hours);
      renderFooter();
      closeModal(els.hoursModal);
      showToast("Jam operasional diperbarui");
    });

    // WhatsApp checkout modal
    els.checkoutBtn.addEventListener("click", () => {
      if (state.cart.length === 0) return;
      const summary = buildWhatsAppSummary();
      els.waPreviewText.textContent = summary;
      els.confirmWaLink.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        summary
      )}`;
      openModal(els.whatsappModal);
    });

    els.copyWaTextBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(els.waPreviewText.textContent);
        showToast("Ringkasan pesanan disalin");
      } catch {
        showToast("Gagal menyalin otomatis, silakan salin manual");
      }
    });

    // Close modals via button, backdrop, or Escape
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.closeModal);
        if (modal) closeModal(modal);
      });
    });

    [els.addressModal, els.hoursModal, els.whatsappModal].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!els.notifPopover.hidden) {
        els.notifPopover.hidden = true;
        els.notifBtn.setAttribute("aria-expanded", "false");
      }
      [els.addressModal, els.hoursModal, els.whatsappModal].forEach((modal) => {
        if (!modal.hidden) closeModal(modal);
      });
    });
  }

  /* ========================================================================
     INIT
     ======================================================================== */

  function init() {
    renderAddress();
    renderNotifications();
    renderCategories();
    renderMenu();
    renderPromo();
    renderCart();
    renderFooter();
    bindEvents();
  }

  init();
})();
