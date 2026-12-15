/**
 * ============================================================================
 * LÓGICA INTERACTIVA DEL CATÁLOGO
 * - Filtrado por categorías, búsqueda y ordenamiento
 * - Selección de color por tarjeta
 * - Modal con tarjeta completa y descripción
 * - Carrito de compras con envío de pedido por WhatsApp
 * ============================================================================
 */

(function () {
  "use strict";

  const CART_STORAGE_KEY = "wanju_valerio_cart_v1";
  const ACCOUNT_STORAGE_KEY = "wanju_valerio_account_v1";
  const CLIENTS_STORAGE_KEY = "wanju_valerio_clients_v1";
  const SALES_STORAGE_KEY = "wanju_valerio_sales_v1";
  const CATALOG_OVERRIDES_KEY = "wanju_valerio_catalog_overrides_v1";
  const THEME_OVERRIDES_KEY = "wanju_valerio_theme_v1";
  const SURVEY_STORAGE_KEY = "wanju_valerio_survey_v1";
  const REVIEWS_STORAGE_KEY = "wanju_valerio_reviews_v1";
  const QUESTIONS_STORAGE_KEY = "wanju_valerio_questions_v1";
  const ADMIN_CONFIG_STORAGE_KEY = "wanju_valerio_admin_config_v1";
  const SURVEY_SHOWN_SESSION_KEY = "wanju_valerio_survey_shown_v1";
  const WELCOME_SEEN_SESSION_KEY = "wanju_valerio_welcome_seen_v1";
  const ADMIN_SESSION_KEY = "wanju_valerio_admin_session_v1";

  // Catálogo activo en memoria (productos base + cambios/altas hechos por la administradora)
  let catalogProducts = loadCatalogProducts();

  // Estado de la aplicación
  const state = {
    activeCategory: "todo",
    searchQuery: "",
    sortBy: "featured",
    // Guarda el índice de color seleccionado en cada tarjeta por id de producto
    selectedColors: {},
    // Producto actualmente abierto en el modal
    modalProductId: null,
    modalColorIndex: 0,
    modalQty: 1,
    // Cuenta activa del usuario (null si aún no se registra)
    account: loadAccount(),
    // Indica si el modal de cuenta se abrió desde el carrito antes de cobrar
    accountOpenedFromCart: false,
    // Modo Administradora (privado)
    isAdmin: sessionStorage.getItem(ADMIN_SESSION_KEY) === "1",
    editingProductId: null,
    editorImageData: "",
    designLogoDraft: "",
    designBannerDraft: "",
    // Panel privado de ventas, clientas, encuesta, dudas, reseñas y configuración
    clients: loadClients(),
    sales: loadSales(),
    surveyVotes: loadSurveyVotes(),
    reviews: loadReviews(),
    questions: loadQuestions(),
    adminConfig: loadAdminConfig(),
    selectedRating: 5,
    clientsFilter: "all",
    clientsSearch: "",
    editingClientId: null,
    // Carrito: [{ productId, colorIndex, qty }]
    cart: loadCart()
  };

  // Referencias al DOM
  const els = {
    // Pantalla de bienvenida
    welcomeGate: document.getElementById("welcome-gate"),
    welcomeBgLogoImg: document.getElementById("welcome-bg-logo-img"),
    welcomeEmblemImg: document.getElementById("welcome-emblem-img"),
    welcomeStoreName: document.getElementById("welcome-store-name"),
    welcomeClientBtn: document.getElementById("welcome-client-btn"),
    welcomeAdminBtn: document.getElementById("welcome-admin-btn"),

    storeName: document.getElementById("store-name"),
    storeTagline: document.getElementById("store-tagline"),
    storeLogoImg: document.getElementById("store-logo-img"),
    storeBannerImg: document.getElementById("store-banner-img"),
    footerLogoImg: document.getElementById("footer-logo-img"),
    footerStoreName: document.getElementById("footer-store-name"),
    footerCopyName: document.getElementById("footer-copy-name"),
    currentYear: document.getElementById("current-year"),

    catPrevBtn: document.getElementById("cat-prev-btn"),
    catNextBtn: document.getElementById("cat-next-btn"),
    sectionCurrentName: document.getElementById("section-current-name"),
    sectionCurrentCount: document.getElementById("section-current-count"),
    sectionDots: document.getElementById("section-dots"),
    footerCategoryLinks: document.getElementById("footer-category-links"),
    searchInput: document.getElementById("search-input"),
    sortSelect: document.getElementById("sort-select"),
    activeCategoryTitle: document.getElementById("active-category-title"),
    resultsCount: document.getElementById("results-count"),
    productGrid: document.getElementById("product-grid"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),

    // Modal de producto
    modal: document.getElementById("product-modal"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    modalImage: document.getElementById("modal-product-image"),
    modalCategory: document.getElementById("modal-product-category"),
    modalBadge: document.getElementById("modal-product-badge"),
    modalSku: document.getElementById("modal-product-sku"),
    modalStock: document.querySelector(".modal-stock"),
    modalTitle: document.getElementById("modal-product-title"),
    modalPrice: document.getElementById("modal-product-price"),
    modalCurrency: document.getElementById("modal-product-currency"),
    modalDescription: document.getElementById("modal-product-description"),
    modalSpecs: document.getElementById("modal-product-specs"),
    modalSelectedColorName: document.getElementById("modal-selected-color-name"),
    modalColorSwatches: document.getElementById("modal-color-swatches"),
    modalQtyMinus: document.getElementById("modal-qty-minus"),
    modalQtyPlus: document.getElementById("modal-qty-plus"),
    modalQtyValue: document.getElementById("modal-qty-value"),
    modalAddToCartBtn: document.getElementById("modal-add-to-cart-btn"),
    modalWhatsappBtn: document.getElementById("modal-whatsapp-btn"),
    modalAdminEditBtn: document.getElementById("modal-admin-edit-btn"),

    // Carrito
    openCartBtn: document.getElementById("open-cart-btn"),
    closeCartBtn: document.getElementById("close-cart-btn"),
    cartCount: document.getElementById("cart-count"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartBackdrop: document.getElementById("cart-drawer-backdrop"),
    cartItemsSummary: document.getElementById("cart-items-summary"),
    cartItemsList: document.getElementById("cart-items-list"),
    cartTotalPrice: document.getElementById("cart-total-price"),
    checkoutWhatsappBtn: document.getElementById("checkout-whatsapp-btn"),
    checkoutBtnLabel: document.getElementById("checkout-btn-label"),
    clearCartBtn: document.getElementById("clear-cart-btn"),
    cartAccountBox: document.getElementById("cart-account-box"),
    cartAccountPending: document.getElementById("cart-account-pending"),
    cartCreateAccountBtn: document.getElementById("cart-create-account-btn"),
    cartAccountReady: document.getElementById("cart-account-ready"),
    cartAccountName: document.getElementById("cart-account-name"),
    cartAccountMeta: document.getElementById("cart-account-meta"),
    cartEditAccountBtn: document.getElementById("cart-edit-account-btn"),

    // Tu cuenta / Modal de registro (solo 4 datos)
    openAccountBtn: document.getElementById("open-account-btn"),
    accountBtnLabel: document.getElementById("account-btn-label"),
    accountModal: document.getElementById("account-modal"),
    closeAccountModalBtn: document.getElementById("close-account-modal-btn"),
    accountFormView: document.getElementById("account-form-view"),
    accountModalEyebrow: document.getElementById("account-modal-eyebrow"),
    accountModalTitle: document.getElementById("account-modal-title"),
    accountModalSubtitle: document.getElementById("account-modal-subtitle"),
    accountSubmitBtn: document.getElementById("account-submit-btn"),
    registerForm: document.getElementById("register-form"),
    regName: document.getElementById("reg-name"),
    regLocation: document.getElementById("reg-location"),
    regPhone: document.getElementById("reg-phone"),
    regEmail: document.getElementById("reg-email"),
    mexicoShippingFields: document.getElementById("mexico-shipping-fields"),
    regCountry: document.getElementById("reg-country"),
    regState: document.getElementById("reg-state"),
    regCity: document.getElementById("reg-city"),
    regPostal: document.getElementById("reg-postal"),
    regStreet: document.getElementById("reg-street"),
    regInterior: document.getElementById("reg-interior"),
    regColonia: document.getElementById("reg-colonia"),
    regReference: document.getElementById("reg-reference"),
    accountProfileView: document.getElementById("account-profile-view"),
    profileGreeting: document.getElementById("profile-greeting"),
    profileName: document.getElementById("profile-name"),
    profileLocation: document.getElementById("profile-location"),
    profilePhone: document.getElementById("profile-phone"),
    profileEmail: document.getElementById("profile-email"),
    profileShippingRow: document.getElementById("profile-shipping-row"),
    profileShipping: document.getElementById("profile-shipping"),
    profileDescriptionRow: document.getElementById("profile-description-row"),
    profileDescription: document.getElementById("profile-description"),
    editAccountBtn: document.getElementById("edit-account-btn"),
    logoutAccountBtn: document.getElementById("logout-account-btn"),

    // Footer WhatsApp y dudas
    footerWhatsappLink: document.getElementById("footer-whatsapp-link"),
    footerWhatsappDisplay: document.getElementById("footer-whatsapp-display"),
    footerWhatsappHours: document.getElementById("footer-whatsapp-hours"),
    footerOpenQuestionsBtn: document.getElementById("footer-open-questions-btn"),

    // Modo Administradora (privado)
    adminBar: document.getElementById("admin-bar"),
    openAdminLoginBtn: document.getElementById("open-admin-login-btn"),
    adminLoginModal: document.getElementById("admin-login-modal"),
    closeAdminLoginBtn: document.getElementById("close-admin-login-btn"),
    adminLoginForm: document.getElementById("admin-login-form"),
    adminPinInput: document.getElementById("admin-pin-input"),
    adminNewProductBtn: document.getElementById("admin-new-product-btn"),
    adminOpenDashboardBtn: document.getElementById("admin-open-dashboard-btn"),
    adminOpenDesignBtn: document.getElementById("admin-open-design-btn"),
    adminOpenConfigBtn: document.getElementById("admin-open-config-btn"),
    adminExportBtn: document.getElementById("admin-export-btn"),
    adminLogoutBtn: document.getElementById("admin-logout-btn"),

    // Panel privado: Ventas, Clientas, Gráficas, Dudas, Diseño y Configuración
    adminDashboardModal: document.getElementById("admin-dashboard-modal"),
    adminDashboardTitle: document.getElementById("admin-dashboard-title"),
    proQuickNewProdBtn: document.getElementById("pro-quick-new-prod-btn"),
    navClientsCount: document.getElementById("nav-clients-count"),
    closeAdminDashboardBtn: document.getElementById("close-admin-dashboard-btn"),
    tabSalesBtn: document.getElementById("tab-sales-btn"),
    tabClientsBtn: document.getElementById("tab-clients-btn"),
    tabChartsBtn: document.getElementById("tab-charts-btn"),
    tabQuestionsBtn: document.getElementById("tab-questions-btn"),
    tabDesignBtn: document.getElementById("tab-design-btn"),
    tabConfigBtn: document.getElementById("tab-config-btn"),
    adminQuestionsBadge: document.getElementById("admin-questions-badge"),
    paneSales: document.getElementById("pane-sales"),
    paneClients: document.getElementById("pane-clients"),
    paneCharts: document.getElementById("pane-charts"),
    paneQuestions: document.getElementById("pane-questions"),
    paneDesign: document.getElementById("pane-design"),
    paneConfig: document.getElementById("pane-config"),
    adminQuestionsList: document.getElementById("admin-questions-list"),
    chartSurveySummary: document.getElementById("chart-survey-summary"),
    surveyDonutWrap: document.getElementById("survey-donut-wrap"),
    surveyDonutLegend: document.getElementById("survey-donut-legend"),
    surveyBarsList: document.getElementById("survey-bars-list"),
    topCategoryPill: document.getElementById("top-category-pill"),
    categorySalesBarsList: document.getElementById("category-sales-bars-list"),
    trafficBarsList: document.getElementById("traffic-bars-list"),
    orderStatusBarsList: document.getElementById("order-status-bars-list"),
    inventoryBarsList: document.getElementById("inventory-bars-list"),
    adminPreviewSurveyBtn: document.getElementById("admin-preview-survey-btn"),
    adminResetSurveyBtn: document.getElementById("admin-reset-survey-btn"),

    // Configuración de Administrador
    adminConfigForm: document.getElementById("admin-config-form"),
    cfgAdminPin: document.getElementById("cfg-admin-pin"),
    cfgAdvisorName: document.getElementById("cfg-advisor-name"),
    cfgHideOutOfStock: document.getElementById("cfg-hide-out-of-stock"),
    cfgEnableExitSurvey: document.getElementById("cfg-enable-exit-survey"),
    cfgBackupJsonBtn: document.getElementById("cfg-backup-json-btn"),
    cfgRestoreJsonFile: document.getElementById("cfg-restore-json-file"),

    // Buzón de Dudas para clientas
    openQuestionsBtn: document.getElementById("open-questions-btn"),
    questionsModal: document.getElementById("questions-modal"),
    closeQuestionsModalBtn: document.getElementById("close-questions-modal-btn"),
    publicQuestionsList: document.getElementById("public-questions-list"),
    questionForm: document.getElementById("question-form"),
    questionAuthor: document.getElementById("question-author"),
    questionContact: document.getElementById("question-contact"),
    questionText: document.getElementById("question-text"),

    // Sala de Minijuegos
    openGameBtn: document.getElementById("open-game-btn"),
    gameModal: document.getElementById("game-modal"),
    closeGameModalBtn: document.getElementById("close-game-modal-btn"),
    gameTabCatch: document.getElementById("game-tab-catch"),
    gameTabMemory: document.getElementById("game-tab-memory"),
    gamePaneCatch: document.getElementById("game-pane-catch"),
    gamePaneMemory: document.getElementById("game-pane-memory"),
    catchScore: document.getElementById("catch-score"),
    catchTime: document.getElementById("catch-time"),
    catchBest: document.getElementById("catch-best"),
    catchCanvas: document.getElementById("catch-canvas"),
    catchOverlay: document.getElementById("catch-overlay"),
    catchOverlayTitle: document.getElementById("catch-overlay-title"),
    catchOverlayMsg: document.getElementById("catch-overlay-msg"),
    catchStartBtn: document.getElementById("catch-start-btn"),
    memoryMoves: document.getElementById("memory-moves"),
    memoryPairs: document.getElementById("memory-pairs"),
    memoryRestartBtn: document.getElementById("memory-restart-btn"),
    memoryGrid: document.getElementById("memory-grid"),
    memoryWinMsg: document.getElementById("memory-win-msg"),

    // Encuesta de salida
    exitSurveyModal: document.getElementById("exit-survey-modal"),
    closeExitSurveyBtn: document.getElementById("close-exit-survey-btn"),
    skipExitSurveyBtn: document.getElementById("skip-exit-survey-btn"),
    exitSurveyBody: document.getElementById("exit-survey-body"),
    exitSurveyThanks: document.getElementById("exit-survey-thanks"),
    surveyOptionsGrid: document.getElementById("survey-options-grid"),
    adminDesignForm: document.getElementById("admin-design-form"),
    designLogoPreview: document.getElementById("design-logo-preview"),
    designLogoFile: document.getElementById("design-logo-file"),
    designBannerPreview: document.getElementById("design-banner-preview"),
    designBannerFile: document.getElementById("design-banner-file"),
    designStoreName: document.getElementById("design-store-name"),
    designStoreTagline: document.getElementById("design-store-tagline"),
    designFontSelect: document.getElementById("design-font-select"),
    designPrimaryColor: document.getElementById("design-primary-color"),
    designColorPresets: document.getElementById("design-color-presets"),
    designWaNumber: document.getElementById("design-wa-number"),
    designWaHours: document.getElementById("design-wa-hours"),
    designResetBtn: document.getElementById("design-reset-btn"),
    kpiTotalRevenue: document.getElementById("kpi-total-revenue"),
    kpiTotalSales: document.getElementById("kpi-total-sales"),
    kpiAvgTicket: document.getElementById("kpi-avg-ticket"),
    kpiTotalClients: document.getElementById("kpi-total-clients"),
    toggleManualSaleBtn: document.getElementById("toggle-manual-sale-btn"),
    manualSaleForm: document.getElementById("manual-sale-form"),
    cancelManualSaleBtn: document.getElementById("cancel-manual-sale-btn"),
    saleClientName: document.getElementById("sale-client-name"),
    saleAmount: document.getElementById("sale-amount"),
    saleItemsDesc: document.getElementById("sale-items-desc"),
    saleCategory: document.getElementById("sale-category"),
    saleStatus: document.getElementById("sale-status"),
    adminSalesList: document.getElementById("admin-sales-list"),
    adminClientsSearch: document.getElementById("admin-clients-search"),
    adminNewClientBtn: document.getElementById("admin-new-client-btn"),
    cliStatTotal: document.getElementById("cli-stat-total"),
    cliStatGreen: document.getElementById("cli-stat-green"),
    cliStatYellow: document.getElementById("cli-stat-yellow"),
    cliStatRed: document.getElementById("cli-stat-red"),
    trafficFilterGroup: document.getElementById("traffic-filter-group"),
    adminClientsList: document.getElementById("admin-clients-list"),
    adminClientEditForm: document.getElementById("admin-client-edit-form"),
    adminClientFormTitle: document.getElementById("admin-client-form-title"),
    cancelClientEditBtn: document.getElementById("cancel-client-edit-btn"),
    admCliName: document.getElementById("adm-cli-name"),
    admCliLocation: document.getElementById("adm-cli-location"),
    admCliShippingBox: document.getElementById("adm-cli-shipping-box"),
    admCliState: document.getElementById("adm-cli-state"),
    admCliCity: document.getElementById("adm-cli-city"),
    admCliPostal: document.getElementById("adm-cli-postal"),
    admCliColonia: document.getElementById("adm-cli-colonia"),
    admCliStreet: document.getElementById("adm-cli-street"),
    admCliInterior: document.getElementById("adm-cli-interior"),
    admCliRef: document.getElementById("adm-cli-ref"),
    admCliPhone: document.getElementById("adm-cli-phone"),
    admCliEmail: document.getElementById("adm-cli-email"),
    admCliTraffic: document.getElementById("adm-cli-traffic"),
    admCliNote: document.getElementById("adm-cli-note"),
    admCliDeleteBtn: document.getElementById("adm-cli-delete-btn"),
    admCliSaveBtn: document.getElementById("adm-cli-save-btn"),

    adminEditorModal: document.getElementById("admin-editor-modal"),
    closeAdminEditorBtn: document.getElementById("close-admin-editor-btn"),
    adminEditorTitle: document.getElementById("admin-editor-title"),
    adminProductForm: document.getElementById("admin-product-form"),
    adminImgPreview: document.getElementById("admin-img-preview"),
    adminImgFile: document.getElementById("admin-img-file"),
    adminImgUrl: document.getElementById("admin-img-url"),
    adminProdTitle: document.getElementById("admin-prod-title"),
    adminProdCategory: document.getElementById("admin-prod-category"),
    adminProdSku: document.getElementById("admin-prod-sku"),
    adminProdPrice: document.getElementById("admin-prod-price"),
    adminProdStock: document.getElementById("admin-prod-stock"),
    adminProdColors: document.getElementById("admin-prod-colors"),
    adminProdDesc: document.getElementById("admin-prod-desc"),
    adminDeleteProductBtn: document.getElementById("admin-delete-product-btn"),

    // Calificaciones y recomendaciones (botón ★ arriba + modal)
    openReviewsBtn: document.getElementById("open-reviews-btn"),
    navReviewsScore: document.getElementById("nav-reviews-score"),
    reviewsModal: document.getElementById("reviews-modal"),
    closeReviewsModalBtn: document.getElementById("close-reviews-modal-btn"),
    reviewsAvgScore: document.getElementById("reviews-avg-score"),
    reviewsAvgStars: document.getElementById("reviews-avg-stars"),
    reviewsTotalCount: document.getElementById("reviews-total-count"),
    reviewsRatingBars: document.getElementById("reviews-rating-bars"),
    reviewsList: document.getElementById("reviews-list"),
    reviewForm: document.getElementById("review-form"),
    starPicker: document.getElementById("star-picker"),
    starPickerLabel: document.getElementById("star-picker-label"),
    reviewAuthor: document.getElementById("review-author"),
    reviewComment: document.getElementById("review-comment"),

    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  /* ==========================================================================
     UTILIDADES
     ========================================================================== */

  function formatPrice(amount) {
    return (
      STORE_CONFIG.currencySymbol +
      Number(amount).toLocaleString("es-MX", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  }

  function getCategoryLabel(categoryId) {
    const found = CATEGORIES.find((c) => c.id === categoryId);
    return found ? found.label : categoryId;
  }

  function getProductById(productId) {
    return catalogProducts.find((p) => p.id === productId);
  }

  function loadCatalogProducts() {
    const base = Array.isArray(PRODUCTS) ? PRODUCTS.map((p) => ({ ...p })) : [];
    try {
      const raw = localStorage.getItem(CATALOG_OVERRIDES_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return base;

      const deletedIds = new Set(Array.isArray(saved.deleted) ? saved.deleted : []);
      const editedMap = saved.edited && typeof saved.edited === "object" ? saved.edited : {};
      const addedList = Array.isArray(saved.added) ? saved.added : [];

      const merged = base
        .filter((p) => !deletedIds.has(p.id))
        .map((p) => (editedMap[p.id] ? { ...p, ...editedMap[p.id] } : p));

      return [...addedList, ...merged];
    } catch {
      return base;
    }
  }

  function persistCatalogOverrides(mutator) {
    let data = { added: [], edited: {}, deleted: [] };
    try {
      const raw = localStorage.getItem(CATALOG_OVERRIDES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        data = {
          added: Array.isArray(parsed.added) ? parsed.added : [],
          edited: parsed.edited && typeof parsed.edited === "object" ? parsed.edited : {},
          deleted: Array.isArray(parsed.deleted) ? parsed.deleted : []
        };
      }
    } catch {
      // Usa estructura limpia
    }

    mutator(data);

    try {
      localStorage.setItem(CATALOG_OVERRIDES_KEY, JSON.stringify(data));
      catalogProducts = loadCatalogProducts();
      return true;
    } catch {
      showToast("Espacio lleno en navegador. Usa 'Descargar products.js' para guardar.");
      return false;
    }
  }

  function buildWhatsAppUrl(message) {
    const cleanPhone = String(STORE_CONFIG.whatsappNumber).replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  function loadClients() {
    try {
      const raw = localStorage.getItem(CLIENTS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistClients() {
    try {
      localStorage.setItem(CLIENTS_STORAGE_KEY, JSON.stringify(state.clients));
    } catch {
      // Ignora
    }
  }

  function loadQuestions() {
    const defaults = [
      {
        id: "q-1",
        author: "Lupita S.",
        contact: "",
        question: "¿Hacen envíos a otros estados fuera de Tlaxcala y Puebla?",
        answer: "¡Sí! Al crear tu cuenta elige 'República Mexicana' y llena tu dirección; enviamos a todo México.",
        date: "2026-12-05T17:00:00.000Z"
      }
    ];
    try {
      const raw = localStorage.getItem(QUESTIONS_STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : defaults;
    } catch {
      return defaults;
    }
  }

  function persistQuestions() {
    try {
      localStorage.setItem(QUESTIONS_STORAGE_KEY, JSON.stringify(state.questions));
    } catch {
      // Ignora
    }
  }

  function loadAdminConfig() {
    const defaults = {
      adminPin: String(STORE_CONFIG.adminPin || "2946"),
      advisorName: STORE_CONFIG.advisorName || "Emanuel",
      hideOutOfStock: false,
      enableExitSurvey: true
    };
    try {
      const raw = localStorage.getItem(ADMIN_CONFIG_STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        adminPin: parsed.adminPin ? String(parsed.adminPin) : defaults.adminPin,
        advisorName: parsed.advisorName || defaults.advisorName,
        hideOutOfStock: Boolean(parsed.hideOutOfStock),
        enableExitSurvey: parsed.enableExitSurvey !== false
      };
    } catch {
      return defaults;
    }
  }

  function persistAdminConfig() {
    try {
      localStorage.setItem(ADMIN_CONFIG_STORAGE_KEY, JSON.stringify(state.adminConfig));
    } catch {
      // Ignora
    }
  }

  function loadReviews() {
    const defaults = [
      {
        id: "rev-1",
        author: "Fernanda G.",
        rating: 5,
        comment: "Me encantaron los peluches y los squishy, llegaron súper bien empacados y la entrega en Huamantla fue muy puntual.",
        date: "2026-12-01T18:00:00.000Z"
      },
      {
        id: "rev-2",
        author: "Andrea M.",
        rating: 5,
        comment: "Excelente atención por WhatsApp y muy buenos precios. Mis hijos amaron los armables de Minecraft.",
        date: "2026-12-04T15:30:00.000Z"
      },
      {
        id: "rev-3",
        author: "Paola R.",
        rating: 5,
        comment: "Todo tal cual las fotos, súper recomendado para regalos y detalles bonitos.",
        date: "2026-12-06T20:10:00.000Z"
      }
    ];
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaults;
    } catch {
      return defaults;
    }
  }

  function persistReviews() {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(state.reviews));
    } catch {
      // Ignora
    }
  }

  function loadSurveyVotes() {
    const empty = { amigos: 0, familia: 0, facebook: 0, instagram: 0, tiktok: 0 };
    try {
      const raw = localStorage.getItem(SURVEY_STORAGE_KEY);
      if (!raw) return empty;
      const parsed = JSON.parse(raw);
      return {
        amigos: Number(parsed.amigos) || 0,
        familia: Number(parsed.familia) || 0,
        facebook: Number(parsed.facebook) || 0,
        instagram: Number(parsed.instagram) || 0,
        tiktok: Number(parsed.tiktok) || 0
      };
    } catch {
      return empty;
    }
  }

  function persistSurveyVotes() {
    try {
      localStorage.setItem(SURVEY_STORAGE_KEY, JSON.stringify(state.surveyVotes));
    } catch {
      // Ignora
    }
  }

  function loadSales() {
    try {
      const raw = localStorage.getItem(SALES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistSales() {
    try {
      localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(state.sales));
    } catch {
      // Ignora
    }
  }

  function upsertClientDirectory(accountObj) {
    if (!accountObj || !accountObj.fullName) return null;
    const normEmail = (accountObj.email || "").trim().toLowerCase();
    const normPhone = (accountObj.phone || "").replace(/\D/g, "");

    let existing = state.clients.find(
      (c) =>
        (accountObj.clientId && c.id === accountObj.clientId) ||
        (normEmail && (c.email || "").toLowerCase() === normEmail) ||
        (normPhone && (c.phone || "").replace(/\D/g, "") === normPhone)
    );

    if (existing) {
      existing.fullName = accountObj.fullName;
      existing.location = accountObj.location;
      existing.phone = accountObj.phone;
      existing.email = accountObj.email;
      existing.shipping = accountObj.shipping || null;
      existing.updatedAt = new Date().toISOString();
    } else {
      existing = {
        id: accountObj.clientId || `cli-${Date.now()}`,
        fullName: accountObj.fullName,
        location: accountObj.location,
        phone: accountObj.phone,
        email: accountObj.email,
        shipping: accountObj.shipping || null,
        trafficLight: "green", // Semáforo privado (solo visible/editable por la admin)
        privateNote: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      state.clients.unshift(existing);
    }

    persistClients();
    return existing.id;
  }

  function loadAccount() {
    try {
      const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.fullName ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveAccount(accountObj) {
    state.account = accountObj;
    try {
      if (accountObj) {
        localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(accountObj));
      } else {
        localStorage.removeItem(ACCOUNT_STORAGE_KEY);
      }
    } catch {
      // Ignora si el almacenamiento está deshabilitado
    }
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignora si el almacenamiento está deshabilitado
    }
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /* ==========================================================================
     INICIALIZACIÓN DE MARCA Y FOOTER
     ========================================================================== */

  function loadThemeOverrides() {
    try {
      const raw = localStorage.getItem(THEME_OVERRIDES_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function applyDesignSettings(custom) {
    if (!custom || typeof custom !== "object") return;
    if (custom.name) STORE_CONFIG.name = custom.name;
    if (typeof custom.tagline === "string") STORE_CONFIG.tagline = custom.tagline;
    if (custom.whatsappNumber) {
      STORE_CONFIG.whatsappNumber = custom.whatsappNumber;
      const digits = custom.whatsappNumber.replace(/\D/g, "");
      if (digits.length >= 10) {
        const last10 = digits.slice(-10);
        const cc = digits.slice(0, digits.length - 10) || "52";
        STORE_CONFIG.whatsappDisplay = `+${cc} ${last10.slice(0, 3)} ${last10.slice(3, 6)} ${last10.slice(6)}`;
      }
    }
    if (typeof custom.whatsappHours === "string") STORE_CONFIG.whatsappHours = custom.whatsappHours;
    if (custom.social) {
      STORE_CONFIG.social = { ...STORE_CONFIG.social, ...custom.social };
    }
    if (custom.logo) {
      STORE_CONFIG.logo = custom.logo;
      if (els.storeLogoImg) els.storeLogoImg.src = custom.logo;
      if (els.footerLogoImg) els.footerLogoImg.src = custom.logo;
      if (els.welcomeBgLogoImg) els.welcomeBgLogoImg.src = custom.logo;
      if (els.welcomeEmblemImg) els.welcomeEmblemImg.src = custom.logo;
    }
    if (custom.banner) {
      STORE_CONFIG.banner = custom.banner;
      if (els.storeBannerImg) els.storeBannerImg.src = custom.banner;
    }
    if (custom.displayFont) {
      STORE_CONFIG.displayFont = custom.displayFont;
      document.documentElement.style.setProperty(
        "--font-display",
        `"${custom.displayFont}", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
      );
    }
    if (custom.primaryColor) {
      STORE_CONFIG.primaryColor = custom.primaryColor;
      document.documentElement.style.setProperty("--color-primary", custom.primaryColor);
      document.documentElement.style.setProperty("--color-primary-hover", custom.primaryColor);
    }
  }

  function applyStoreConfig() {
    const savedTheme = loadThemeOverrides();
    if (savedTheme) {
      applyDesignSettings(savedTheme);
    } else if (STORE_CONFIG.logo || STORE_CONFIG.banner || STORE_CONFIG.displayFont || STORE_CONFIG.primaryColor) {
      applyDesignSettings(STORE_CONFIG);
    }

    document.title = `${STORE_CONFIG.name} — Catálogo`;
    els.storeName.textContent = STORE_CONFIG.name;
    if (els.welcomeStoreName) els.welcomeStoreName.textContent = STORE_CONFIG.name;
    els.storeTagline.textContent = STORE_CONFIG.tagline;
    els.footerStoreName.textContent = STORE_CONFIG.name;
    els.footerCopyName.textContent = STORE_CONFIG.name;
    els.modalCurrency.textContent = STORE_CONFIG.currency;
    els.currentYear.textContent = new Date().getFullYear();

    // Aplica configuración privada de administrador (asesor y PIN)
    if (state.adminConfig) {
      STORE_CONFIG.adminPin = state.adminConfig.adminPin;
      STORE_CONFIG.advisorName = state.adminConfig.advisorName;
    }

    // WhatsApp en Footer
    const advisor = STORE_CONFIG.advisorName || "Emanuel";
    const advisorEl = document.getElementById("footer-advisor-name");
    if (advisorEl) advisorEl.textContent = advisor;

    els.footerWhatsappLink.href = buildWhatsAppUrl(
      `¡Hola ${advisor}! Vi el catálogo web de ${STORE_CONFIG.name} y me gustaría recibir más información.`
    );
    els.footerWhatsappDisplay.textContent = STORE_CONFIG.whatsappDisplay;
    if (els.footerWhatsappHours && STORE_CONFIG.whatsappHours) {
      els.footerWhatsappHours.textContent = STORE_CONFIG.whatsappHours;
    }

    // Selector de puntos de entrega dentro de "Tu cuenta"
    renderDeliveryLocations();
  }

  function renderDeliveryLocations() {
    if (typeof DELIVERY_LOCATIONS === "undefined" || !els.regLocation) return;
    if (els.regLocation.tagName !== "SELECT") return;

    let html = `<option value="">Selecciona tu lugar de entrega...</option>`;

    // Opciones fijas hasta arriba (ej. "Envío")
    if (Array.isArray(DELIVERY_LOCATIONS.fixedTop)) {
      html += DELIVERY_LOCATIONS.fixedTop
        .map((place) => `<option value="${escapeHtml(place)}">${escapeHtml(place)}</option>`)
        .join("");
    }

    // Zonas (Norte, Sur, Este, Oeste) con lugares en orden alfabético de México
    if (Array.isArray(DELIVERY_LOCATIONS.zones)) {
      html += DELIVERY_LOCATIONS.zones
        .map((zone) => {
          const sortedPlaces = [...zone.places].sort((a, b) => a.localeCompare(b, "es-MX"));
          const options = sortedPlaces
            .map((place) => `<option value="${escapeHtml(place)}">${escapeHtml(place)}</option>`)
            .join("");
          return `<optgroup label="${escapeHtml(zone.label)}">${options}</optgroup>`;
        })
        .join("");
    }

    els.regLocation.innerHTML = html;
    if (els.admCliLocation) {
      els.admCliLocation.innerHTML = html;
    }

    // Puebla el selector de los 32 estados de México
    if (typeof MEXICO_STATES !== "undefined" && Array.isArray(MEXICO_STATES)) {
      const statesHtml =
        `<option value="">Selecciona tu estado...</option>` +
        MEXICO_STATES.map(
          (st) => `<option value="${escapeHtml(st)}">${escapeHtml(st)}</option>`
        ).join("");
      if (els.regState) els.regState.innerHTML = statesHtml;
      if (els.admCliState) els.admCliState.innerHTML = statesHtml;
    }
  }

  function isNationalShipping(locationValue) {
    return locationValue === "República Mexicana";
  }

  function toggleMexicoShippingFields() {
    if (!els.mexicoShippingFields || !els.regLocation) return;
    const show = isNationalShipping(els.regLocation.value);
    els.mexicoShippingFields.hidden = !show;
    if (!show) {
      clearShippingErrors();
    }
  }

  function formatShippingSummary(shipping) {
    if (!shipping) return "";
    const streetPart = shipping.interior
      ? `${shipping.street}, Int. ${shipping.interior}`
      : shipping.street;
    return `${streetPart}, Col. ${shipping.colonia}, C.P. ${shipping.postalCode}, ${shipping.city}, ${shipping.state}, ${shipping.country}. Ref: ${shipping.reference}`;
  }

  /* ==========================================================================
     CATEGORÍAS
     ========================================================================== */

  function getVisibleCatalogProducts() {
    if (!state.isAdmin && state.adminConfig && state.adminConfig.hideOutOfStock) {
      return catalogProducts.filter((p) => typeof p.stock !== "number" || p.stock > 0);
    }
    return catalogProducts;
  }

  function countByCategory(categoryId) {
    const visible = getVisibleCatalogProducts();
    if (categoryId === "todo") return visible.length;
    return visible.filter((p) => p.category === categoryId).length;
  }

  function renderCategories() {
    const activeCat =
      CATEGORIES.find((c) => c.id === state.activeCategory) || CATEGORIES[0];

    if (els.sectionCurrentName) {
      els.sectionCurrentName.textContent = activeCat.label;
    }
    if (els.sectionCurrentCount) {
      els.sectionCurrentCount.textContent = String(countByCategory(activeCat.id));
    }

    if (els.sectionDots) {
      els.sectionDots.innerHTML = CATEGORIES.map(
        (cat) =>
          `<span class="section-dot${cat.id === state.activeCategory ? " is-active" : ""}"></span>`
      ).join("");
    }

    if (els.footerCategoryLinks) {
      els.footerCategoryLinks.innerHTML = "";
      CATEGORIES.forEach((cat) => {
        const li = document.createElement("li");
        const footerBtn = document.createElement("button");
        footerBtn.type = "button";
        footerBtn.textContent = cat.label;
        footerBtn.addEventListener("click", () => {
          selectCategory(cat.id);
          document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
        });
        li.appendChild(footerBtn);
        els.footerCategoryLinks.appendChild(li);
      });
    }
  }

  function stepCategory(delta) {
    const idx = CATEGORIES.findIndex((c) => c.id === state.activeCategory);
    const currentIdx = idx >= 0 ? idx : 0;
    const nextIdx = (currentIdx + delta + CATEGORIES.length) % CATEGORIES.length;
    selectCategory(CATEGORIES[nextIdx].id);
  }

  function selectCategory(categoryId) {
    state.activeCategory = categoryId;
    renderCategories();
    renderProducts();
  }

  /* ==========================================================================
     TARJETAS DE PRODUCTOS (CATÁLOGO)
     ========================================================================== */

  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();

    let list = getVisibleCatalogProducts().filter((product) => {
      const matchesCat =
        state.activeCategory === "todo" || product.category === state.activeCategory;
      if (!matchesCat) return false;

      if (!query) return true;
      const colorNames = product.colors.map((c) => c.name.toLowerCase()).join(" ");
      return (
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        getCategoryLabel(product.category).toLowerCase().includes(query) ||
        colorNames.includes(query)
      );
    });

    switch (state.sortBy) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        list = [...list].sort((a, b) => a.title.localeCompare(b.title, "es"));
        break;
      default:
        break;
    }

    return list;
  }

  function renderProducts() {
    const items = getFilteredProducts();
    const catLabel = getCategoryLabel(state.activeCategory);

    els.activeCategoryTitle.textContent =
      state.activeCategory === "todo" ? "Todo el catálogo" : catLabel;
    els.resultsCount.textContent =
      items.length === 1 ? "1 producto" : `${items.length} productos`;

    els.productGrid.innerHTML = "";

    if (items.length === 0) {
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;

    items.forEach((product, idx) => {
      const selectedColorIdx = state.selectedColors[product.id] ?? 0;
      const activeColor = product.colors[selectedColorIdx] || product.colors[0];

      const card = document.createElement("article");
      card.className = "product-card";
      card.style.animationDelay = `${Math.min(idx * 35, 240)}ms`;

      const swatchesHtml = product.colors
        .map(
          (color, cIdx) => `
            <button
              type="button"
              class="color-swatch${cIdx === selectedColorIdx ? " is-selected" : ""}"
              style="background-color: ${escapeHtml(color.hex)};"
              title="${escapeHtml(color.name)}"
              aria-label="Color ${escapeHtml(color.name)}"
              aria-pressed="${cIdx === selectedColorIdx}"
              data-product-id="${escapeHtml(product.id)}"
              data-color-index="${cIdx}"
            ></button>
          `
        )
        .join("");

      const isOutOfStock = typeof product.stock === "number" && product.stock <= 0;

      card.innerHTML = `
        <div class="card-media">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.title)}"
            loading="lazy"
          />
          <span class="card-category-tag">${escapeHtml(getCategoryLabel(product.category))}</span>
          ${product.badge ? `<span class="card-badge${isOutOfStock ? " is-out" : ""}">${escapeHtml(product.badge)}</span>` : ""}
          ${
            state.isAdmin
              ? `<button type="button" class="card-admin-edit-btn" data-edit-product="${escapeHtml(product.id)}" aria-label="Editar ${escapeHtml(product.title)}">✎ Editar / Foto</button>`
              : ""
          }
          <span class="card-preview-hint">Ver tarjeta completa</span>
        </div>

        <div class="card-body">
          <h3 class="card-title">
            <button type="button" class="card-title-btn" aria-label="Ver detalles de ${escapeHtml(product.title)}">
              ${escapeHtml(product.title)}
            </button>
          </h3>

          <div class="card-colors">
            <div class="swatches-group" role="group" aria-label="Colores disponibles">
              ${swatchesHtml}
            </div>
            <span class="card-color-name" data-color-label="${escapeHtml(product.id)}">
              ${escapeHtml(activeColor.name)}
            </span>
          </div>

          <div class="card-footer">
            <div class="card-price-block">
              <span class="card-price-label">Precio</span>
              <span class="card-price">${formatPrice(product.price)}</span>
            </div>

            <button
              type="button"
              class="card-cart-btn"
              data-add-cart="${escapeHtml(product.id)}"
              ${isOutOfStock ? "disabled" : ""}
              aria-label="${isOutOfStock ? `${escapeHtml(product.title)} agotado` : `Agregar ${escapeHtml(product.title)} al carrito`}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span>${isOutOfStock ? "Agotado" : "Agregar"}</span>
            </button>
          </div>
        </div>
      `;

      // Al dar clic en un color, selecciona el color sin abrir el modal
      card.querySelectorAll(".color-swatch").forEach((swatch) => {
        swatch.addEventListener("click", (event) => {
          event.stopPropagation();
          const cIdx = Number(swatch.dataset.colorIndex);
          state.selectedColors[product.id] = cIdx;

          card.querySelectorAll(".color-swatch").forEach((s, i) => {
            s.classList.toggle("is-selected", i === cIdx);
            s.setAttribute("aria-pressed", String(i === cIdx));
          });

          const labelEl = card.querySelector(`[data-color-label="${product.id}"]`);
          if (labelEl) {
            labelEl.textContent = product.colors[cIdx].name;
          }
        });
      });

      // Al dar clic en el botón de carrito, agrega directo sin abrir el modal
      const addBtn = card.querySelector(".card-cart-btn");
      addBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        const cIdx = state.selectedColors[product.id] ?? 0;
        addToCart(product.id, cIdx, 1);

        // Feedback visual momentáneo en el botón
        const labelSpan = addBtn.querySelector("span");
        addBtn.classList.add("is-added");
        if (labelSpan) labelSpan.textContent = "¡Agregado!";
        setTimeout(() => {
          addBtn.classList.remove("is-added");
          if (labelSpan) labelSpan.textContent = "Agregar";
        }, 950);
      });

      // Botón privado de edición (solo existe en Modo Administradora)
      const adminEditBtn = card.querySelector(".card-admin-edit-btn");
      if (adminEditBtn) {
        adminEditBtn.addEventListener("click", (event) => {
          event.stopPropagation();
          openAdminProductEditor(product.id);
        });
      }

      // Al dar clic en la tarjeta o en el botón del título, se despliega la tarjeta completa
      card.addEventListener("click", () => openProductModal(product.id));
      const titleBtn = card.querySelector(".card-title-btn");
      if (titleBtn) {
        titleBtn.addEventListener("click", (event) => {
          event.stopPropagation();
          openProductModal(product.id);
        });
      }

      els.productGrid.appendChild(card);
    });
  }

  /* ==========================================================================
     MODAL DE TARJETA COMPLETA CON DESCRIPCIÓN
     ========================================================================== */

  function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    state.modalProductId = productId;
    state.modalColorIndex = state.selectedColors[productId] ?? 0;
    state.modalQty = 1;

    els.modalImage.src = product.image;
    els.modalImage.alt = product.title;
    els.modalCategory.textContent = getCategoryLabel(product.category);

    if (product.badge) {
      els.modalBadge.textContent = product.badge;
      els.modalBadge.hidden = false;
    } else {
      els.modalBadge.hidden = true;
    }

    els.modalSku.textContent = product.sku;

    const isOutOfStock = typeof product.stock === "number" && product.stock <= 0;
    if (els.modalStock) {
      els.modalStock.classList.toggle("is-out", isOutOfStock);
      els.modalStock.innerHTML = isOutOfStock
        ? `<span class="stock-dot" aria-hidden="true"></span>Agotado temporalmente`
        : `<span class="stock-dot" aria-hidden="true"></span>Disponible (${product.stock} pzas)`;
    }
    els.modalAddToCartBtn.disabled = isOutOfStock;
    if (els.modalAdminEditBtn) {
      els.modalAdminEditBtn.hidden = !state.isAdmin;
    }

    els.modalTitle.textContent = product.title;
    els.modalPrice.textContent = formatPrice(product.price);
    els.modalDescription.textContent = product.description;

    // Especificaciones
    els.modalSpecs.innerHTML = (product.specs || [])
      .map(
        (spec) => `
          <li>
            <span>${escapeHtml(spec.label)}</span>
            <strong>${escapeHtml(spec.value)}</strong>
          </li>
        `
      )
      .join("");

    renderModalColors(product);
    updateModalQtyAndLinks(product);

    els.modal.hidden = false;
    document.body.style.overflow = "hidden";
    els.closeModalBtn.focus();
  }

  function renderModalColors(product) {
    els.modalColorSwatches.innerHTML = "";
    const activeColor = product.colors[state.modalColorIndex] || product.colors[0];
    els.modalSelectedColorName.textContent = activeColor.name;

    product.colors.forEach((color, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `color-swatch${idx === state.modalColorIndex ? " is-selected" : ""}`;
      btn.style.backgroundColor = color.hex;
      btn.title = color.name;
      btn.setAttribute("aria-label", `Elegir color ${color.name}`);
      btn.setAttribute("aria-pressed", String(idx === state.modalColorIndex));

      btn.addEventListener("click", () => {
        state.modalColorIndex = idx;
        state.selectedColors[product.id] = idx;
        renderModalColors(product);
        updateModalQtyAndLinks(product);
        // Sincroniza visualmente la tarjeta del grid
        renderProducts();
      });

      els.modalColorSwatches.appendChild(btn);
    });
  }

  function updateModalQtyAndLinks(product) {
    els.modalQtyValue.textContent = String(state.modalQty);
    const activeColor = product.colors[state.modalColorIndex] || product.colors[0];
    const advisor = STORE_CONFIG.advisorName || "Emanuel";
    const message = `¡Hola ${advisor}! Me interesa este producto de ${STORE_CONFIG.name}:\n• ${product.title} (${product.sku})\n• Color: ${activeColor.name}\n• Cantidad: ${state.modalQty}\n• Precio unitario: ${formatPrice(product.price)} ${STORE_CONFIG.currency}\n¿Está disponible?`;
    els.modalWhatsappBtn.href = buildWhatsAppUrl(message);
  }

  function closeProductModal() {
    els.modal.hidden = true;
    state.modalProductId = null;
    if (!els.cartDrawer.classList.contains("is-open")) {
      document.body.style.overflow = "";
    }
  }

  /* ==========================================================================
     CARRITO DE COMPRAS
     ========================================================================== */

  function addToCart(productId, colorIndex, qty) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = state.cart.find(
      (item) => item.productId === productId && item.colorIndex === colorIndex
    );

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ productId, colorIndex, qty });
    }

    saveCart();
    renderCart();

    // Animación sutil del contador
    els.cartCount.classList.remove("bump");
    void els.cartCount.offsetWidth;
    els.cartCount.classList.add("bump");
    setTimeout(() => els.cartCount.classList.remove("bump"), 250);

    const colorName = product.colors[colorIndex]?.name || "";
    showToast(`Agregado: ${product.title}${colorName ? ` (${colorName})` : ""}`);
  }

  function updateCartItemQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
    }

    saveCart();
    renderCart();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function clearCart() {
    state.cart = [];
    saveCart();
    renderCart();
    showToast("Carrito vaciado");
  }

  function renderCart() {
    // Limpia entradas inválidas si se borraron productos de products.js
    state.cart = state.cart.filter((item) => Boolean(getProductById(item.productId)));

    const totalUnits = state.cart.reduce((sum, item) => sum + item.qty, 0);
    els.cartCount.textContent = String(totalUnits);
    els.cartItemsSummary.textContent =
      totalUnits === 1 ? "1 artículo seleccionado" : `${totalUnits} artículos seleccionados`;

    let totalPrice = 0;

    if (state.cart.length === 0) {
      els.cartItemsList.innerHTML = `
        <div class="cart-empty">
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <h3>Tu carrito está vacío</h3>
          <p>Agrega tus productos favoritos desde el catálogo para armar tu pedido.</p>
        </div>
      `;
      els.cartTotalPrice.textContent = formatPrice(0);
      els.checkoutWhatsappBtn.disabled = true;
      els.checkoutBtnLabel.textContent = "Enviar pedido por WhatsApp";
      els.clearCartBtn.hidden = true;
      els.cartAccountBox.hidden = true;
      return;
    }

    els.cartItemsList.innerHTML = "";

    state.cart.forEach((item, idx) => {
      const product = getProductById(item.productId);
      const color = product.colors[item.colorIndex] || product.colors[0];
      const lineTotal = product.price * item.qty;
      totalPrice += lineTotal;

      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" class="cart-item-img" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <h4 class="cart-item-title">${escapeHtml(product.title)}</h4>
            <button type="button" class="cart-remove-btn" aria-label="Quitar producto">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <span class="cart-item-color">
            <span class="cart-color-dot" style="background-color: ${escapeHtml(color.hex)};"></span>
            ${escapeHtml(color.name)}
          </span>
          <div class="cart-item-bottom">
            <span class="cart-item-price">${formatPrice(lineTotal)}</span>
            <div class="cart-mini-qty">
              <button type="button" class="mini-minus" aria-label="Restar uno">−</button>
              <span>${item.qty}</span>
              <button type="button" class="mini-plus" aria-label="Sumar uno">+</button>
            </div>
          </div>
        </div>
      `;

      row.querySelector(".cart-remove-btn").addEventListener("click", () => removeCartItem(idx));
      row.querySelector(".mini-minus").addEventListener("click", () => updateCartItemQty(idx, -1));
      row.querySelector(".mini-plus").addEventListener("click", () => updateCartItemQty(idx, 1));

      els.cartItemsList.appendChild(row);
    });

    els.cartTotalPrice.textContent = `${formatPrice(totalPrice)} ${STORE_CONFIG.currency}`;
    els.checkoutWhatsappBtn.disabled = false;
    els.clearCartBtn.hidden = false;
    updateCartAccountBox();
  }

  function updateCartAccountBox() {
    if (state.cart.length === 0) {
      els.cartAccountBox.hidden = true;
      return;
    }

    els.cartAccountBox.hidden = false;

    if (state.account) {
      els.cartAccountPending.hidden = true;
      els.cartAccountReady.hidden = false;
      els.cartAccountName.textContent = state.account.fullName;
      const locDisplay =
        isNationalShipping(state.account.location) && state.account.shipping
          ? `${state.account.shipping.city}, ${state.account.shipping.state}`
          : state.account.location;
      els.cartAccountMeta.textContent = `${locDisplay} · ${state.account.phone}`;
      els.checkoutBtnLabel.textContent = "Enviar pedido por WhatsApp";
    } else {
      els.cartAccountPending.hidden = false;
      els.cartAccountReady.hidden = true;
      els.checkoutBtnLabel.textContent = "Crear cuenta y enviar pedido";
    }
  }

  function openCartDrawer() {
    els.cartBackdrop.hidden = false;
    els.cartDrawer.classList.add("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "false");
    els.openCartBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    els.closeCartBtn.focus();
  }

  function closeCartDrawer() {
    els.cartBackdrop.hidden = true;
    els.cartDrawer.classList.remove("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "true");
    els.openCartBtn.setAttribute("aria-expanded", "false");
    if (els.modal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function sendCartToWhatsApp() {
    if (state.cart.length === 0) return;

    // Antes de cobrar / enviar pedido, requiere haber creado su cuenta
    if (!state.account) {
      openAccountModal({ fromCart: true, mode: "create" });
      return;
    }

    let total = 0;
    const lines = state.cart.map((item) => {
      const product = getProductById(item.productId);
      const color = product.colors[item.colorIndex] || product.colors[0];
      const subtotal = product.price * item.qty;
      total += subtotal;
      return `• ${item.qty}x ${product.title} (Color: ${color.name}) — ${formatPrice(subtotal)}`;
    });

    let shippingBlock = "";
    if (isNationalShipping(state.account.location) && state.account.shipping) {
      const s = state.account.shipping;
      shippingBlock =
        `\nDirección de envío (Exclusivo México):\n` +
        `• Calle y número: ${s.street}\n` +
        (s.interior ? `• Número interior: ${s.interior}\n` : "") +
        `• Colonia: ${s.colonia}\n` +
        `• Código postal: ${s.postalCode}\n` +
        `• Ciudad: ${s.city}\n` +
        `• Estado: ${s.state}\n` +
        `• Referencia: ${s.reference}\n`;
    }

    const advisor = STORE_CONFIG.advisorName || "Emanuel";
    const message =
      `Hola ${advisor}, buenas tardes.\n` +
      `Nombre: ${state.account.fullName}\n` +
      `Lugar: ${state.account.location}\n` +
      `Teléfono: ${state.account.phone}\n` +
      `Correo: ${state.account.email}\n` +
      shippingBlock +
      `\nProductos:\n` +
      lines.join("\n") +
      `\n\nTotal: ${formatPrice(total)} ${STORE_CONFIG.currency}`;

    // Desglose por sección/categoría para la gráfica "¿Qué sección vende más?"
    const categoryBreakdown = {};
    state.cart.forEach((item) => {
      const p = getProductById(item.productId);
      if (!p) return;
      const cat = p.category || "juguetes";
      if (!categoryBreakdown[cat]) {
        categoryBreakdown[cat] = { qty: 0, revenue: 0 };
      }
      categoryBreakdown[cat].qty += item.qty;
      categoryBreakdown[cat].revenue += Math.round(p.price * item.qty * 100) / 100;
    });

    // Registra automáticamente el pedido en el historial privado de ventas
    state.sales.unshift({
      id: `vta-${Date.now()}`,
      date: new Date().toISOString(),
      clientId: state.account.clientId || null,
      clientName: state.account.fullName,
      clientPhone: state.account.phone,
      location: state.account.location,
      itemsSummary: state.cart
        .map((item) => {
          const p = getProductById(item.productId);
          return p ? `${item.qty}x ${p.title}` : "";
        })
        .filter(Boolean)
        .join(", "),
      categoryBreakdown,
      total: Math.round(total * 100) / 100,
      status: "Pendiente"
    });
    persistSales();

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  /* ==========================================================================
     TU CUENTA Y REGISTRO (Solo 4 datos — desde "Tu cuenta" o desde el carrito)
     ========================================================================== */

  function syncAccountUI() {
    if (state.account) {
      const firstName = state.account.fullName.split(" ")[0];
      els.accountBtnLabel.textContent = firstName;
      els.openAccountBtn.classList.add("is-logged-in");
      els.openAccountBtn.setAttribute("aria-label", `Tu cuenta (${state.account.fullName})`);
    } else {
      els.accountBtnLabel.textContent = "Tu cuenta";
      els.openAccountBtn.classList.remove("is-logged-in");
      els.openAccountBtn.setAttribute("aria-label", "Abrir tu cuenta");
    }
    updateCartAccountBox();
  }

  function clearShippingErrors() {
    [
      [els.regState, "err-reg-state"],
      [els.regCity, "err-reg-city"],
      [els.regPostal, "err-reg-postal"],
      [els.regStreet, "err-reg-street"],
      [els.regColonia, "err-reg-colonia"],
      [els.regReference, "err-reg-reference"]
    ].forEach(([inputEl, errId]) => {
      if (inputEl) setFieldError(inputEl, errId, "");
    });
  }

  function clearFormErrors() {
    [
      [els.regName, "err-reg-name"],
      [els.regLocation, "err-reg-location"],
      [els.regPhone, "err-reg-phone"],
      [els.regEmail, "err-reg-email"]
    ].forEach(([inputEl, errId]) => setFieldError(inputEl, errId, ""));
    clearShippingErrors();
  }

  function setFieldError(inputEl, errorId, message) {
    const field = inputEl.closest(".form-field");
    const errEl = document.getElementById(errorId);
    if (field) field.classList.toggle("has-error", Boolean(message));
    if (errEl) errEl.textContent = message || "";
  }

  function openAccountModal(options = {}) {
    const { fromCart = false, mode = state.account ? "profile" : "create" } = options;
    state.accountOpenedFromCart = fromCart;
    clearFormErrors();

    if (mode === "profile" && state.account) {
      els.accountFormView.hidden = true;
      els.accountProfileView.hidden = false;

      const firstName = state.account.fullName.split(" ")[0];
      els.profileGreeting.textContent = `Hola, ${firstName}`;
      els.profileName.textContent = state.account.fullName;
      els.profileLocation.textContent = state.account.location;
      els.profilePhone.textContent = state.account.phone;
      els.profileEmail.textContent = state.account.email;

      if (isNationalShipping(state.account.location) && state.account.shipping) {
        els.profileShipping.textContent = formatShippingSummary(state.account.shipping);
        els.profileShippingRow.hidden = false;
      } else {
        els.profileShippingRow.hidden = true;
      }

      // Muestra la descripción asignada por la administradora (solo lectura para la clienta)
      const matchedClient = state.clients.find(
        (c) =>
          (state.account.clientId && c.id === state.account.clientId) ||
          (state.account.email && (c.email || "").toLowerCase() === state.account.email.toLowerCase())
      );
      const clientDesc =
        (matchedClient && matchedClient.privateNote) || state.account.clientDescription || "";
      if (clientDesc) {
        els.profileDescription.textContent = clientDesc;
        els.profileDescriptionRow.hidden = false;
      } else {
        els.profileDescriptionRow.hidden = true;
      }
    } else {
      els.accountProfileView.hidden = true;
      els.accountFormView.hidden = false;

      if (mode === "edit" && state.account) {
        els.accountModalEyebrow.textContent = "Tu cuenta";
        els.accountModalTitle.textContent = "Edita tus datos";
        els.accountModalSubtitle.textContent =
          "Actualiza tu información para tus próximos pedidos.";
        els.accountSubmitBtn.textContent = "Guardar cambios";
        els.regName.value = state.account.fullName;
        els.regLocation.value = state.account.location;
        els.regPhone.value = state.account.phone;
        els.regEmail.value = state.account.email;
        els.regCountry.value = "México";

        if (state.account.shipping) {
          els.regState.value = state.account.shipping.state || "";
          els.regCity.value = state.account.shipping.city || "";
          els.regPostal.value = state.account.shipping.postalCode || "";
          els.regStreet.value = state.account.shipping.street || "";
          els.regInterior.value = state.account.shipping.interior || "";
          els.regColonia.value = state.account.shipping.colonia || "";
          els.regReference.value = state.account.shipping.reference || "";
        } else {
          els.regState.value = "";
          els.regCity.value = "";
          els.regPostal.value = "";
          els.regStreet.value = "";
          els.regInterior.value = "";
          els.regColonia.value = "";
          els.regReference.value = "";
        }
        toggleMexicoShippingFields();
      } else {
        els.registerForm.reset();
        els.regCountry.value = "México";
        toggleMexicoShippingFields();
        if (fromCart) {
          els.accountModalEyebrow.textContent = "Antes de pagar";
          els.accountModalTitle.textContent = "Crea tu cuenta para continuar";
          els.accountModalSubtitle.textContent =
            "Ingresa estos 4 datos para asociar tu carrito y enviar tu pedido.";
          els.accountSubmitBtn.textContent = "Crear cuenta y volver al carrito";
        } else {
          els.accountModalEyebrow.textContent = "Tu cuenta";
          els.accountModalTitle.textContent = "Crea tu cuenta";
          els.accountModalSubtitle.textContent =
            "Regístrate solo con estos 4 datos para guardar tu perfil y agilizar tus pedidos.";
          els.accountSubmitBtn.textContent = "Crear mi cuenta";
        }
      }
    }

    els.accountModal.hidden = false;
    document.body.style.overflow = "hidden";

    if (!els.accountFormView.hidden) {
      els.regName.focus();
    } else {
      els.closeAccountModalBtn.focus();
    }
  }

  function closeAccountModal() {
    els.accountModal.hidden = true;
    state.accountOpenedFromCart = false;
    if (els.modal.hidden && !els.cartDrawer.classList.contains("is-open")) {
      document.body.style.overflow = "";
    }
  }

  function handleRegisterSubmit(event) {
    event.preventDefault();

    const fullName = els.regName.value.trim();
    const location = els.regLocation.value.trim();
    const phone = els.regPhone.value.trim();
    const email = els.regEmail.value.trim();

    let isValid = true;

    if (fullName.length < 3) {
      setFieldError(els.regName, "err-reg-name", "Ingresa tu nombre completo.");
      isValid = false;
    } else {
      setFieldError(els.regName, "err-reg-name", "");
    }

    if (location.length < 2) {
      setFieldError(els.regLocation, "err-reg-location", "Selecciona tu lugar de entrega.");
      isValid = false;
    } else {
      setFieldError(els.regLocation, "err-reg-location", "");
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
      setFieldError(els.regPhone, "err-reg-phone", "Ingresa un número de teléfono válido.");
      isValid = false;
    } else {
      setFieldError(els.regPhone, "err-reg-phone", "");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFieldError(els.regEmail, "err-reg-email", "Ingresa un correo electrónico válido.");
      isValid = false;
    } else {
      setFieldError(els.regEmail, "err-reg-email", "");
    }

    // Validación extra solo si eligió "República Mexicana" (exclusivo México)
    let shipping = null;
    if (isNationalShipping(location)) {
      const stateVal = els.regState.value.trim();
      const city = els.regCity.value.trim();
      const postalCode = els.regPostal.value.replace(/\D/g, "");
      const street = els.regStreet.value.trim();
      const interior = els.regInterior.value.trim();
      const colonia = els.regColonia.value.trim();
      const reference = els.regReference.value.trim();

      if (!stateVal) {
        setFieldError(els.regState, "err-reg-state", "Selecciona tu estado.");
        isValid = false;
      } else {
        setFieldError(els.regState, "err-reg-state", "");
      }

      if (city.length < 2) {
        setFieldError(els.regCity, "err-reg-city", "Ingresa tu ciudad.");
        isValid = false;
      } else {
        setFieldError(els.regCity, "err-reg-city", "");
      }

      if (postalCode.length !== 5) {
        setFieldError(els.regPostal, "err-reg-postal", "Código postal de 5 dígitos.");
        isValid = false;
      } else {
        setFieldError(els.regPostal, "err-reg-postal", "");
      }

      if (street.length < 3) {
        setFieldError(els.regStreet, "err-reg-street", "Ingresa calle y número.");
        isValid = false;
      } else {
        setFieldError(els.regStreet, "err-reg-street", "");
      }

      if (colonia.length < 2) {
        setFieldError(els.regColonia, "err-reg-colonia", "Ingresa tu colonia.");
        isValid = false;
      } else {
        setFieldError(els.regColonia, "err-reg-colonia", "");
      }

      if (reference.length < 4) {
        setFieldError(els.regReference, "err-reg-reference", "Agrega una referencia de tu domicilio.");
        isValid = false;
      } else {
        setFieldError(els.regReference, "err-reg-reference", "");
      }

      if (isValid) {
        shipping = {
          country: "México",
          state: stateVal,
          city,
          postalCode,
          street,
          interior,
          colonia,
          reference
        };
      }
    }

    if (!isValid) return;

    const wasFromCart = state.accountOpenedFromCart;
    const isEditing = Boolean(state.account);

    const accountPayload = {
      clientId: state.account && state.account.clientId ? state.account.clientId : null,
      fullName,
      location,
      phone,
      email,
      shipping,
      updatedAt: new Date().toISOString()
    };

    const assignedClientId = upsertClientDirectory(accountPayload);
    accountPayload.clientId = assignedClientId;
    saveAccount(accountPayload);

    syncAccountUI();
    closeAccountModal();

    if (wasFromCart) {
      showToast("¡Cuenta creada! Ya puedes enviar tu pedido.");
    } else if (isEditing) {
      showToast("Datos de tu cuenta actualizados.");
    } else {
      showToast(`¡Bienvenido/a, ${fullName.split(" ")[0]}! Tu cuenta está lista.`);
    }
  }

  /* ==========================================================================
     MODO ADMINISTRADORA PRIVADO (Crear productos y editar imágenes)
     ========================================================================== */

  const COLOR_HEX_MAP = {
    rosa: "#F4A4B8",
    "rosa fuerte": "#E04B82",
    rojo: "#E05A5A",
    azul: "#6DA9E4",
    verde: "#7CC48E",
    amarillo: "#F4C542",
    dorado: "#E6B83A",
    morado: "#A583E6",
    lila: "#C2A8E8",
    naranja: "#F39252",
    café: "#9B6843",
    cafe: "#9B6843",
    crema: "#EBD9BF",
    beige: "#E5D3B3",
    blanco: "#F4EFEA",
    gris: "#A3A7AE",
    negro: "#2F2B2C",
    menta: "#8DD3BC",
    coral: "#EE7D75"
  };

  function parseColorsInput(text) {
    const parts = text
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) {
      return [{ name: "Surtido", hex: "#E04B66" }];
    }
    return parts.map((name) => {
      const key = name.toLowerCase();
      return {
        name,
        hex: COLOR_HEX_MAP[key] || "#E04B66"
      };
    });
  }

  function getCategoryFallbackImage(category) {
    switch (category) {
      case "armables":
        return "assets/images/armable-ramen.jpg";
      case "dulces":
        return "assets/images/dulce-gomitas.jpg";
      case "squishy":
        return "assets/images/squishy-patita.jpg";
      case "peluches":
        return "assets/images/peluche-osito.jpg";
      case "tarjetas":
        return "assets/images/tarjeta-sobre.jpg";
      case "sorpresa":
        return "assets/images/dulce-gomitas.jpg";
      case "kit-juguetes":
        return "assets/images/juguete-camara.jpg";
      default:
        return "assets/images/juguete-camara.jpg";
    }
  }

  function syncAdminUI() {
    if (els.adminBar) {
      els.adminBar.hidden = !state.isAdmin;
    }
    renderCategories();
    renderProducts();
    renderReviews();
  }

  function openAdminLoginModal() {
    if (state.isAdmin) {
      els.adminBar.scrollIntoView({ behavior: "smooth" });
      showToast("Ya estás en tu panel privado");
      return;
    }
    els.adminLoginForm.reset();
    setFieldError(els.adminPinInput, "err-admin-pin", "");
    els.adminLoginModal.hidden = false;
    document.body.style.overflow = "hidden";
    els.adminPinInput.focus();
  }

  function closeAdminLoginModal() {
    els.adminLoginModal.hidden = true;
    restoreBodyScrollIfNoOverlays();
  }

  function restoreBodyScrollIfNoOverlays() {
    const anyOpen =
      !els.welcomeGate.hidden ||
      !els.modal.hidden ||
      !els.accountModal.hidden ||
      !els.reviewsModal.hidden ||
      !els.questionsModal.hidden ||
      !els.gameModal.hidden ||
      !els.adminLoginModal.hidden ||
      !els.adminEditorModal.hidden ||
      !els.adminDashboardModal.hidden ||
      !els.exitSurveyModal.hidden ||
      els.cartDrawer.classList.contains("is-open");
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }

  function handleAdminLogin(event) {
    event.preventDefault();
    const entered = els.adminPinInput.value.trim();
    const expected = String(STORE_CONFIG.adminPin || "2946");

    if (entered !== expected) {
      setFieldError(els.adminPinInput, "err-admin-pin", "Clave incorrecta. Intenta de nuevo.");
      els.adminPinInput.focus();
      return;
    }

    state.isAdmin = true;
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
    } catch {
      // Ignora si sessionStorage está restringido
    }
    dismissWelcomeGate();
    closeAdminLoginModal();
    syncAdminUI();
    showToast("Sesión privada iniciada");
  }

  function logoutAdmin() {
    state.isAdmin = false;
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignora
    }
    syncAdminUI();
    showToast("Sesión privada cerrada");
  }

  function openAdminProductEditor(productId = null) {
    if (!state.isAdmin) return;

    state.editingProductId = productId;
    setFieldError(els.adminProdTitle, "err-admin-title", "");
    setFieldError(els.adminProdPrice, "err-admin-price", "");
    els.adminImgFile.value = "";

    if (productId) {
      const product = getProductById(productId);
      if (!product) return;

      els.adminEditorTitle.textContent = "Editar producto e imagen";
      els.adminProdTitle.value = product.title;
      els.adminProdCategory.value = product.category;
      els.adminProdSku.value = product.sku || "";
      els.adminProdPrice.value = String(product.price);
      els.adminProdStock.value = String(typeof product.stock === "number" ? product.stock : 1);
      els.adminProdColors.value = (product.colors || []).map((c) => c.name).join(", ");
      els.adminProdDesc.value = product.description || "";

      state.editorImageData = product.image;
      els.adminImgPreview.src = product.image;
      els.adminImgUrl.value = product.image.startsWith("data:") ? "" : product.image;
      els.adminDeleteProductBtn.hidden = false;
    } else {
      els.adminEditorTitle.textContent = "Crear nuevo producto";
      els.adminProductForm.reset();
      els.adminProdCategory.value =
        state.activeCategory !== "todo" ? state.activeCategory : "juguetes";
      els.adminProdStock.value = "1";
      const fallbackImg = getCategoryFallbackImage(els.adminProdCategory.value);
      state.editorImageData = fallbackImg;
      els.adminImgPreview.src = fallbackImg;
      els.adminImgUrl.value = "";
      els.adminDeleteProductBtn.hidden = true;
    }

    els.adminEditorModal.hidden = false;
    document.body.style.overflow = "hidden";
    els.adminProdTitle.focus();
  }

  function closeAdminEditorModal() {
    els.adminEditorModal.hidden = true;
    state.editingProductId = null;
    restoreBodyScrollIfNoOverlays();
  }

  function compressImageFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSize = 720;
        let width = img.width;
        let height = img.height;
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL("image/jpeg", 0.82);
        callback(compressed);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function handleAdminProductSave(event) {
    event.preventDefault();

    const title = els.adminProdTitle.value.trim();
    const category = els.adminProdCategory.value;
    const rawPrice = Number(els.adminProdPrice.value);
    const stock = Math.max(0, Math.round(Number(els.adminProdStock.value) || 0));
    const customSku = els.adminProdSku.value.trim();
    const colors = parseColorsInput(els.adminProdColors.value);
    const description =
      els.adminProdDesc.value.trim() ||
      `Producto ${title} disponible en ${STORE_CONFIG.name}.`;

    let valid = true;
    if (title.length < 2) {
      setFieldError(els.adminProdTitle, "err-admin-title", "Escribe el nombre del producto.");
      valid = false;
    } else {
      setFieldError(els.adminProdTitle, "err-admin-title", "");
    }

    if (Number.isNaN(rawPrice) || rawPrice < 0 || els.adminProdPrice.value === "") {
      setFieldError(els.adminProdPrice, "err-admin-price", "Ingresa un precio válido.");
      valid = false;
    } else {
      setFieldError(els.adminProdPrice, "err-admin-price", "");
    }

    if (!valid) return;

    const urlInput = els.adminImgUrl.value.trim();
    const image = urlInput || state.editorImageData || getCategoryFallbackImage(category);
    const badge = stock <= 0 ? "Agotado" : stock <= 2 ? "Últimas pzas" : null;

    if (state.editingProductId) {
      const targetId = state.editingProductId;
      const existing = getProductById(targetId);
      const sku = customSku || (existing && existing.sku) || targetId.toUpperCase();
      const updated = {
        id: targetId,
        sku,
        title,
        category,
        price: Math.round(rawPrice * 100) / 100,
        stock,
        badge,
        image,
        colors,
        description,
        specs: [
          { label: "Código", value: sku },
          {
            label: "Disponibilidad",
            value: stock > 0 ? `${stock} pzas en existencia` : "Sin existencia (consulta reposición)"
          }
        ]
      };

      const ok = persistCatalogOverrides((data) => {
        const addedIdx = data.added.findIndex((p) => p.id === targetId);
        if (addedIdx >= 0) {
          data.added[addedIdx] = updated;
        } else {
          data.edited[targetId] = updated;
        }
      });

      if (ok) {
        closeAdminEditorModal();
        renderCategories();
        renderProducts();
        renderCart();
        showToast("Producto actualizado correctamente");
      }
    } else {
      const newId = `prod-custom-${Date.now()}`;
      const sku = customSku || `WV-${catalogProducts.length + 1}`;
      const newProduct = {
        id: newId,
        sku,
        title,
        category,
        price: Math.round(rawPrice * 100) / 100,
        stock,
        badge,
        image,
        colors,
        description,
        specs: [
          { label: "Código", value: sku },
          {
            label: "Disponibilidad",
            value: stock > 0 ? `${stock} pzas en existencia` : "Sin existencia (consulta reposición)"
          }
        ]
      };

      const ok = persistCatalogOverrides((data) => {
        data.added.unshift(newProduct);
      });

      if (ok) {
        closeAdminEditorModal();
        renderCategories();
        renderProducts();
        showToast(`Producto "${title}" creado`);
      }
    }
  }

  function handleAdminProductDelete() {
    if (!state.editingProductId) return;
    const product = getProductById(state.editingProductId);
    if (!product) return;

    const confirmed = window.confirm(`¿Eliminar "${product.title}" del catálogo?`);
    if (!confirmed) return;

    const targetId = state.editingProductId;
    const ok = persistCatalogOverrides((data) => {
      const addedIdx = data.added.findIndex((p) => p.id === targetId);
      if (addedIdx >= 0) {
        data.added.splice(addedIdx, 1);
      } else {
        delete data.edited[targetId];
        if (!data.deleted.includes(targetId)) {
          data.deleted.push(targetId);
        }
      }
    });

    if (ok) {
      closeAdminEditorModal();
      renderCategories();
      renderProducts();
      renderCart();
      showToast("Producto eliminado");
    }
  }

  function exportProductsJsFile() {
    const fileContent =
      `// Archivo generado desde Modo Administradora — reemplaza js/products.js con este archivo\n\n` +
      `const STORE_CONFIG = ${JSON.stringify(STORE_CONFIG, null, 2)};\n\n` +
      `const DELIVERY_LOCATIONS = ${JSON.stringify(DELIVERY_LOCATIONS, null, 2)};\n\n` +
      `const MEXICO_STATES = ${JSON.stringify(MEXICO_STATES, null, 2)};\n\n` +
      `const CATEGORIES = ${JSON.stringify(CATEGORIES, null, 2)};\n\n` +
      `const PRODUCTS = ${JSON.stringify(catalogProducts, null, 2)};\n`;

    const blob = new Blob([fileContent], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "products.js";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Archivo products.js descargado");
  }

  /* ==========================================================================
     PANEL PRIVADO: VENTAS, INGRESOS, TODAS LAS CLIENTAS Y SEMÁFORO
     ========================================================================== */

  const TRAFFIC_LABELS = {
    green: "🟢 Verde · Confiable",
    yellow: "🟡 Amarillo · Revisar",
    red: "🔴 Rojo · Riesgo"
  };

  function openAdminDashboard(initialTab = "sales") {
    if (!state.isAdmin) return;
    // Asegura que si hay una cuenta activa local también figure en el directorio
    if (state.account) {
      upsertClientDirectory(state.account);
    }
    switchDashboardTab(initialTab);
    renderAdminSales();
    renderAdminClients();
    renderAdminQuestions();
    els.adminDashboardModal.hidden = false;
    document.body.style.overflow = "hidden";
    els.closeAdminDashboardBtn.focus();
  }

  function closeAdminDashboard() {
    els.adminDashboardModal.hidden = true;
    els.manualSaleForm.hidden = true;
    els.adminClientEditForm.hidden = true;
    state.editingClientId = null;
    restoreBodyScrollIfNoOverlays();
  }

  function switchDashboardTab(tab) {
    const isSales = tab === "sales";
    const isClients = tab === "clients";
    const isCharts = tab === "charts";
    const isQuestions = tab === "questions";
    const isDesign = tab === "design";
    const isConfig = tab === "config";

    els.tabSalesBtn.classList.toggle("is-active", isSales);
    els.tabSalesBtn.setAttribute("aria-selected", String(isSales));
    els.tabClientsBtn.classList.toggle("is-active", isClients);
    els.tabClientsBtn.setAttribute("aria-selected", String(isClients));
    els.tabChartsBtn.classList.toggle("is-active", isCharts);
    els.tabChartsBtn.setAttribute("aria-selected", String(isCharts));
    els.tabQuestionsBtn.classList.toggle("is-active", isQuestions);
    els.tabQuestionsBtn.setAttribute("aria-selected", String(isQuestions));
    els.tabDesignBtn.classList.toggle("is-active", isDesign);
    els.tabDesignBtn.setAttribute("aria-selected", String(isDesign));
    els.tabConfigBtn.classList.toggle("is-active", isConfig);
    els.tabConfigBtn.setAttribute("aria-selected", String(isConfig));

    els.paneSales.hidden = !isSales;
    els.paneClients.hidden = !isClients;
    els.paneCharts.hidden = !isCharts;
    els.paneQuestions.hidden = !isQuestions;
    els.paneDesign.hidden = !isDesign;
    els.paneConfig.hidden = !isConfig;

    const TAB_TITLES = {
      sales: "Ventas e ingresos",
      clients: "Clientas y semáforo",
      charts: "Gráficas y estadísticas",
      questions: "Dudas de clientas",
      design: "Diseño, letras y portada",
      config: "Configuración y respaldos"
    };
    if (els.adminDashboardTitle && TAB_TITLES[tab]) {
      els.adminDashboardTitle.textContent = TAB_TITLES[tab];
    }

    if (isCharts) renderAdminCharts();
    if (isQuestions) renderAdminQuestions();
    if (isDesign) populateDesignForm();
    if (isConfig) populateAdminConfigForm();
  }

  /* ==========================================================================
     ENCUESTA DE SALIDA Y GRÁFICAS PRIVADAS (SOLO ADMINISTRADORA)
     ========================================================================== */

  const SURVEY_CHANNELS = [
    { key: "amigos", label: "Amigos", color: "#e04b66" },
    { key: "familia", label: "Familia", color: "#f4b740" },
    { key: "facebook", label: "Facebook", color: "#1877f2" },
    { key: "instagram", label: "Instagram", color: "#d62976" },
    { key: "tiktok", label: "TikTok", color: "#1c191a" }
  ];

  // Pausado temporalmente a solicitud para testear el catálogo directo
  const PAUSE_WELCOME_GATE = true;

  function initWelcomeGate() {
    if (!els.welcomeGate) return;
    if (PAUSE_WELCOME_GATE || state.isAdmin) {
      els.welcomeGate.hidden = true;
      return;
    }

    els.welcomeGate.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function dismissWelcomeGate() {
    if (!els.welcomeGate) return;
    els.welcomeGate.hidden = true;
    restoreBodyScrollIfNoOverlays();
  }

  function openExitSurveyModal(forcePreview = false) {
    if (!forcePreview) {
      if (state.isAdmin) return;
      if (state.adminConfig && state.adminConfig.enableExitSurvey === false) return;
      if (els.welcomeGate && !els.welcomeGate.hidden) return;
      try {
        if (sessionStorage.getItem(SURVEY_SHOWN_SESSION_KEY) === "1") return;
      } catch {
        // Ignora
      }
      // No interrumpir si ya hay un modal o carrito abierto
      if (
        !els.modal.hidden ||
        !els.accountModal.hidden ||
        !els.reviewsModal.hidden ||
        !els.questionsModal.hidden ||
        !els.gameModal.hidden ||
        !els.adminLoginModal.hidden ||
        !els.adminEditorModal.hidden ||
        !els.adminDashboardModal.hidden ||
        els.cartDrawer.classList.contains("is-open")
      ) {
        return;
      }
    }

    els.exitSurveyBody.hidden = false;
    els.exitSurveyThanks.hidden = true;
    els.exitSurveyModal.hidden = false;
    document.body.style.overflow = "hidden";

    if (!forcePreview) {
      try {
        sessionStorage.setItem(SURVEY_SHOWN_SESSION_KEY, "1");
      } catch {
        // Ignora
      }
    }
  }

  function closeExitSurveyModal() {
    els.exitSurveyModal.hidden = true;
    restoreBodyScrollIfNoOverlays();
  }

  function recordSurveyVote(sourceKey) {
    if (!Object.prototype.hasOwnProperty.call(state.surveyVotes, sourceKey)) return;
    state.surveyVotes[sourceKey] += 1;
    persistSurveyVotes();

    try {
      sessionStorage.setItem(SURVEY_SHOWN_SESSION_KEY, "1");
    } catch {
      // Ignora
    }

    els.exitSurveyBody.hidden = true;
    els.exitSurveyThanks.hidden = false;

    if (!els.paneCharts.hidden) {
      renderAdminCharts();
    }

    setTimeout(() => {
      closeExitSurveyModal();
    }, 1100);
  }

  function renderAdminCharts() {
    const total = SURVEY_CHANNELS.reduce((sum, ch) => sum + (state.surveyVotes[ch.key] || 0), 0);
    els.chartSurveySummary.textContent =
      total === 1 ? "1 respuesta registrada" : `${total} respuestas registradas`;

    // 1. Gráfica de dona SVG
    const radius = 66;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    let circlesHtml = "";
    if (total === 0) {
      circlesHtml = `<circle cx="90" cy="90" r="${radius}" fill="none" stroke="#e8ddd0" stroke-width="22" />`;
    } else {
      circlesHtml = SURVEY_CHANNELS.map((ch) => {
        const count = state.surveyVotes[ch.key] || 0;
        if (count === 0) return "";
        const fraction = count / total;
        const dash = fraction * circumference;
        const segment = `<circle cx="90" cy="90" r="${radius}" fill="none" stroke="${ch.color}" stroke-width="22" stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 90 90)" />`;
        offset += dash;
        return segment;
      }).join("");
    }

    els.surveyDonutWrap.innerHTML = `
      <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Gráfica de cómo se enteraron">
        ${circlesHtml}
      </svg>
      <div class="donut-center-label">
        <strong>${total}</strong>
        <span>${total === 1 ? "voto" : "votos"}</span>
      </div>
    `;

    els.surveyDonutLegend.innerHTML = SURVEY_CHANNELS.map(
      (ch) => `
        <span class="donut-legend-item">
          <span class="survey-opt-dot" style="background:${ch.color}"></span>
          ${escapeHtml(ch.label)}
        </span>
      `
    ).join("");

    // 2. Gráfica de barras por canal
    els.surveyBarsList.innerHTML = SURVEY_CHANNELS.map((ch) => {
      const count = state.surveyVotes[ch.key] || 0;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      return `
        <div class="bar-row">
          <div class="bar-row-top">
            <span>${escapeHtml(ch.label)}</span>
            <span class="bar-row-count">${count} (${pct}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct}%; background:${ch.color};"></div>
          </div>
        </div>
      `;
    }).join("");

    // 3. Gráfica "¿Qué sección vende más?" (Armables, Dulces, Squishy, Juguetes, Peluches, Tarjetas)
    const CATEGORY_CHART_META = [
      { id: "armables", label: "Armables", color: "#e05a5a" },
      { id: "dulces", label: "Dulces", color: "#f4b740" },
      { id: "squishy", label: "Squishy", color: "#e04b82" },
      { id: "juguetes", label: "Juguetes", color: "#4d96e6" },
      { id: "peluches", label: "Peluches", color: "#9c6ade" },
      { id: "tarjetas", label: "Tarjetas", color: "#2ba87c" },
      { id: "sorpresa", label: "Sorpresa", color: "#f39252" },
      { id: "kit-juguetes", label: "Kit de juguetes", color: "#2c7be5" }
    ];

    const catStats = {};
    CATEGORY_CHART_META.forEach((m) => {
      catStats[m.id] = { ...m, qty: 0, revenue: 0 };
    });

    state.sales.forEach((sale) => {
      if (sale.categoryBreakdown && typeof sale.categoryBreakdown === "object") {
        Object.entries(sale.categoryBreakdown).forEach(([catId, info]) => {
          if (!catStats[catId]) return;
          catStats[catId].qty += Number(info.qty) || 0;
          catStats[catId].revenue += Number(info.revenue) || 0;
        });
      }
    });

    const sortedCats = Object.values(catStats).sort((a, b) => b.revenue - a.revenue || b.qty - a.qty);
    const totalCatRevenue = sortedCats.reduce((sum, c) => sum + c.revenue, 0);

    if (els.topCategoryPill) {
      if (totalCatRevenue > 0 && sortedCats[0]) {
        els.topCategoryPill.textContent = `Más vendida: ${sortedCats[0].label}`;
      } else {
        els.topCategoryPill.textContent = "Sin ventas aún";
      }
    }

    if (els.categorySalesBarsList) {
      els.categorySalesBarsList.innerHTML = sortedCats
        .map((cat) => {
          const pct = totalCatRevenue > 0 ? Math.round((cat.revenue / totalCatRevenue) * 100) : 0;
          const unitTxt = cat.qty === 1 ? "1 pza" : `${cat.qty} pzas`;
          return `
            <div class="bar-row">
              <div class="bar-row-top">
                <span>${escapeHtml(cat.label)}</span>
                <span class="bar-row-count">${formatPrice(cat.revenue)} · ${unitTxt} (${pct}%)</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${pct}%; background:${cat.color};"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // 4. Gráfica de semáforo de clientas
    const totalClients = state.clients.length;
    const greenCount = state.clients.filter((c) => (c.trafficLight || "green") === "green").length;
    const yellowCount = state.clients.filter((c) => c.trafficLight === "yellow").length;
    const redCount = state.clients.filter((c) => c.trafficLight === "red").length;

    const trafficItems = [
      { label: "🟢 Verde · Confiables", count: greenCount, color: "#22b455" },
      { label: "🟡 Amarillo · Revisar", count: yellowCount, color: "#eab308" },
      { label: "🔴 Rojo · Riesgo", count: redCount, color: "#e04352" }
    ];

    els.trafficBarsList.innerHTML = trafficItems
      .map((item) => {
        const pct = totalClients > 0 ? Math.round((item.count / totalClients) * 100) : 0;
        return `
          <div class="bar-row">
            <div class="bar-row-top">
              <span>${item.label}</span>
              <span class="bar-row-count">${item.count} (${pct}%)</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${pct}%; background:${item.color};"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // 5. Gráfica de Estado de pedidos (Pendiente / Pagado / Entregado)
    if (els.orderStatusBarsList) {
      const totalOrders = state.sales.length;
      const statusDefs = [
        { key: "Entregado", label: "Entregado", color: "#22b455" },
        { key: "Pagado", label: "Pagado", color: "#4d96e6" },
        { key: "Pendiente", label: "Pendiente", color: "#f4b740" }
      ];
      els.orderStatusBarsList.innerHTML = statusDefs
        .map((st) => {
          const matching = state.sales.filter((s) => (s.status || "Pendiente") === st.key);
          const count = matching.length;
          const rev = matching.reduce((sum, s) => sum + (Number(s.total) || 0), 0);
          const pct = totalOrders > 0 ? Math.round((count / totalOrders) * 100) : 0;
          return `
            <div class="bar-row">
              <div class="bar-row-top">
                <span>${st.label}</span>
                <span class="bar-row-count">${count} · ${formatPrice(rev)} (${pct}%)</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${pct}%; background:${st.color};"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // 6. Gráfica de Inventario disponible por sección
    if (els.inventoryBarsList) {
      els.inventoryBarsList.innerHTML = CATEGORY_CHART_META.map((cat) => {
        const items = catalogProducts.filter((p) => p.category === cat.id);
        const inStock = items.filter((p) => typeof p.stock !== "number" || p.stock > 0).length;
        const pct = items.length > 0 ? Math.round((inStock / items.length) * 100) : 0;
        return `
          <div class="bar-row">
            <div class="bar-row-top">
              <span>${escapeHtml(cat.label)}</span>
              <span class="bar-row-count">${inStock}/${items.length} disponibles (${pct}%)</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${pct}%; background:${cat.color};"></div>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  /* ==========================================================================
     BUZÓN DE DUDAS DE CLIENTAS Y CONFIGURACIÓN DE ADMINISTRADOR
     ========================================================================== */

  function openQuestionsModal() {
    renderPublicQuestions();
    els.questionsModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (state.account && !els.questionAuthor.value) {
      els.questionAuthor.value = state.account.fullName;
    }
    if (state.account && !els.questionContact.value) {
      els.questionContact.value = state.account.phone || "";
    }
    els.closeQuestionsModalBtn.focus();
  }

  function closeQuestionsModal() {
    els.questionsModal.hidden = true;
    restoreBodyScrollIfNoOverlays();
  }

  function renderPublicQuestions() {
    if (!els.publicQuestionsList) return;
    if (state.questions.length === 0) {
      els.publicQuestionsList.innerHTML = `
        <div class="dash-empty">Todavía no hay dudas publicadas. ¡Escríbenos la tuya y con gusto te respondemos!</div>
      `;
      return;
    }

    els.publicQuestionsList.innerHTML = "";
    state.questions.forEach((q) => {
      const card = document.createElement("article");
      card.className = "review-card";
      const advisor = STORE_CONFIG.advisorName || "Emanuel";
      card.innerHTML = `
        <div class="review-card-top">
          <div class="review-author-group">
            <span class="review-avatar" aria-hidden="true">${escapeHtml((q.author || "C").charAt(0).toUpperCase())}</span>
            <div>
              <strong class="review-author-name">${escapeHtml(q.author)}</strong>
              <span class="review-date">${escapeHtml(formatShortDate(q.date))}</span>
            </div>
          </div>
          <span class="traffic-pill ${q.answer ? "green" : "yellow"}">
            ${q.answer ? "Respondida" : "En espera"}
          </span>
        </div>
        <p class="review-text">${escapeHtml(q.question)}</p>
        ${
          q.answer
            ? `<div class="question-answer-box"><strong>Respuesta de ${escapeHtml(advisor)}:</strong>${escapeHtml(q.answer)}</div>`
            : ""
        }
      `;
      els.publicQuestionsList.appendChild(card);
    });
  }

  function handleQuestionSubmit(event) {
    event.preventDefault();
    const author = els.questionAuthor.value.trim();
    const contact = els.questionContact.value.trim();
    const text = els.questionText.value.trim();

    let valid = true;
    if (author.length < 2) {
      setFieldError(els.questionAuthor, "err-question-author", "Escribe tu nombre.");
      valid = false;
    } else {
      setFieldError(els.questionAuthor, "err-question-author", "");
    }

    if (text.length < 4) {
      setFieldError(els.questionText, "err-question-text", "Escribe tu duda o pregunta.");
      valid = false;
    } else {
      setFieldError(els.questionText, "err-question-text", "");
    }

    if (!valid) return;

    state.questions.unshift({
      id: `q-${Date.now()}`,
      author,
      contact,
      question: text,
      answer: "",
      date: new Date().toISOString()
    });

    persistQuestions();
    els.questionForm.reset();
    renderPublicQuestions();
    renderAdminQuestions();
    showToast("¡Duda enviada! Te responderemos muy pronto.");
  }

  function renderAdminQuestions() {
    const unanswered = state.questions.filter((q) => !q.answer).length;
    if (els.adminQuestionsBadge) {
      els.adminQuestionsBadge.textContent = String(unanswered);
      els.adminQuestionsBadge.hidden = unanswered === 0;
    }

    if (!els.adminQuestionsList) return;
    if (state.questions.length === 0) {
      els.adminQuestionsList.innerHTML = `<div class="dash-empty">No hay dudas de clientas por el momento.</div>`;
      return;
    }

    els.adminQuestionsList.innerHTML = "";
    state.questions.forEach((q) => {
      const row = document.createElement("div");
      row.className = "review-card";
      row.innerHTML = `
        <div class="review-card-top">
          <div>
            <strong class="review-author-name">${escapeHtml(q.author)}${q.contact ? ` · ${escapeHtml(q.contact)}` : ""}</strong>
            <span class="review-date">${escapeHtml(formatShortDate(q.date))}</span>
          </div>
          <button type="button" class="cart-remove-btn" aria-label="Eliminar duda">✕</button>
        </div>
        <p class="review-text">${escapeHtml(q.question)}</p>
        <div class="admin-reply-row">
          <input type="text" class="admin-reply-input" value="${escapeHtml(q.answer || "")}" placeholder="Escribe aquí tu respuesta para esta clienta..." />
          <button type="button" class="btn btn-primary admin-btn-sm admin-reply-save-btn">Responder</button>
        </div>
      `;

      row.querySelector(".admin-reply-save-btn").addEventListener("click", () => {
        const val = row.querySelector(".admin-reply-input").value.trim();
        q.answer = val;
        persistQuestions();
        renderAdminQuestions();
        renderPublicQuestions();
        showToast("Respuesta guardada");
      });

      row.querySelector(".cart-remove-btn").addEventListener("click", () => {
        state.questions = state.questions.filter((item) => item.id !== q.id);
        persistQuestions();
        renderAdminQuestions();
        renderPublicQuestions();
        showToast("Duda eliminada");
      });

      els.adminQuestionsList.appendChild(row);
    });
  }

  function populateAdminConfigForm() {
    els.cfgAdminPin.value = state.adminConfig.adminPin || "2946";
    els.cfgAdvisorName.value = state.adminConfig.advisorName || "Emanuel";
    els.cfgHideOutOfStock.checked = Boolean(state.adminConfig.hideOutOfStock);
    els.cfgEnableExitSurvey.checked = state.adminConfig.enableExitSurvey !== false;
    setFieldError(els.cfgAdminPin, "err-cfg-pin", "");
  }

  function handleAdminConfigSave(event) {
    event.preventDefault();
    const pin = els.cfgAdminPin.value.replace(/\D/g, "");
    const advisorName = els.cfgAdvisorName.value.trim() || "Emanuel";

    if (pin.length < 4 || pin.length > 8) {
      setFieldError(els.cfgAdminPin, "err-cfg-pin", "El PIN debe tener entre 4 y 8 dígitos.");
      return;
    }
    setFieldError(els.cfgAdminPin, "err-cfg-pin", "");

    state.adminConfig = {
      adminPin: pin,
      advisorName,
      hideOutOfStock: Boolean(els.cfgHideOutOfStock.checked),
      enableExitSurvey: Boolean(els.cfgEnableExitSurvey.checked)
    };

    persistAdminConfig();
    applyStoreConfig();
    renderCategories();
    renderProducts();
    showToast("Configuración guardada");
  }

  function downloadFullBackupJson() {
    const backup = {
      exportedAt: new Date().toISOString(),
      storeConfig: STORE_CONFIG,
      adminConfig: state.adminConfig,
      sales: state.sales,
      clients: state.clients,
      questions: state.questions,
      reviews: state.reviews,
      surveyVotes: state.surveyVotes
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `respaldo-wanju-valerio-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Respaldo JSON descargado");
  }

  function populateDesignForm() {
    const currentLogo = STORE_CONFIG.logo || "assets/images/logo.png";
    const currentBanner = STORE_CONFIG.banner || "assets/images/banner-hero.jpg";
    state.designLogoDraft = currentLogo;
    state.designBannerDraft = currentBanner;

    els.designLogoPreview.src = currentLogo;
    els.designBannerPreview.src = currentBanner;
    els.designLogoFile.value = "";
    els.designBannerFile.value = "";

    els.designStoreName.value = STORE_CONFIG.name || "";
    els.designStoreTagline.value = STORE_CONFIG.tagline || "";
    els.designFontSelect.value = STORE_CONFIG.displayFont || "Outfit";
    els.designPrimaryColor.value = STORE_CONFIG.primaryColor || "#e04b66";
    els.designWaNumber.value = STORE_CONFIG.whatsappNumber || "";
    els.designWaHours.value = STORE_CONFIG.whatsappHours || "";
  }

  function handleDesignFormSubmit(event) {
    event.preventDefault();
    const payload = {
      name: els.designStoreName.value.trim() || "Wanju Valerio",
      tagline: els.designStoreTagline.value.trim(),
      displayFont: els.designFontSelect.value,
      primaryColor: els.designPrimaryColor.value,
      logo: state.designLogoDraft || "assets/images/logo.png",
      banner: state.designBannerDraft || "assets/images/banner-hero.jpg",
      whatsappNumber: els.designWaNumber.value.replace(/\D/g, "") || STORE_CONFIG.whatsappNumber,
      whatsappHours: els.designWaHours.value.trim()
    };

    try {
      localStorage.setItem(THEME_OVERRIDES_KEY, JSON.stringify(payload));
    } catch {
      showToast("La imagen es muy pesada. Prueba con una foto más ligera.");
      return;
    }

    applyDesignSettings(payload);
    applyStoreConfig();
    showToast("Diseño, letras y portada actualizados");
  }

  function handleDesignReset() {
    if (!window.confirm("¿Restablecer el logo, portada, letras y colores originales?")) return;
    try {
      localStorage.removeItem(THEME_OVERRIDES_KEY);
    } catch {
      // Ignora
    }
    window.location.reload();
  }

  function formatShortDate(iso) {
    try {
      return new Date(iso).toLocaleString("es-MX", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return "";
    }
  }

  function renderAdminSales() {
    const totalRevenue = state.sales.reduce((sum, s) => sum + (Number(s.total) || 0), 0);
    const totalSales = state.sales.length;
    const avgTicket = totalSales > 0 ? totalRevenue / totalSales : 0;

    els.kpiTotalRevenue.textContent = formatPrice(totalRevenue);
    els.kpiTotalSales.textContent = String(totalSales);
    els.kpiAvgTicket.textContent = formatPrice(avgTicket);
    els.kpiTotalClients.textContent = String(state.clients.length);

    if (state.sales.length === 0) {
      els.adminSalesList.innerHTML = `
        <div class="dash-empty">
          Aún no hay ventas registradas. Cada pedido enviado desde el carrito se guarda aquí automáticamente, o puedes usar <strong>"+ Registrar venta"</strong>.
        </div>
      `;
      return;
    }

    els.adminSalesList.innerHTML = "";
    state.sales.forEach((sale) => {
      const row = document.createElement("div");
      row.className = "sale-row";
      row.innerHTML = `
        <div>
          <div class="sale-row-title">${escapeHtml(sale.clientName || "Clienta")}</div>
          <div class="sale-row-meta">${escapeHtml(formatShortDate(sale.date))}${sale.location ? ` · ${escapeHtml(sale.location)}` : ""}${sale.clientPhone ? ` · ${escapeHtml(sale.clientPhone)}` : ""}</div>
          <div class="sale-row-items">${escapeHtml(sale.itemsSummary || "")}</div>
        </div>
        <div class="sale-row-right">
          <span class="sale-amount">${formatPrice(sale.total)}</span>
          <div class="sale-controls">
            <select class="sale-status-select" aria-label="Estado de venta">
              <option value="Pendiente"${sale.status === "Pendiente" ? " selected" : ""}>Pendiente</option>
              <option value="Pagado"${sale.status === "Pagado" ? " selected" : ""}>Pagado</option>
              <option value="Entregado"${sale.status === "Entregado" ? " selected" : ""}>Entregado</option>
            </select>
            <button type="button" class="cart-remove-btn" aria-label="Eliminar venta">✕</button>
          </div>
        </div>
      `;

      row.querySelector(".sale-status-select").addEventListener("change", (e) => {
        sale.status = e.target.value;
        persistSales();
        showToast(`Venta marcada como ${sale.status}`);
      });

      row.querySelector(".cart-remove-btn").addEventListener("click", () => {
        state.sales = state.sales.filter((s) => s.id !== sale.id);
        persistSales();
        renderAdminSales();
        showToast("Venta eliminada");
      });

      els.adminSalesList.appendChild(row);
    });
  }

  function handleManualSaleSubmit(event) {
    event.preventDefault();
    const clientName = els.saleClientName.value.trim();
    const amount = Number(els.saleAmount.value);
    const itemsSummary = els.saleItemsDesc.value.trim();
    const category = (els.saleCategory && els.saleCategory.value) || "juguetes";
    const status = els.saleStatus.value;

    if (!clientName || Number.isNaN(amount) || amount < 0 || !itemsSummary) return;

    const cleanTotal = Math.round(amount * 100) / 100;
    const categoryBreakdown = {
      [category]: { qty: 1, revenue: cleanTotal }
    };

    state.sales.unshift({
      id: `vta-${Date.now()}`,
      date: new Date().toISOString(),
      clientId: null,
      clientName,
      clientPhone: "",
      location: "Registro manual",
      itemsSummary,
      categoryBreakdown,
      total: cleanTotal,
      status
    });

    persistSales();
    els.manualSaleForm.reset();
    els.manualSaleForm.hidden = true;
    renderAdminSales();
    showToast("Venta registrada");
  }

  function renderAdminClients() {
    const q = state.clientsSearch.trim().toLowerCase();
    const filtered = state.clients.filter((c) => {
      const light = c.trafficLight || "green";
      if (state.clientsFilter !== "all" && light !== state.clientsFilter) return false;
      if (!q) return true;
      return (
        (c.fullName || "").toLowerCase().includes(q) ||
        (c.location || "").toLowerCase().includes(q) ||
        (c.phone || "").toLowerCase().includes(q) ||
        (c.email || "").toLowerCase().includes(q)
      );
    });

    els.kpiTotalClients.textContent = String(state.clients.length);
    if (els.navClientsCount) els.navClientsCount.textContent = String(state.clients.length);

    // Estadísticas rápidas de semáforo en la pestaña Clientas
    const greenN = state.clients.filter((c) => (c.trafficLight || "green") === "green").length;
    const yellowN = state.clients.filter((c) => c.trafficLight === "yellow").length;
    const redN = state.clients.filter((c) => c.trafficLight === "red").length;
    if (els.cliStatTotal) els.cliStatTotal.textContent = String(state.clients.length);
    if (els.cliStatGreen) els.cliStatGreen.textContent = String(greenN);
    if (els.cliStatYellow) els.cliStatYellow.textContent = String(yellowN);
    if (els.cliStatRed) els.cliStatRed.textContent = String(redN);

    if (filtered.length === 0) {
      els.adminClientsList.innerHTML = `
        <div class="dash-empty">
          ${state.clients.length === 0 ? "Aún no hay cuentas de clientas registradas. Usa <strong>+ Nueva clienta</strong> para agregar la primera." : "No hay clientas que coincidan con ese filtro."}
        </div>
      `;
      return;
    }

    els.adminClientsList.innerHTML = "";
    filtered.forEach((client) => {
      const light = client.trafficLight || "green";
      const row = document.createElement("div");
      row.className = `client-row traffic-${light}`;
      const shippingLine =
        isNationalShipping(client.location) && client.shipping
          ? `<br /><strong>Envío:</strong> ${escapeHtml(formatShippingSummary(client.shipping))}`
          : "";
      const clientPhoneDigits = (client.phone || "").replace(/\D/g, "");
      const waClientHref =
        clientPhoneDigits.length >= 10
          ? `https://wa.me/${clientPhoneDigits.length === 10 ? "52" + clientPhoneDigits : clientPhoneDigits}?text=${encodeURIComponent(`¡Hola ${client.fullName.split(" ")[0]}! Te escribimos de ${STORE_CONFIG.name}.`)}`
          : "";

      row.innerHTML = `
        <div>
          <div class="client-row-head">
            <span class="client-row-name">${escapeHtml(client.fullName)}</span>
            <span class="traffic-pill ${light}">${TRAFFIC_LABELS[light] || TRAFFIC_LABELS.green}</span>
          </div>
          <div class="client-row-details">
            <strong>Entrega:</strong> ${escapeHtml(client.location)} ·
            <strong>Tel:</strong> ${escapeHtml(client.phone)} ·
            <strong>Correo:</strong> ${escapeHtml(client.email)}
            ${shippingLine}
          </div>
          ${client.privateNote ? `<div class="client-row-note">Descripción: ${escapeHtml(client.privateNote)}</div>` : ""}
        </div>

        <div class="client-row-actions">
          <div class="traffic-dots-picker" role="group" aria-label="Cambiar semáforo de ${escapeHtml(client.fullName)}">
            <button type="button" class="traffic-dot-btn green${light === "green" ? " is-active" : ""}" data-light="green" title="Verde (Confiable)" aria-label="Semáforo verde"></button>
            <button type="button" class="traffic-dot-btn yellow${light === "yellow" ? " is-active" : ""}" data-light="yellow" title="Amarillo (Revisar)" aria-label="Semáforo amarillo"></button>
            <button type="button" class="traffic-dot-btn red${light === "red" ? " is-active" : ""}" data-light="red" title="Rojo (Riesgo)" aria-label="Semáforo rojo"></button>
          </div>
          <div class="client-quick-btns">
            ${waClientHref ? `<a href="${waClientHref}" target="_blank" rel="noopener noreferrer" class="client-wa-mini">WhatsApp</a>` : ""}
            <button type="button" class="client-edit-trigger">✎ Editar</button>
          </div>
        </div>
      `;

      // Cambio rápido de semáforo en 1 clic (solo admin)
      row.querySelectorAll(".traffic-dot-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          client.trafficLight = btn.dataset.light;
          client.updatedAt = new Date().toISOString();
          persistClients();
          renderAdminClients();
          showToast(`Semáforo de ${client.fullName.split(" ")[0]}: ${TRAFFIC_LABELS[client.trafficLight]}`);
        });
      });

      // Abrir editor de cuenta de clienta (solo admin)
      row.querySelector(".client-edit-trigger").addEventListener("click", () => {
        openAdminClientEdit(client.id);
      });

      els.adminClientsList.appendChild(row);
    });
  }

  function toggleAdminClientShippingBox() {
    if (!els.admCliShippingBox || !els.admCliLocation) return;
    els.admCliShippingBox.hidden = !isNationalShipping(els.admCliLocation.value);
  }

  function openAdminClientEdit(clientId = null) {
    state.editingClientId = clientId;

    if (clientId) {
      const client = state.clients.find((c) => c.id === clientId);
      if (!client) return;

      if (els.adminClientFormTitle) els.adminClientFormTitle.textContent = "Editar cuenta de clienta";
      if (els.admCliSaveBtn) els.admCliSaveBtn.textContent = "Guardar cambios de clienta";
      if (els.admCliDeleteBtn) els.admCliDeleteBtn.hidden = false;

      els.admCliName.value = client.fullName || "";
      els.admCliLocation.value = client.location || "";
      els.admCliPhone.value = client.phone || "";
      els.admCliEmail.value = client.email || "";
      els.admCliTraffic.value = client.trafficLight || "green";
      els.admCliNote.value = client.privateNote || "";

      const s = client.shipping || {};
      if (els.admCliState) els.admCliState.value = s.state || "";
      if (els.admCliCity) els.admCliCity.value = s.city || "";
      if (els.admCliPostal) els.admCliPostal.value = s.postalCode || "";
      if (els.admCliColonia) els.admCliColonia.value = s.colonia || "";
      if (els.admCliStreet) els.admCliStreet.value = s.street || "";
      if (els.admCliInterior) els.admCliInterior.value = s.interior || "";
      if (els.admCliRef) els.admCliRef.value = s.reference || "";
    } else {
      if (els.adminClientFormTitle) els.adminClientFormTitle.textContent = "Crear nueva cuenta de clienta";
      if (els.admCliSaveBtn) els.admCliSaveBtn.textContent = "Crear cuenta de clienta";
      if (els.admCliDeleteBtn) els.admCliDeleteBtn.hidden = true;
      els.adminClientEditForm.reset();
      els.admCliTraffic.value = "green";
    }

    toggleAdminClientShippingBox();
    els.adminClientEditForm.hidden = false;
    els.adminClientEditForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
    els.admCliName.focus();
  }

  function handleAdminClientEditSave(event) {
    event.preventDefault();
    const fullName = els.admCliName.value.trim();
    const location = els.admCliLocation.value;
    const phone = els.admCliPhone.value.trim();
    const email = els.admCliEmail.value.trim();
    const trafficLight = els.admCliTraffic.value;
    const privateNote = els.admCliNote.value.trim();

    if (!fullName || !location || !phone || !email) {
      showToast("Completa nombre, lugar, teléfono y correo");
      return;
    }

    let shipping = null;
    if (isNationalShipping(location)) {
      shipping = {
        country: "México",
        state: (els.admCliState && els.admCliState.value) || "",
        city: (els.admCliCity && els.admCliCity.value.trim()) || "",
        postalCode: (els.admCliPostal && els.admCliPostal.value.replace(/\D/g, "")) || "",
        colonia: (els.admCliColonia && els.admCliColonia.value.trim()) || "",
        street: (els.admCliStreet && els.admCliStreet.value.trim()) || "",
        interior: (els.admCliInterior && els.admCliInterior.value.trim()) || "",
        reference: (els.admCliRef && els.admCliRef.value.trim()) || ""
      };
    }

    if (state.editingClientId) {
      const client = state.clients.find((c) => c.id === state.editingClientId);
      if (!client) return;

      client.fullName = fullName;
      client.location = location;
      client.phone = phone;
      client.email = email;
      client.shipping = shipping;
      client.trafficLight = trafficLight;
      client.privateNote = privateNote;
      client.updatedAt = new Date().toISOString();

      if (state.account && state.account.clientId === client.id) {
        saveAccount({
          ...state.account,
          fullName: client.fullName,
          location: client.location,
          phone: client.phone,
          email: client.email,
          shipping: client.shipping,
          clientDescription: client.privateNote || "",
          updatedAt: client.updatedAt
        });
        syncAccountUI();
      }
      showToast("Cuenta de clienta actualizada");
    } else {
      state.clients.unshift({
        id: `cli-${Date.now()}`,
        fullName,
        location,
        phone,
        email,
        shipping,
        trafficLight,
        privateNote,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      showToast(`Cuenta de ${fullName} creada`);
    }

    persistClients();
    state.editingClientId = null;
    els.adminClientEditForm.hidden = true;
    renderAdminClients();
  }

  function handleAdminClientDelete() {
    if (!state.editingClientId) return;
    const client = state.clients.find((c) => c.id === state.editingClientId);
    if (!client) return;
    if (!window.confirm(`¿Eliminar la cuenta de "${client.fullName}"?`)) return;

    state.clients = state.clients.filter((c) => c.id !== client.id);
    persistClients();

    if (state.account && state.account.clientId === client.id) {
      saveAccount(null);
      syncAccountUI();
    }

    state.editingClientId = null;
    els.adminClientEditForm.hidden = true;
    renderAdminClients();
    showToast("Cuenta eliminada");
  }

  function handleRestoreBackupFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (Array.isArray(parsed.sales)) {
          state.sales = parsed.sales;
          persistSales();
        }
        if (Array.isArray(parsed.clients)) {
          state.clients = parsed.clients;
          persistClients();
        }
        if (Array.isArray(parsed.questions)) {
          state.questions = parsed.questions;
          persistQuestions();
        }
        if (Array.isArray(parsed.reviews)) {
          state.reviews = parsed.reviews;
          persistReviews();
        }
        if (parsed.surveyVotes && typeof parsed.surveyVotes === "object") {
          state.surveyVotes = { ...state.surveyVotes, ...parsed.surveyVotes };
          persistSurveyVotes();
        }
        if (parsed.adminConfig && typeof parsed.adminConfig === "object") {
          state.adminConfig = { ...state.adminConfig, ...parsed.adminConfig };
          persistAdminConfig();
        }
        applyStoreConfig();
        renderAdminSales();
        renderAdminClients();
        renderAdminQuestions();
        renderReviews();
        renderPublicQuestions();
        showToast("Respaldo cargado correctamente");
      } catch {
        showToast("El archivo de respaldo no es válido");
      }
    };
    reader.readAsText(file);
  }

  /* ==========================================================================
     CALIFICACIONES CON ESTRELLAS Y RECOMENDACIONES
     ========================================================================== */

  const RATING_TEXTS = {
    1: "1 estrella · Puede mejorar",
    2: "2 estrellas · Regular",
    3: "3 estrellas · Bueno",
    4: "4 estrellas · ¡Muy bueno!",
    5: "5 estrellas · ¡Excelente!"
  };

  function updateStarPickerUI(value) {
    state.selectedRating = value;
    if (els.starPicker) {
      els.starPicker.querySelectorAll(".star-btn").forEach((btn) => {
        const v = Number(btn.dataset.value);
        btn.classList.toggle("is-filled", v <= value);
      });
    }
    if (els.starPickerLabel) {
      els.starPickerLabel.textContent = RATING_TEXTS[value] || RATING_TEXTS[5];
    }
  }

  function openReviewsModal() {
    renderReviews();
    els.reviewsModal.hidden = false;
    document.body.style.overflow = "hidden";
    els.closeReviewsModalBtn.focus();
  }

  function closeReviewsModal() {
    els.reviewsModal.hidden = true;
    restoreBodyScrollIfNoOverlays();
  }

  function renderReviews() {
    if (!els.reviewsList) return;

    const total = state.reviews.length;
    const avg =
      total > 0
        ? state.reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / total
        : 5;
    const roundedStars = Math.round(avg);

    if (els.navReviewsScore) els.navReviewsScore.textContent = avg.toFixed(1);
    if (els.reviewsAvgScore) els.reviewsAvgScore.textContent = avg.toFixed(1);
    if (els.reviewsAvgStars) {
      els.reviewsAvgStars.textContent =
        "★".repeat(roundedStars) + "☆".repeat(Math.max(0, 5 - roundedStars));
    }
    if (els.reviewsTotalCount) {
      els.reviewsTotalCount.textContent =
        total === 1 ? "1 recomendación" : `${total} recomendaciones`;
    }

    // Gráfica de barras de 5 a 1 estrellas
    if (els.reviewsRatingBars) {
      els.reviewsRatingBars.innerHTML = [5, 4, 3, 2, 1]
        .map((starLevel) => {
          const count = state.reviews.filter((r) => Math.round(Number(r.rating) || 5) === starLevel).length;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          return `
            <div class="rating-bar-row">
              <span class="rating-bar-star">${starLevel} ★</span>
              <div class="rating-bar-track">
                <div class="rating-bar-fill" style="width: ${pct}%;"></div>
              </div>
              <span class="rating-bar-count">${count}</span>
            </div>
          `;
        })
        .join("");
    }

    els.reviewsList.innerHTML = "";
    state.reviews.forEach((rev) => {
      const stars = Math.min(5, Math.max(1, Number(rev.rating) || 5));
      const initial = (rev.author || "C").trim().charAt(0).toUpperCase();
      const card = document.createElement("article");
      card.className = "review-card";
      card.innerHTML = `
        <div class="review-card-top">
          <div class="review-author-group">
            <span class="review-avatar" aria-hidden="true">${escapeHtml(initial)}</span>
            <div>
              <strong class="review-author-name">${escapeHtml(rev.author)}</strong>
              <span class="review-date">${escapeHtml(formatShortDate(rev.date))}</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span class="review-stars-display" aria-label="${stars} de 5 estrellas">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</span>
            ${
              state.isAdmin
                ? `<button type="button" class="cart-remove-btn" data-delete-review="${escapeHtml(rev.id)}" title="Eliminar recomendación" aria-label="Eliminar recomendación">✕</button>`
                : ""
            }
          </div>
        </div>
        <p class="review-text">${escapeHtml(rev.comment)}</p>
      `;

      const delBtn = card.querySelector("[data-delete-review]");
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          state.reviews = state.reviews.filter((r) => r.id !== rev.id);
          persistReviews();
          renderReviews();
          showToast("Recomendación eliminada");
        });
      }

      els.reviewsList.appendChild(card);
    });

    // Si la clienta ya inició sesión en Tu cuenta, pre-llena su nombre
    if (state.account && els.reviewAuthor && !els.reviewAuthor.value) {
      els.reviewAuthor.value = state.account.fullName;
    }
  }

  function handleReviewSubmit(event) {
    event.preventDefault();
    const author = els.reviewAuthor.value.trim();
    const comment = els.reviewComment.value.trim();

    let valid = true;
    if (author.length < 2) {
      setFieldError(els.reviewAuthor, "err-review-author", "Escribe tu nombre.");
      valid = false;
    } else {
      setFieldError(els.reviewAuthor, "err-review-author", "");
    }

    if (comment.length < 4) {
      setFieldError(els.reviewComment, "err-review-comment", "Escribe tu recomendación.");
      valid = false;
    } else {
      setFieldError(els.reviewComment, "err-review-comment", "");
    }

    if (!valid) return;

    state.reviews.unshift({
      id: `rev-${Date.now()}`,
      author,
      rating: state.selectedRating || 5,
      comment,
      date: new Date().toISOString()
    });

    persistReviews();
    els.reviewForm.reset();
    updateStarPickerUI(5);
    renderReviews();
    showToast("¡Gracias por tu calificación y recomendación!");
  }

  /* ==========================================================================
     SALA DE MINIJUEGOS WANJU (Atrapa Coleccionables + Memorama)
     ========================================================================== */

  const CATCH_BEST_KEY = "wanju_valerio_catch_best_v1";
  const catchGame = {
    running: false,
    rafId: null,
    timerId: null,
    score: 0,
    timeLeft: 30,
    best: Number(localStorage.getItem(CATCH_BEST_KEY) || 0),
    basketX: 260,
    basketW: 84,
    items: [],
    spawnCounter: 0,
    keys: { left: false, right: false }
  };

  const CATCH_TYPES = [
    { emoji: "🧸", points: 10 },
    { emoji: "🍬", points: 15 },
    { emoji: "🐾", points: 20 },
    { emoji: "🧱", points: 25 },
    { emoji: "✨", points: 30 },
    { emoji: "💣", points: -15 }
  ];

  function openGameModal() {
    els.catchBest.textContent = String(catchGame.best);
    switchGameTab("catch");
    els.gameModal.hidden = false;
    document.body.style.overflow = "hidden";
    els.closeGameModalBtn.focus();
  }

  function closeGameModal() {
    stopCatchGame();
    els.gameModal.hidden = true;
    restoreBodyScrollIfNoOverlays();
  }

  function switchGameTab(tab) {
    const isCatch = tab === "catch";
    els.gameTabCatch.classList.toggle("is-active", isCatch);
    els.gameTabCatch.setAttribute("aria-selected", String(isCatch));
    els.gameTabMemory.classList.toggle("is-active", !isCatch);
    els.gameTabMemory.setAttribute("aria-selected", String(!isCatch));
    els.gamePaneCatch.hidden = !isCatch;
    els.gamePaneMemory.hidden = isCatch;

    if (!isCatch) {
      stopCatchGame();
      if (!els.memoryGrid.children.length) {
        initMemoryGame();
      }
    }
  }

  function stopCatchGame() {
    catchGame.running = false;
    if (catchGame.rafId) cancelAnimationFrame(catchGame.rafId);
    if (catchGame.timerId) clearInterval(catchGame.timerId);
    catchGame.rafId = null;
    catchGame.timerId = null;
  }

  function startCatchGame() {
    stopCatchGame();
    catchGame.running = true;
    catchGame.score = 0;
    catchGame.timeLeft = 30;
    catchGame.basketX = els.catchCanvas.width / 2;
    catchGame.items = [];
    catchGame.spawnCounter = 0;

    els.catchScore.textContent = "0";
    els.catchTime.textContent = "30s";
    els.catchOverlay.hidden = true;

    catchGame.timerId = setInterval(() => {
      catchGame.timeLeft -= 1;
      els.catchTime.textContent = `${catchGame.timeLeft}s`;
      if (catchGame.timeLeft <= 0) {
        finishCatchGame();
      }
    }, 1000);

    catchLoop();
  }

  function finishCatchGame() {
    stopCatchGame();
    if (catchGame.score > catchGame.best) {
      catchGame.best = catchGame.score;
      try {
        localStorage.setItem(CATCH_BEST_KEY, String(catchGame.best));
      } catch {
        // Ignora
      }
      els.catchBest.textContent = String(catchGame.best);
      els.catchOverlayTitle.textContent = `¡Nuevo récord: ${catchGame.score} pts!`;
    } else {
      els.catchOverlayTitle.textContent = `¡Tiempo! Lograste ${catchGame.score} pts`;
    }
    els.catchOverlayMsg.textContent =
      "¿Quieres intentarlo de nuevo o probar el Memorama en la otra pestaña?";
    els.catchStartBtn.textContent = "Jugar otra vez";
    els.catchOverlay.hidden = false;
  }

  function catchLoop() {
    if (!catchGame.running) return;
    const canvas = els.catchCanvas;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    if (catchGame.keys.left) catchGame.basketX -= 7;
    if (catchGame.keys.right) catchGame.basketX += 7;
    catchGame.basketX = Math.max(
      catchGame.basketW / 2 + 6,
      Math.min(w - catchGame.basketW / 2 - 6, catchGame.basketX)
    );

    catchGame.spawnCounter += 1;
    if (catchGame.spawnCounter >= 24) {
      catchGame.spawnCounter = 0;
      const pick = CATCH_TYPES[Math.floor(Math.random() * CATCH_TYPES.length)];
      catchGame.items.push({
        x: 24 + Math.random() * (w - 48),
        y: -18,
        speed: 2.8 + Math.random() * 2.4,
        emoji: pick.emoji,
        points: pick.points
      });
    }

    ctx.clearRect(0, 0, w, h);

    // Canasta rosa boutique
    const bx = catchGame.basketX - catchGame.basketW / 2;
    const by = h - 42;
    ctx.fillStyle = "#e04b66";
    ctx.beginPath();
    ctx.roundRect(bx, by, catchGame.basketW, 28, 14);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("WANJU", catchGame.basketX, by + 19);

    ctx.font = "28px sans-serif";
    ctx.textAlign = "center";
    const nextItems = [];
    catchGame.items.forEach((it) => {
      it.y += it.speed;
      ctx.fillText(it.emoji, it.x, it.y);

      const caught =
        it.y >= by - 4 &&
        it.y <= by + 28 &&
        it.x >= bx - 10 &&
        it.x <= bx + catchGame.basketW + 10;

      if (caught) {
        catchGame.score = Math.max(0, catchGame.score + it.points);
        els.catchScore.textContent = String(catchGame.score);
      } else if (it.y < h + 30) {
        nextItems.push(it);
      }
    });
    catchGame.items = nextItems;

    catchGame.rafId = requestAnimationFrame(catchLoop);
  }

  // Juego 2: Memorama Wanju (6 parejas = 12 cartas)
  const MEMORY_ICONS = ["🧸", "🍬", "🐾", "🧱", "✨", "📷"];
  let memoryState = { flipped: [], matched: 0, moves: 0, lock: false };

  function initMemoryGame() {
    const deck = [...MEMORY_ICONS, ...MEMORY_ICONS].sort(() => Math.random() - 0.5);
    memoryState = { flipped: [], matched: 0, moves: 0, lock: false };
    els.memoryMoves.textContent = "0";
    els.memoryPairs.textContent = "0 / 6";
    els.memoryWinMsg.hidden = true;
    els.memoryGrid.innerHTML = "";

    deck.forEach((icon) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "memory-card";
      btn.dataset.icon = icon;
      btn.textContent = "❓";
      btn.setAttribute("aria-label", "Carta oculta");

      btn.addEventListener("click", () => {
        if (memoryState.lock || btn.classList.contains("is-flipped") || btn.classList.contains("is-matched")) {
          return;
        }
        btn.classList.add("is-flipped");
        btn.textContent = icon;
        memoryState.flipped.push(btn);

        if (memoryState.flipped.length === 2) {
          memoryState.moves += 1;
          els.memoryMoves.textContent = String(memoryState.moves);
          const [first, second] = memoryState.flipped;
          if (first.dataset.icon === second.dataset.icon) {
            first.classList.add("is-matched");
            second.classList.add("is-matched");
            memoryState.flipped = [];
            memoryState.matched += 1;
            els.memoryPairs.textContent = `${memoryState.matched} / 6`;
            if (memoryState.matched === 6) {
              els.memoryWinMsg.textContent = `¡Ganaste el Memorama en ${memoryState.moves} movimientos! 🎉`;
              els.memoryWinMsg.hidden = false;
            }
          } else {
            memoryState.lock = true;
            setTimeout(() => {
              first.classList.remove("is-flipped");
              second.classList.remove("is-flipped");
              first.textContent = "❓";
              second.textContent = "❓";
              memoryState.flipped = [];
              memoryState.lock = false;
            }, 650);
          }
        }
      });

      els.memoryGrid.appendChild(btn);
    });
  }

  /* ==========================================================================
     EVENT LISTENERS
     ========================================================================== */

  function bindEvents() {
    // Flechas ‹ › para cambiar entre secciones (una a la vez)
    if (els.catPrevBtn) {
      els.catPrevBtn.addEventListener("click", () => stepCategory(-1));
    }
    if (els.catNextBtn) {
      els.catNextBtn.addEventListener("click", () => stepCategory(1));
    }

    // Búsqueda y ordenamiento
    els.searchInput.addEventListener("input", (event) => {
      state.searchQuery = event.target.value;
      renderProducts();
    });

    els.sortSelect.addEventListener("change", (event) => {
      state.sortBy = event.target.value;
      renderProducts();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.activeCategory = "todo";
      state.searchQuery = "";
      state.sortBy = "featured";
      els.searchInput.value = "";
      els.sortSelect.value = "featured";
      renderCategories();
      renderProducts();
    });

    // Modal
    els.closeModalBtn.addEventListener("click", closeProductModal);
    els.modal.addEventListener("click", (event) => {
      if (event.target === els.modal) closeProductModal();
    });

    els.modalQtyMinus.addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty -= 1;
        const product = getProductById(state.modalProductId);
        if (product) updateModalQtyAndLinks(product);
      }
    });

    els.modalQtyPlus.addEventListener("click", () => {
      if (state.modalQty < 99) {
        state.modalQty += 1;
        const product = getProductById(state.modalProductId);
        if (product) updateModalQtyAndLinks(product);
      }
    });

    els.modalAddToCartBtn.addEventListener("click", () => {
      if (!state.modalProductId) return;
      addToCart(state.modalProductId, state.modalColorIndex, state.modalQty);
      closeProductModal();
    });

    if (els.modalAdminEditBtn) {
      els.modalAdminEditBtn.addEventListener("click", () => {
        const currentId = state.modalProductId;
        if (!currentId || !state.isAdmin) return;
        closeProductModal();
        openAdminProductEditor(currentId);
      });
    }

    // Carrito
    els.openCartBtn.addEventListener("click", openCartDrawer);
    els.closeCartBtn.addEventListener("click", closeCartDrawer);
    els.cartBackdrop.addEventListener("click", closeCartDrawer);
    els.checkoutWhatsappBtn.addEventListener("click", sendCartToWhatsApp);
    els.clearCartBtn.addEventListener("click", clearCart);

    // Tu cuenta y registro desde el botón "Tu cuenta" o desde el carrito
    els.openAccountBtn.addEventListener("click", () => {
      openAccountModal({ fromCart: false, mode: state.account ? "profile" : "create" });
    });

    els.cartCreateAccountBtn.addEventListener("click", () => {
      openAccountModal({ fromCart: true, mode: "create" });
    });

    els.cartEditAccountBtn.addEventListener("click", () => {
      openAccountModal({ fromCart: true, mode: "profile" });
    });

    els.closeAccountModalBtn.addEventListener("click", closeAccountModal);
    els.accountModal.addEventListener("click", (event) => {
      if (event.target === els.accountModal) closeAccountModal();
    });

    els.editAccountBtn.addEventListener("click", () => {
      openAccountModal({ fromCart: state.accountOpenedFromCart, mode: "edit" });
    });

    els.logoutAccountBtn.addEventListener("click", () => {
      saveAccount(null);
      syncAccountUI();
      closeAccountModal();
      showToast("Sesión cerrada");
    });

    els.registerForm.addEventListener("submit", handleRegisterSubmit);
    els.regLocation.addEventListener("change", toggleMexicoShippingFields);

    [
      [els.regName, "err-reg-name"],
      [els.regLocation, "err-reg-location"],
      [els.regPhone, "err-reg-phone"],
      [els.regEmail, "err-reg-email"],
      [els.regState, "err-reg-state"],
      [els.regCity, "err-reg-city"],
      [els.regPostal, "err-reg-postal"],
      [els.regStreet, "err-reg-street"],
      [els.regColonia, "err-reg-colonia"],
      [els.regReference, "err-reg-reference"]
    ].forEach(([inputEl, errId]) => {
      if (!inputEl) return;
      inputEl.addEventListener("input", () => setFieldError(inputEl, errId, ""));
      inputEl.addEventListener("change", () => setFieldError(inputEl, errId, ""));
    });

    // Calificaciones y recomendaciones (botón ★ hasta arriba + modal)
    if (els.openReviewsBtn) {
      els.openReviewsBtn.addEventListener("click", openReviewsModal);
    }
    if (els.closeReviewsModalBtn) {
      els.closeReviewsModalBtn.addEventListener("click", closeReviewsModal);
    }
    if (els.reviewsModal) {
      els.reviewsModal.addEventListener("click", (event) => {
        if (event.target === els.reviewsModal) closeReviewsModal();
      });
    }
    if (els.starPicker) {
      els.starPicker.querySelectorAll(".star-btn").forEach((btn) => {
        btn.addEventListener("click", () => updateStarPickerUI(Number(btn.dataset.value)));
      });
    }
    if (els.reviewForm) {
      els.reviewForm.addEventListener("submit", handleReviewSubmit);
      els.reviewAuthor.addEventListener("input", () => setFieldError(els.reviewAuthor, "err-review-author", ""));
      els.reviewComment.addEventListener("input", () => setFieldError(els.reviewComment, "err-review-comment", ""));
    }

    // Pantalla de bienvenida (Clienta o Administradora)
    if (els.welcomeClientBtn) {
      els.welcomeClientBtn.addEventListener("click", () => {
        dismissWelcomeGate();
      });
    }
    if (els.welcomeAdminBtn) {
      els.welcomeAdminBtn.addEventListener("click", () => {
        openAdminLoginModal();
      });
    }

    // Modo Administradora privado
    if (els.openAdminLoginBtn) {
      els.openAdminLoginBtn.addEventListener("click", openAdminLoginModal);
    }
    els.closeAdminLoginBtn.addEventListener("click", closeAdminLoginModal);
    els.adminLoginModal.addEventListener("click", (event) => {
      if (event.target === els.adminLoginModal) closeAdminLoginModal();
    });
    els.adminLoginForm.addEventListener("submit", handleAdminLogin);
    els.adminPinInput.addEventListener("input", () => setFieldError(els.adminPinInput, "err-admin-pin", ""));

    els.adminNewProductBtn.addEventListener("click", () => openAdminProductEditor(null));
    els.adminOpenDashboardBtn.addEventListener("click", () => openAdminDashboard("sales"));
    els.adminOpenDesignBtn.addEventListener("click", () => openAdminDashboard("design"));
    if (els.adminOpenConfigBtn) {
      els.adminOpenConfigBtn.addEventListener("click", () => openAdminDashboard("config"));
    }
    els.adminExportBtn.addEventListener("click", exportProductsJsFile);
    els.adminLogoutBtn.addEventListener("click", logoutAdmin);

    // Panel privado: Ventas, Clientas, Gráficas, Dudas, Diseño y Configuración
    els.closeAdminDashboardBtn.addEventListener("click", closeAdminDashboard);
    els.adminDashboardModal.addEventListener("click", (event) => {
      if (event.target === els.adminDashboardModal) closeAdminDashboard();
    });
    els.tabSalesBtn.addEventListener("click", () => switchDashboardTab("sales"));
    els.tabClientsBtn.addEventListener("click", () => switchDashboardTab("clients"));
    els.tabChartsBtn.addEventListener("click", () => switchDashboardTab("charts"));
    els.tabQuestionsBtn.addEventListener("click", () => switchDashboardTab("questions"));
    els.tabDesignBtn.addEventListener("click", () => switchDashboardTab("design"));
    els.tabConfigBtn.addEventListener("click", () => switchDashboardTab("config"));

    if (els.adminConfigForm) {
      els.adminConfigForm.addEventListener("submit", handleAdminConfigSave);
      els.cfgAdminPin.addEventListener("input", () => setFieldError(els.cfgAdminPin, "err-cfg-pin", ""));
    }
    if (els.cfgBackupJsonBtn) {
      els.cfgBackupJsonBtn.addEventListener("click", downloadFullBackupJson);
    }
    if (els.cfgRestoreJsonFile) {
      els.cfgRestoreJsonFile.addEventListener("change", (event) => {
        const file = event.target.files && event.target.files[0];
        if (file) handleRestoreBackupFile(file);
        els.cfgRestoreJsonFile.value = "";
      });
    }
    if (els.proQuickNewProdBtn) {
      els.proQuickNewProdBtn.addEventListener("click", () => {
        closeAdminDashboard();
        openAdminProductEditor(null);
      });
    }
    if (els.adminNewClientBtn) {
      els.adminNewClientBtn.addEventListener("click", () => openAdminClientEdit(null));
    }
    if (els.admCliLocation) {
      els.admCliLocation.addEventListener("change", toggleAdminClientShippingBox);
    }
    if (els.admCliDeleteBtn) {
      els.admCliDeleteBtn.addEventListener("click", handleAdminClientDelete);
    }

    // Sala de Minijuegos Wanju
    if (els.openGameBtn) {
      els.openGameBtn.addEventListener("click", openGameModal);
    }
    if (els.closeGameModalBtn) {
      els.closeGameModalBtn.addEventListener("click", closeGameModal);
    }
    if (els.gameModal) {
      els.gameModal.addEventListener("click", (event) => {
        if (event.target === els.gameModal) closeGameModal();
      });
    }
    if (els.gameTabCatch) {
      els.gameTabCatch.addEventListener("click", () => switchGameTab("catch"));
    }
    if (els.gameTabMemory) {
      els.gameTabMemory.addEventListener("click", () => switchGameTab("memory"));
    }
    if (els.catchStartBtn) {
      els.catchStartBtn.addEventListener("click", startCatchGame);
    }
    if (els.memoryRestartBtn) {
      els.memoryRestartBtn.addEventListener("click", initMemoryGame);
    }
    if (els.catchCanvas) {
      const moveBasketFromClientX = (clientX) => {
        const rect = els.catchCanvas.getBoundingClientRect();
        const scaleX = els.catchCanvas.width / rect.width;
        catchGame.basketX = (clientX - rect.left) * scaleX;
      };
      els.catchCanvas.addEventListener("mousemove", (e) => {
        if (catchGame.running) moveBasketFromClientX(e.clientX);
      });
      els.catchCanvas.addEventListener("touchmove", (e) => {
        if (catchGame.running && e.touches[0]) {
          e.preventDefault();
          moveBasketFromClientX(e.touches[0].clientX);
        }
      }, { passive: false });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") catchGame.keys.left = true;
      if (e.key === "ArrowRight") catchGame.keys.right = true;
    });
    document.addEventListener("keyup", (e) => {
      if (e.key === "ArrowLeft") catchGame.keys.left = false;
      if (e.key === "ArrowRight") catchGame.keys.right = false;
    });

    // Buzón de Dudas para clientas
    if (els.openQuestionsBtn) {
      els.openQuestionsBtn.addEventListener("click", openQuestionsModal);
    }
    if (els.footerOpenQuestionsBtn) {
      els.footerOpenQuestionsBtn.addEventListener("click", openQuestionsModal);
    }
    if (els.closeQuestionsModalBtn) {
      els.closeQuestionsModalBtn.addEventListener("click", closeQuestionsModal);
    }
    if (els.questionsModal) {
      els.questionsModal.addEventListener("click", (event) => {
        if (event.target === els.questionsModal) closeQuestionsModal();
      });
    }
    if (els.questionForm) {
      els.questionForm.addEventListener("submit", handleQuestionSubmit);
      els.questionAuthor.addEventListener("input", () => setFieldError(els.questionAuthor, "err-question-author", ""));
      els.questionText.addEventListener("input", () => setFieldError(els.questionText, "err-question-text", ""));
    }

    els.adminPreviewSurveyBtn.addEventListener("click", () => openExitSurveyModal(true));
    els.adminResetSurveyBtn.addEventListener("click", () => {
      if (!window.confirm("¿Reiniciar las respuestas de la encuesta a 0?")) return;
      state.surveyVotes = { amigos: 0, familia: 0, facebook: 0, instagram: 0, tiktok: 0 };
      persistSurveyVotes();
      renderAdminCharts();
      showToast("Encuesta reiniciada");
    });

    // Encuesta de salida (Exit-intent)
    els.closeExitSurveyBtn.addEventListener("click", closeExitSurveyModal);
    els.skipExitSurveyBtn.addEventListener("click", closeExitSurveyModal);
    els.exitSurveyModal.addEventListener("click", (event) => {
      if (event.target === els.exitSurveyModal) closeExitSurveyModal();
    });
    els.surveyOptionsGrid.querySelectorAll(".survey-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => recordSurveyVote(btn.dataset.source));
    });

    // Detecta cuando el visitante mueve el cursor hacia arriba para salir de la página
    document.addEventListener("mouseleave", (event) => {
      if (event.clientY <= 12) {
        openExitSurveyModal(false);
      }
    });

    els.adminDesignForm.addEventListener("submit", handleDesignFormSubmit);
    els.designResetBtn.addEventListener("click", handleDesignReset);
    els.designColorPresets.querySelectorAll(".color-swatch").forEach((swatch) => {
      swatch.addEventListener("click", () => {
        els.designPrimaryColor.value = swatch.dataset.color;
      });
    });

    els.designLogoFile.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      compressImageFile(file, (dataUrl) => {
        state.designLogoDraft = dataUrl;
        els.designLogoPreview.src = dataUrl;
        showToast("Logo cargado en vista previa");
      });
    });

    els.designBannerFile.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      compressImageFile(file, (dataUrl) => {
        state.designBannerDraft = dataUrl;
        els.designBannerPreview.src = dataUrl;
        showToast("Portada cargada en vista previa");
      });
    });

    els.toggleManualSaleBtn.addEventListener("click", () => {
      els.manualSaleForm.hidden = !els.manualSaleForm.hidden;
      if (!els.manualSaleForm.hidden) els.saleClientName.focus();
    });
    els.cancelManualSaleBtn.addEventListener("click", () => {
      els.manualSaleForm.hidden = true;
    });
    els.manualSaleForm.addEventListener("submit", handleManualSaleSubmit);

    els.adminClientsSearch.addEventListener("input", (event) => {
      state.clientsSearch = event.target.value;
      renderAdminClients();
    });
    els.trafficFilterGroup.querySelectorAll(".traffic-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.clientsFilter = btn.dataset.filter;
        els.trafficFilterGroup.querySelectorAll(".traffic-filter-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderAdminClients();
      });
    });

    els.cancelClientEditBtn.addEventListener("click", () => {
      state.editingClientId = null;
      els.adminClientEditForm.hidden = true;
    });
    els.adminClientEditForm.addEventListener("submit", handleAdminClientEditSave);

    els.closeAdminEditorBtn.addEventListener("click", closeAdminEditorModal);
    els.adminEditorModal.addEventListener("click", (event) => {
      if (event.target === els.adminEditorModal) closeAdminEditorModal();
    });
    els.adminProductForm.addEventListener("submit", handleAdminProductSave);
    els.adminDeleteProductBtn.addEventListener("click", handleAdminProductDelete);

    els.adminImgFile.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      compressImageFile(file, (dataUrl) => {
        state.editorImageData = dataUrl;
        els.adminImgPreview.src = dataUrl;
        els.adminImgUrl.value = "";
        showToast("Imagen cargada en vista previa");
      });
    });

    els.adminImgUrl.addEventListener("input", () => {
      const val = els.adminImgUrl.value.trim();
      if (val) {
        els.adminImgPreview.src = val;
      } else if (state.editorImageData) {
        els.adminImgPreview.src = state.editorImageData;
      }
    });

    // Atajo privado Ctrl + Shift + A para abrir Modo Administradora
    document.addEventListener("keydown", (event) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        openAdminLoginModal();
        return;
      }
      if (event.key === "Escape") {
        if (!els.exitSurveyModal.hidden) {
          closeExitSurveyModal();
          return;
        }
        if (!els.adminDashboardModal.hidden) {
          closeAdminDashboard();
          return;
        }
        if (!els.adminEditorModal.hidden) {
          closeAdminEditorModal();
          return;
        }
        if (!els.adminLoginModal.hidden) {
          closeAdminLoginModal();
          return;
        }
        if (!els.accountModal.hidden) {
          closeAccountModal();
          return;
        }
        if (!els.reviewsModal.hidden) {
          closeReviewsModal();
          return;
        }
        if (!els.questionsModal.hidden) {
          closeQuestionsModal();
          return;
        }
        if (!els.gameModal.hidden) {
          closeGameModal();
          return;
        }
        if (!els.modal.hidden) closeProductModal();
        if (els.cartDrawer.classList.contains("is-open")) closeCartDrawer();
      }
    });
  }

  /* ==========================================================================
     ARRANQUE
     ========================================================================== */

  function init() {
    applyStoreConfig();
    renderCategories();
    renderProducts();
    renderCart();
    renderReviews();
    syncAccountUI();
    if (els.adminBar) {
      els.adminBar.hidden = !state.isAdmin;
    }
    initWelcomeGate();
    bindEvents();
  }

  init();
})();
