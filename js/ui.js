(function () {
  window.DayoffUI = {
    /**
     * Page title strip (shared “box” design).
     */
    pageHero(titleKey, subtitleKey) {
      return `
<section class="doe-page-hero py-10 md:py-14">
  <div class="container mx-auto px-4 text-center max-w-3xl">
    <h1 class="text-3xl md:text-4xl font-heading font-bold text-gray-900" data-i18n="${titleKey}">—</h1>
    <p class="text-gray-600 mt-2" data-i18n="${subtitleKey}">—</p>
    <div class="w-24 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mt-4 rounded-full"></div>
  </div>
</section>`;
    },

    productCard(p) {
      const tagHtml = p.tag
        ? `<span class="absolute top-2 right-2 bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full" data-i18n="bestseller">Bestseller</span>`
        : '';
      return `
<div class="doe-surface overflow-hidden flex flex-col h-full">
  <a href="product.html?id=${encodeURIComponent(p.id)}" class="relative block h-44 bg-gradient-to-br from-orange-100 to-orange-50">
    ${tagHtml}
    <img src="${p.image}" alt="" class="w-full h-full object-contain p-2">
  </a>
  <div class="p-4 flex flex-col flex-grow">
    <a href="product.html?id=${encodeURIComponent(p.id)}" class="font-bold text-gray-900 hover:text-orange-600">${escapeHtml(p.name)}</a>
    <p class="text-orange-600 font-bold mt-1">৳${p.price}</p>
    <p class="text-gray-500 text-sm mt-2 line-clamp-2">${escapeHtml(p.description)}</p>
    <div class="mt-4 flex gap-2 mt-auto">
      <a href="product.html?id=${encodeURIComponent(p.id)}" class="flex-1 text-center border border-orange-200 text-orange-700 py-2 rounded-full text-sm font-semibold hover:bg-orange-50 transition" data-i18n="view_details">Details</a>
      <button type="button" class="flex-1 btn-gradient-primary text-white py-2 rounded-full text-sm font-semibold add-to-cart-quick" data-product-id="${escapeHtml(p.id)}" data-i18n="add_to_cart">Add</button>
    </div>
  </div>
</div>`;
    },
  };

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
