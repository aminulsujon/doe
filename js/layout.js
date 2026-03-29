(function () {
  const P = {
    home: 'index.html',
    categories: 'categories.html',
    search: 'search.html',
    about: 'about.html',
    branches: 'branches.html',
    contact: 'contact.html',
    cart: 'cart.html',
    menu: 'index.html#menu',
    gallery: 'index.html#gallery',
    reviews: 'index.html#reviews',
    hero: 'index.html#hero',
    contactSection: 'index.html#contact',
  };

  function nc(page, active) {
    const base =
      'transition ' +
      (page === active ? 'text-orange-500 font-semibold' : 'hover:text-orange-500');
    return base;
  }

  function topBar() {
    return `
  <div class="bg-orange-50 border-b border-orange-100 py-2 px-4 md:px-8 text-sm">
    <div class="container mx-auto flex flex-wrap justify-between items-center gap-2">
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex items-center gap-1 text-orange-700">
          <i class="fas fa-phone-alt text-orange-600"></i>
          <span data-i18n="phone">+880 1712 345678</span>
        </div>
        <div class="hidden sm:flex items-center gap-1 text-orange-700">
          <i class="fas fa-map-marker-alt text-orange-600"></i>
          <span data-i18n="location_short">📍 Banglamotor | Panthopath, Dhaka</span>
        </div>
        <div class="flex items-center gap-1 text-orange-700">
          <i class="far fa-clock"></i>
          <span data-i18n="hours">10:00 AM – 11:00 PM</span>
        </div>
      </div>
      <div class="flex items-center gap-3 md:gap-4 flex-wrap justify-end">
        <form action="${P.search}" method="get" class="relative flex items-center">
          <input type="text" name="q" id="searchInput" placeholder="Search burger, lunch box..." class="pl-9 pr-3 py-1 rounded-full border border-orange-200 bg-white w-40 md:w-56 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm">
          <button type="submit" class="absolute left-3 top-2 text-orange-400 text-sm p-0 border-0 bg-transparent cursor-pointer" aria-label="Search"><i class="fas fa-search"></i></button>
        </form>
        <label class="sr-only" for="themeSelect" data-i18n="theme_label">Color theme</label>
        <select id="themeSelect" class="bg-white border border-orange-300 text-orange-700 rounded-full text-xs font-medium pl-2 pr-2 py-1 max-w-[10rem] focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer shadow-sm" title="Theme">
          <option value="orange" data-i18n="theme_orange">Sunset Orange</option>
          <option value="ocean" data-i18n="theme_ocean">Ocean Teal</option>
          <option value="forest" data-i18n="theme_forest">Forest Green</option>
          <option value="berry" data-i18n="theme_berry">Berry Rose</option>
        </select>
        <button type="button" id="langToggle" class="bg-white border border-orange-300 text-orange-600 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow-sm hover:bg-orange-50 transition">
          <i class="fas fa-globe"></i> <span id="langBtnText">EN</span>
        </button>
        <div class="flex gap-2">
          <i class="fab fa-facebook-f text-orange-600 hover:text-orange-800 cursor-pointer transition"></i>
          <i class="fab fa-instagram text-orange-600 hover:text-orange-800 cursor-pointer transition"></i>
        </div>
      </div>
    </div>
  </div>`;
  }

  function mainHeader(active) {
    return `
  <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-100">
    <div class="container mx-auto px-4 py-3 flex justify-between items-center">
      <a href="${P.home}" class="flex items-center gap-2">
        <i class="fas fa-utensils text-3xl text-orange-500"></i>
        <div>
          <span class="text-2xl font-heading font-extrabold tracking-tight text-gray-800">Dayoff<span class="text-orange-500">Express</span></span>
          <p class="text-xs text-gray-500 -mt-1" data-i18n="tagline">Fast Food · Office Lunch Box</p>
        </div>
      </a>

      <nav class="hidden lg:flex gap-6 font-medium text-sm xl:gap-8 xl:text-base">
        <a href="${P.hero}" class="${nc('home', active)}" data-i18n="nav_home">Home</a>
        <a href="${P.categories}" class="${nc('categories', active)}" data-i18n="nav_categories">Categories</a>
        <a href="${P.search}" class="${nc('search', active)}" data-i18n="nav_search">Search</a>
        <a href="${P.menu}" class="${nc('menu', active)}" data-i18n="nav_menu">Menu</a>
        <a href="${P.gallery}" class="${nc('gallery', active)}" data-i18n="nav_gallery">Gallery</a>
        <a href="${P.about}" class="${nc('about', active)}" data-i18n="nav_about">About</a>
        <a href="${P.branches}" class="${nc('branches', active)}" data-i18n="nav_branches">Branches</a>
        <a href="${P.contact}" class="${nc('contact', active)}" data-i18n="nav_contact">Contact</a>
      </nav>

      <div class="flex items-center gap-3 md:gap-4">
        <a href="${P.cart}" class="relative group" title="Cart">
          <i class="fas fa-shopping-bag text-2xl text-gray-700"></i>
          <span class="cart-badge absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full min-w-[1.25rem] h-5 px-1 flex items-center justify-center">0</span>
        </a>
        <button type="button" id="mobileMenuBtn" class="lg:hidden text-2xl text-gray-700 focus:outline-none" aria-label="Menu">
          <i class="fas fa-bars"></i>
        </button>
        <a href="${P.categories}" class="hidden lg:inline-flex btn-gradient-primary text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md ripple-btn items-center gap-1" data-i18n="order_now_btn">Order Now <i class="fas fa-arrow-right ml-1"></i></a>
      </div>
    </div>

    <div id="mobileMenu" class="mobile-menu lg:hidden bg-white/95 backdrop-blur-sm border-t border-orange-100">
      <div class="flex flex-col px-4 pb-4 space-y-3">
        <a href="${P.hero}" class="py-2 ${nc('home', active)} font-medium" data-i18n="nav_home">Home</a>
        <a href="${P.categories}" class="py-2 ${nc('categories', active)} font-medium" data-i18n="nav_categories">Categories</a>
        <a href="${P.search}" class="py-2 ${nc('search', active)} font-medium" data-i18n="nav_search">Search</a>
        <a href="${P.menu}" class="py-2 ${nc('menu', active)} font-medium" data-i18n="nav_menu">Menu</a>
        <a href="${P.gallery}" class="py-2 ${nc('gallery', active)} font-medium" data-i18n="nav_gallery">Gallery</a>
        <a href="${P.about}" class="py-2 ${nc('about', active)} font-medium" data-i18n="nav_about">About</a>
        <a href="${P.branches}" class="py-2 ${nc('branches', active)} font-medium" data-i18n="nav_branches">Branches</a>
        <a href="${P.contact}" class="py-2 ${nc('contact', active)} font-medium" data-i18n="nav_contact">Contact</a>
        <a href="${P.cart}" class="py-2 ${nc('cart', active)} font-medium" data-i18n="nav_cart">Cart</a>
        <a href="${P.categories}" class="btn-gradient-primary text-white py-2 rounded-full text-center w-full font-semibold" data-i18n="order_now_btn">Order Now</a>
      </div>
    </div>
  </header>`;
  }

  function footer() {
    return `
  <footer class="bg-gray-900 text-gray-300 pt-12 pb-6 mt-auto">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div class="flex items-center gap-2 mb-3">
            <i class="fas fa-utensils text-2xl text-orange-400"></i>
            <span class="text-xl font-bold text-white">Dayoff<span class="text-orange-400">Express</span></span>
          </div>
          <p data-i18n="footer_desc">Your favorite fast food & office lunch partner in Dhaka.</p>
        </div>
        <div>
          <h4 class="text-white font-semibold mb-3" data-i18n="footer_quicklinks">Quick Links</h4>
          <ul class="space-y-2">
            <li><a href="${P.categories}" data-i18n="footer_menu" class="hover:text-orange-400 transition">Menu</a></li>
            <li><a href="${P.search}" class="hover:text-orange-400 transition" data-i18n="nav_search">Search</a></li>
            <li><a href="index.html#menu" data-i18n="footer_lunchbox" class="hover:text-orange-400 transition">Lunch Box Plans</a></li>
            <li><a href="${P.contact}" data-i18n="footer_corporate" class="hover:text-orange-400 transition">Corporate Order</a></li>
            <li><a href="${P.contact}" data-i18n="footer_track" class="hover:text-orange-400 transition">Track Order</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-semibold mb-3" data-i18n="footer_contact">Contact</h4>
          <p><i class="fas fa-phone-alt mr-2"></i> +880 1712 345678</p>
          <p><i class="fas fa-envelope mr-2"></i> hello@dayoffexpress.com</p>
          <p><i class="fas fa-map-marker-alt mr-2"></i> <span data-i18n="footer_address">Banglamotor | Panthopath, Dhaka</span></p>
        </div>
        <div>
          <h4 class="text-white font-semibold mb-3" data-i18n="footer_follow">Follow Us</h4>
          <div class="flex gap-4 text-xl">
            <i class="fab fa-facebook-f hover:text-orange-400 cursor-pointer"></i>
            <i class="fab fa-instagram hover:text-orange-400 cursor-pointer"></i>
            <i class="fab fa-whatsapp hover:text-orange-400 cursor-pointer"></i>
          </div>
          <div class="mt-4">
            <p class="text-sm" data-i18n="footer_app">📱 Download our App</p>
            <div class="flex gap-2 mt-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" class="h-8">
            </div>
          </div>
        </div>
      </div>
      <div class="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
        &copy; 2026 Dayoff Express. All rights reserved.
      </div>
    </div>
  </footer>`;
  }

  window.DayoffLayout = {
    mount(targetHeader, targetFooter, activePage) {
      const h = document.querySelector(targetHeader);
      const f = document.querySelector(targetFooter);
      if (h) h.innerHTML = topBar() + mainHeader(activePage || 'home');
      if (f) f.innerHTML = footer();
    },
  };
})();
