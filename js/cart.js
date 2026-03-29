(function () {
  const STORAGE_KEY = 'dayoff_cart';

  function read() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function write(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('dayoff-cart-change', { detail: { items } }));
  }

  function normalizeItem(item) {
    return {
      id: item.id,
      name: item.name,
      price: Number(item.price),
      image: item.image || '',
      qty: Math.max(1, Number(item.qty) || 1),
    };
  }

  window.DayoffCart = {
    getItems() {
      return read();
    },

    getTotalQty() {
      return read().reduce((sum, i) => sum + (Number(i.qty) || 0), 0);
    },

    getSubtotal() {
      return read().reduce((sum, i) => sum + (Number(i.price) || 0) * (Number(i.qty) || 0), 0);
    },

    add(product, qty) {
      const q = Math.max(1, Number(qty) || 1);
      const items = read();
      const idx = items.findIndex((i) => i.id === product.id);
      const base = normalizeItem({ ...product, qty: q });
      if (idx >= 0) {
        items[idx].qty = (Number(items[idx].qty) || 0) + q;
        items[idx].price = base.price;
        items[idx].name = base.name;
        items[idx].image = base.image;
      } else {
        items.push(base);
      }
      write(items);
    },

    setQty(id, qty) {
      const q = Number(qty);
      let items = read();
      if (q <= 0) {
        items = items.filter((i) => i.id !== id);
      } else {
        const it = items.find((i) => i.id === id);
        if (it) it.qty = q;
      }
      write(items);
    },

    remove(id) {
      write(read().filter((i) => i.id !== id));
    },

    clear() {
      write([]);
    },

    onChange(fn) {
      const handler = (e) => fn(e.detail.items);
      window.addEventListener('dayoff-cart-change', handler);
      return () => window.removeEventListener('dayoff-cart-change', handler);
    },
  };
})();
