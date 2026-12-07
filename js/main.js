(function () {
  "use strict";

  const translations = window.SBC_TRANSLATIONS;
  const products = window.SBC_PRODUCTS;
  const config = window.SBC_CONFIG;
  const html = document.documentElement;
  const body = document.body;
  const productGrid = document.getElementById("products-grid");
  const searchInput = document.getElementById("product-search");
  const filters = document.getElementById("product-filters");
  const emptyState = document.getElementById("empty-state");
  const catalogCount = document.getElementById("catalog-count");
  const toolbarResetButton = document.getElementById("toolbar-reset");
  const clearFiltersButton = document.getElementById("clear-filters");
  const dialog = document.getElementById("product-dialog");
  const dialogContent = document.getElementById("dialog-content");
  const dialogClose = dialog.querySelector(".dialog-close");
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const languageButtons = Array.prototype.slice.call(document.querySelectorAll("[data-language-switch]"));
  const categoryNames = {
    traditional: "catTraditionalProduct",
    modern: "catModernProduct",
    designer: "catDesignerProduct",
    engagement: "catEngagementProduct",
    birthday: "catBirthdayProduct",
    events: "catEventsProduct"
  };
  const categoryLinkNames = {
    traditional: "categoryLinkTraditional",
    modern: "categoryLinkModern",
    designer: "categoryLinkDesigner",
    engagement: "categoryLinkEngagement",
    birthday: "categoryLinkBirthday",
    events: "categoryLinkEvents"
  };
  let language = readSavedLanguage();
  let activeCategory = "all";
  let searchTerm = "";
  let lastDialogTrigger = null;

  function readSavedLanguage() {
    try {
      const saved = window.localStorage.getItem("sbc-language");
      return saved === "te" ? "te" : "en";
    } catch (error) {
      return "en";
    }
  }

  function saveLanguage(value) {
    try {
      window.localStorage.setItem("sbc-language", value);
    } catch (error) {
      /* Language switching remains available for this page view. */
    }
  }

  function textFor(lang, key) {
    return (translations[lang] && translations[lang][key]) ||
      (translations.en && translations.en[key]) || key;
  }

  function text(key) {
    return textFor(language, key);
  }

  function normalizeSearchText(value) {
    return String(value || "").normalize("NFC").toLowerCase();
  }

  function applyLanguage() {
    html.lang = language;
    body.classList.toggle("lang-te", language === "te");
    document.title = text("pageTitle");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", text("metaDescription"));

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.getAttribute("data-i18n");
      element.textContent = text(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      element.setAttribute("placeholder", text(element.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      element.setAttribute("aria-label", text(element.getAttribute("data-i18n-aria-label")));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      element.setAttribute("alt", text(element.getAttribute("data-i18n-alt")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (element) {
      element.setAttribute("title", text(element.getAttribute("data-i18n-title")));
    });
    document.querySelectorAll("[data-category-link]").forEach(function (element) {
      const key = categoryLinkNames[element.getAttribute("data-category-link")];
      if (key) element.setAttribute("aria-label", text(key));
    });
    languageButtons.forEach(function (btn) {
      btn.setAttribute("aria-label", text(language === "en" ? "switchToTelugu" : "switchToEnglish"));
    });
    menuToggle.setAttribute("aria-label", text(menuToggle.getAttribute("aria-expanded") === "true" ? "menuCloseLabel" : "menuOpenLabel"));
    syncFilterButtons();
    renderProducts();
  }

  function makeElement(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined && content !== null) element.textContent = content;
    return element;
  }

  function getCategoryName(product) {
    return text(categoryNames[product.category] || "catEventsProduct");
  }

  function matchesSearch(product) {
    if (!searchTerm) return true;
    const categoryKey = categoryNames[product.category] || "catEventsProduct";
    const haystack = normalizeSearchText([
      product.code,
      textFor("en", product.nameKey),
      textFor("en", product.descriptionKey),
      textFor("en", categoryKey),
      textFor("te", product.nameKey),
      textFor("te", product.descriptionKey),
      textFor("te", categoryKey)
    ].join(" "));
    return haystack.indexOf(normalizeSearchText(searchTerm)) !== -1;
  }

  function makeProductCard(product) {
    const card = makeElement("article", "product-card reveal");
    const imageWrap = makeElement("div", "product-image-wrap");
    const image = document.createElement("img");
    image.src = product.image;
    image.width = 600;
    image.height = 525;
    image.loading = "lazy";
    image.alt = text("illustrativeProductPrefix") + text(product.nameKey);
    image.addEventListener("error", function () {
      if (image.src.endsWith(".webp")) image.src = product.image.replace(/\.webp$/, ".svg");
    }, { once: true });
    imageWrap.appendChild(image);
    imageWrap.appendChild(makeElement("span", "sample-tag", text("sampleTag")));

    const info = makeElement("div", "product-info");
    const meta = makeElement("div", "product-meta");
    meta.appendChild(makeElement("span", "product-code", product.code));
    meta.appendChild(makeElement("span", "", getCategoryName(product)));
    const heading = makeElement("h3", "", text(product.nameKey));
    const description = makeElement("p", "", text(product.descriptionKey));
    const bottom = makeElement("div", "product-bottom");
    const price = makeElement("span", "product-price", "₹" + product.price);
    price.appendChild(makeElement("small", "", text("perCard")));
    const details = makeElement("button", "product-details", text("viewDetails"));
    details.type = "button";
    details.setAttribute("aria-label", text("productDetailsLabel") + " " + text(product.nameKey));
    details.addEventListener("click", function () {
      openProductDialog(product, details);
    });
    bottom.append(price, details);
    info.append(meta, heading, description, bottom);
    card.append(imageWrap, info);
    return card;
  }

  function renderProducts() {
    if (!productGrid) return;
    productGrid.setAttribute("aria-busy", "true");
    const shown = products.filter(function (product) {
      return (activeCategory === "all" || product.category === activeCategory) && matchesSearch(product);
    });
    productGrid.replaceChildren();
    shown.forEach(function (product) {
      productGrid.appendChild(makeProductCard(product));
    });
    productGrid.setAttribute("aria-busy", "false");
    emptyState.hidden = shown.length > 0;
    productGrid.hidden = shown.length === 0;
    if (catalogCount) {
      if (shown.length === 0) {
        catalogCount.textContent = "";
      } else if (shown.length === 1) {
        catalogCount.textContent = text("showingCountSingle");
      } else {
        catalogCount.textContent = text("showingCountPlural").replace("{count}", String(shown.length));
      }
    }
    if (toolbarResetButton) {
      toolbarResetButton.hidden = activeCategory === "all" && !searchTerm;
    }
    updateRevealObserver(productGrid);
  }

  function syncFilterButtons() {
    filters.querySelectorAll("[data-filter]").forEach(function (button) {
      const selected = button.getAttribute("data-filter") === activeCategory;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }

  function setCategory(category) {
    activeCategory = category || "all";
    syncFilterButtons();
    renderProducts();
  }

  function openProductDialog(product, trigger) {
    if (typeof dialog.showModal !== "function") return;
    lastDialogTrigger = trigger;
    dialogContent.replaceChildren();

    const imageWrap = makeElement("div", "dialog-image-wrap");
    const image = document.createElement("img");
    image.src = product.image;
    image.width = 600;
    image.height = 525;
    image.alt = text("illustrativeProductPrefix") + text(product.nameKey);
    image.addEventListener("error", function () {
      if (image.src.endsWith(".webp")) image.src = product.image.replace(/\.webp$/, ".svg");
    }, { once: true });
    imageWrap.appendChild(image);
    imageWrap.appendChild(makeElement("span", "sample-tag", text("sampleTag")));

    const copy = makeElement("div", "dialog-copy");
    const meta = makeElement("div", "product-meta");
    meta.appendChild(makeElement("span", "product-code", product.code));
    meta.appendChild(makeElement("span", "", getCategoryName(product)));
    const title = makeElement("h2", "", text(product.nameKey));
    title.id = "dialog-title";
    const description = makeElement("p", "", text(product.descriptionKey));
    const price = makeElement("div", "dialog-price", "₹" + product.price);
    price.appendChild(makeElement("small", "", text("samplePrice") + " · " + text("perCard")));
    const note = makeElement("p", "dialog-custom-note", text("customizationNote"));
    const actions = makeElement("div", "dialog-actions");
    const inquire = makeElement("button", "button button-primary", text("inquireThisSample"));
    inquire.type = "button";
    inquire.addEventListener("click", function () {
      prefillInquiryFromProduct(product);
    });
    const directions = makeElement("a", "button button-outline", text("getDirections") + " ↗");
    directions.href = config.mapsSearch;
    directions.target = "_blank";
    directions.rel = "noopener noreferrer";
    actions.append(inquire, directions);
    copy.append(meta, title, description, price, note, actions);
    dialogContent.append(imageWrap, copy);
    body.classList.add("modal-open");
    dialog.showModal();
    dialogClose.focus();
  }

  function closeDialog(skipFocusRestore) {
    if (!dialog.open) return;
    if (skipFocusRestore) lastDialogTrigger = null;
    dialog.close();
    restoreDialogState();
  }

  function restoreDialogState() {
    if (dialog.open) return;
    body.classList.remove("modal-open");
    const trigger = lastDialogTrigger;
    lastDialogTrigger = null;
    if (trigger && document.contains(trigger)) trigger.focus();
  }

  function closeMenu(restoreFocus) {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", text("menuOpenLabel"));
    if (restoreFocus) menuToggle.focus();
  }

  function updateRevealObserver(root) {
    if (!revealObserver) return;
    (root || document).querySelectorAll(".reveal:not(.js-reveal)").forEach(function (element) {
      element.classList.add("js-reveal");
      revealObserver.observe(element);
    });
  }

  let revealObserver = null;
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -25px 0px" });
    updateRevealObserver(document);
  }

  document.querySelectorAll("[data-category-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      setCategory(link.getAttribute("data-category-link"));
    });
  });

  filters.addEventListener("click", function (event) {
    const button = event.target.closest("[data-filter]");
    if (button) setCategory(button.getAttribute("data-filter"));
  });

  searchInput.addEventListener("input", function () {
    searchTerm = searchInput.value.trim();
    renderProducts();
  });

  function resetCatalogFilters() {
    searchInput.value = "";
    searchTerm = "";
    setCategory("all");
    searchInput.focus();
  }

  clearFiltersButton.addEventListener("click", resetCatalogFilters);
  if (toolbarResetButton) {
    toolbarResetButton.addEventListener("click", resetCatalogFilters);
  }

  languageButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      language = language === "en" ? "te" : "en";
      saveLanguage(language);
      applyLanguage();
    });
  });

  menuToggle.addEventListener("click", function () {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
    primaryNav.classList.toggle("is-open", !isOpen);
    menuToggle.setAttribute("aria-label", text(isOpen ? "menuOpenLabel" : "menuCloseLabel"));
    if (!isOpen) primaryNav.querySelector("a").focus();
  });

  primaryNav.addEventListener("click", function (event) {
    if (event.target.closest("a[href^='#']")) closeMenu(false);
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener("close", function () {
    restoreDialogState();
  });

  dialogClose.addEventListener("click", closeDialog);

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    closeDialog();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeDialog();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.prototype.slice.call(dialog.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function (element) {
      return !element.hasAttribute("hidden");
    });
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && !dialog.open) {
      const target = event.target;
      const isTyping = target && target.closest && target.closest("input, textarea, select, [contenteditable='true']");
      if (!isTyping) {
        event.preventDefault();
        searchInput.focus();
      }
      return;
    }
    if (event.key !== "Escape") return;
    if (dialog.open) {
      event.preventDefault();
      closeDialog();
      return;
    }
    if (menuToggle.getAttribute("aria-expanded") === "true") closeMenu(true);
  });

  window.addEventListener("scroll", function () {
    document.getElementById("site-header").classList.toggle("is-scrolled", window.scrollY > 8);
  }, { passive: true });

  const navLinks = Array.prototype.slice.call(document.querySelectorAll(".primary-nav .nav-link"));
  function setActiveNav(href) {
    navLinks.forEach(function (link) {
      const isCurrent = link.getAttribute("href") === href;
      link.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }
  setActiveNav("#home");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        setActiveNav("#" + entry.target.id);
      });
    }, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });
    navLinks.forEach(function (link) {
      const section = document.querySelector(link.getAttribute("href"));
      if (section) sectionObserver.observe(section);
    });
  }

  const inquiryForm = document.getElementById("inquiry-form");
  const inquiryName = document.getElementById("inquiry-name");
  const inquiryPhone = document.getElementById("inquiry-phone");
  const inquiryCategory = document.getElementById("inquiry-category");
  const inquiryCode = document.getElementById("inquiry-code");
  const inquiryNotes = document.getElementById("inquiry-notes");
  const inquiryStatus = document.getElementById("inquiry-status");
  const inquirySummary = document.getElementById("inquiry-summary");
  const inquirySummaryText = document.getElementById("inquiry-summary-text");
  const copySummaryButton = document.getElementById("copy-inquiry-summary");
  const mapIframe = document.getElementById("showroom-map-iframe");

  function setInquiryStatus(message, isError) {
    if (!inquiryStatus) return;
    inquiryStatus.textContent = message;
    inquiryStatus.classList.toggle("is-error", Boolean(isError));
    inquiryStatus.classList.toggle("is-success", !isError && Boolean(message));
  }

  function copyTextToClipboard(value) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(value).then(function () { return true; }, function () {
        return fallbackCopyText(value);
      });
    }
    return Promise.resolve(fallbackCopyText(value));
  }

  function fallbackCopyText(value) {
    try {
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return Boolean(ok);
    } catch (error) {
      return false;
    }
  }

  function prefillInquiryFromProduct(product) {
    closeDialog(true);
    if (inquiryCode) inquiryCode.value = product.code;
    if (inquiryCategory && product.category) inquiryCategory.value = product.category;
    setInquiryStatus(text("inquiryPrefilledStatus").replace("{code}", product.code), false);
    const contactSection = document.getElementById("contact");
    if (contactSection) contactSection.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    if (inquiryName) {
      window.setTimeout(function () { inquiryName.focus({ preventScroll: true }); }, 150);
    }
  }

  function buildInquirySummary() {
    const selectedOption = inquiryCategory && inquiryCategory.options[inquiryCategory.selectedIndex];
    const categoryLabel = selectedOption ? selectedOption.textContent.trim() : "";
    const lines = [
      config.businessName + " — " + text("inquiryOverline"),
      text("inquiryNameLabel") + ": " + inquiryName.value.trim(),
      text("inquiryPhoneLabel") + ": " + inquiryPhone.value.trim(),
      text("inquiryCategoryLabel") + ": " + categoryLabel
    ];
    if (inquiryCode && inquiryCode.value.trim()) {
      lines.push(text("inquiryCodeLabel") + ": " + inquiryCode.value.trim().toUpperCase());
    }
    if (inquiryNotes && inquiryNotes.value.trim()) {
      lines.push(text("inquiryNotesLabel") + ": " + inquiryNotes.value.trim());
    }
    return lines.join("\n");
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameVal = inquiryName.value.trim();
      const phoneVal = inquiryPhone.value.trim();
      const digitCount = phoneVal.replace(/\D/g, "").length;
      if (!nameVal) {
        setInquiryStatus(text("inquiryErrName"), true);
        inquiryName.focus();
        return;
      }
      if (digitCount < 7) {
        setInquiryStatus(text("inquiryErrPhone"), true);
        inquiryPhone.focus();
        return;
      }
      const summary = buildInquirySummary();
      inquirySummaryText.textContent = summary;
      inquirySummary.hidden = false;
      copyTextToClipboard(summary).then(function (copied) {
        setInquiryStatus(text(copied ? "inquiryCopiedStatus" : "inquiryReadyStatus"), false);
      });
    });
  }

  if (copySummaryButton) {
    copySummaryButton.addEventListener("click", function () {
      const value = inquirySummaryText ? inquirySummaryText.textContent : "";
      if (!value) return;
      copyTextToClipboard(value).then(function (copied) {
        setInquiryStatus(text(copied ? "inquiryCopiedStatus" : "inquiryReadyStatus"), false);
      });
    });
  }

  function syncMapVisibility() {
    if (!mapIframe) return;
    const offline = typeof navigator !== "undefined" && navigator.onLine === false;
    mapIframe.hidden = offline;
  }
  if (mapIframe) {
    mapIframe.addEventListener("error", function () { mapIframe.hidden = true; });
    window.addEventListener("offline", syncMapVisibility);
    window.addEventListener("online", syncMapVisibility);
    syncMapVisibility();
  }

  document.getElementById("copyright-year").textContent = String(new Date().getFullYear());
  document.querySelectorAll("[data-maps-link]").forEach(function (link) {
    link.href = config.mapsSearch;
  });
  document.querySelectorAll("[data-reference-link]").forEach(function (link) {
    link.href = config.businessReference;
  });
  applyLanguage();
})();
