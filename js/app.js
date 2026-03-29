(function () {
  function toast(msg) {
    const t = document.createElement('div');
    t.textContent = msg;
    t.className =
      'fixed bottom-20 right-5 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg z-[100] text-sm';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1800);
  }

  function syncCartBadges() {
    const n = window.DayoffCart.getTotalQty();
    document.querySelectorAll('.cart-badge').forEach((el) => {
      el.textContent = String(n);
    });
  }

  function bindLayoutChrome(activePage) {
    window.DayoffLayout.mount('#site-header', '#site-footer', activePage);
    window.DayoffI18n.init();
    window.DayoffI18n.applyLanguage(window.DayoffI18n.getLang());

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => window.DayoffI18n.toggleLanguage());
    }

    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => mobileMenu.classList.remove('open'));
      });
    }

    syncCartBadges();
    window.DayoffCart.onChange(() => syncCartBadges());

    if (window.DayoffTheme && typeof window.DayoffTheme.bind === 'function') {
      window.DayoffTheme.bind();
    }
  }

  function wireHomeMenuCards() {
    document.querySelectorAll('.menu-card').forEach((card) => {
      const incrementBtn = card.querySelector('.increment');
      const decrementBtn = card.querySelector('.decrement');
      const qtySpan = card.querySelector('.qty');
      const addBtn = card.querySelector('.add-to-cart');
      const pid = card.getAttribute('data-product-id');
      if (!pid || !addBtn) return;
      const product = window.DayoffProducts.getById(pid);
      if (!product) return;

      let qty = 1;
      const updateQtyDisplay = () => {
        if (qtySpan) qtySpan.textContent = String(qty);
      };
      if (decrementBtn) {
        decrementBtn.addEventListener('click', () => {
          if (qty > 1) qty--;
          updateQtyDisplay();
        });
      }
      if (incrementBtn) {
        incrementBtn.addEventListener('click', () => {
          qty++;
          updateQtyDisplay();
        });
      }
      addBtn.addEventListener('click', () => {
        window.DayoffCart.add(product, qty);
        const msg =
          window.DayoffI18n.getLang() === 'bn'
            ? `✓ কার্টে ${qty}টি যোগ হয়েছে`
            : `✓ Added ${qty} to cart`;
        toast(msg);
        qty = 1;
        updateQtyDisplay();
      });
    });
  }

  function wireQuickAddButtons(scope) {
    const root = scope || document;
    root.querySelectorAll('.add-to-cart-quick').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-product-id');
        const product = window.DayoffProducts.getById(id);
        if (!product) return;
        window.DayoffCart.add(product, 1);
        toast(
          window.DayoffI18n.getLang() === 'bn'
            ? '✓ কার্টে যোগ হয়েছে'
            : '✓ Added to cart'
        );
      });
    });
  }

  window.DayoffApp = {
    start(activePage) {
      bindLayoutChrome(activePage);
    },

    startHome() {
      bindLayoutChrome('home');
      wireHomeMenuCards();
      wireQuickAddButtons(document);
    },

    startBrowse(activePage) {
      bindLayoutChrome(activePage);
      wireQuickAddButtons(document);
    },

    injectPageHero(titleKey, subtitleKey) {
      const el = document.getElementById('page-hero');
      if (!el || !window.DayoffUI) return;
      el.innerHTML = window.DayoffUI.pageHero(titleKey, subtitleKey);
      window.DayoffI18n.applyLanguage(window.DayoffI18n.getLang());
    },

    renderProducts(containerSelector, list) {
      const el = document.querySelector(containerSelector);
      if (!el || !window.DayoffUI) return;
      el.innerHTML = list.map((p) => window.DayoffUI.productCard(p)).join('');
      window.DayoffI18n.applyLanguage(window.DayoffI18n.getLang());
      wireQuickAddButtons(el);
    },

    syncCartBadges,
    toast,
    wireQuickAddButtons,
  };
})();
