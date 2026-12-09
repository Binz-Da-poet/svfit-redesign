// ============================================================================
// SVFIT GYM — Redesigned Homepage Interactive Script
// Real product catalog & assets from svfitshop.com
// ============================================================================

const JPY_TO_VND = 170; // Reference rate for Vietnam store preview

const PRODUCTS = [
  // --- DEALS & BEST SELLERS ---
  {
    id: 'combo-whey-eaa',
    sections: ['deals', 'whey'],
    title: 'COMBO V1 WHEY PROTEIN 3KG + V1 EAA+ – Hỗ Trợ Tăng Cơ, Phục Hồi',
    image: 'https://svfitshop.com/wp-content/uploads/2026/10/5f43a3db-6a86-4272-aa56-2a6754b646e0-800x800.png',
    url: 'https://svfitshop.com/cua-hang/combo-tiet-kiem/combo-v1-whey-protein-3kg-v1-eaa-ho-tro-tang-co-phuc-hoi/',
    priceJpy: 20500,
    oldPriceJpy: 23000,
    badge: '-11%',
    badgeType: 'sale',
    rating: 4.9,
    reviews: 142,
    spec: 'Combo 3kg + EAA+',
    flavors: ['Dưa lưới', 'Trà sữa', 'Sữa chua'],
    inStock: true
  },
  {
    id: 'combo-tang-can-tiet-kiem',
    sections: ['deals', 'mass'],
    title: 'Combo Tăng Cân Tăng Cơ Tiết Kiệm Cùng V1 Nutrition',
    image: 'https://svfitshop.com/wp-content/uploads/2024/11/V1-PRO-33-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/tang-can-tang-co-nac-cung-v1-nutrition/',
    priceJpy: 28500,
    oldPriceJpy: 31860,
    badge: '-11%',
    badgeType: 'sale',
    rating: 5.0,
    reviews: 96,
    spec: 'Combo Tiết Kiệm',
    flavors: ['Socola', 'Trà sữa'],
    inStock: true
  },
  {
    id: 'shaker-700ml',
    sections: ['deals'],
    title: 'Bình Lắc Thể Thao Shaker 700ml Chống Rò Rỉ',
    image: 'https://svfitshop.com/wp-content/uploads/2017/10/Anh-dang-web-15-800x671.png',
    url: 'https://svfitshop.com/cua-hang/quan-ao-phu-kien/myprotein-shaker-700ml/',
    priceJpy: 1000,
    oldPriceJpy: 1500,
    badge: '-33%',
    badgeType: 'sale',
    rating: 4.8,
    reviews: 215,
    spec: '700ml · BPA Free',
    flavors: [],
    inStock: true
  },
  {
    id: 'v1-whey-grass-fed-3kg',
    sections: ['deals', 'whey'],
    title: 'V1 Whey Protein Grass-Fed 3kg (100 Servings) – Made In Japan',
    image: 'https://svfitshop.com/wp-content/uploads/2020/09/V1-PRO-5-800x671.png',
    url: 'https://svfitshop.com/cua-hang/whey-protein/v1-whey-protein-grass-fed-3kg-100serving-made-in-japan/',
    priceJpy: 17480,
    oldPriceJpy: null,
    badge: 'BÁN CHẠY',
    badgeType: 'best',
    rating: 4.9,
    reviews: 318,
    spec: '3kg · 100 lần dùng',
    flavors: ['Dưa lưới', 'Sữa chua', 'Trà sữa'],
    inStock: true
  },

  // --- WHEY PROTEIN ---
  {
    id: 'v1-pure-whey-1kg',
    sections: ['whey'],
    title: 'V1 Pure Whey Protein 1kg – Giảm 99% Lactose – Sản Xuất Tại Nhật Bản',
    image: 'https://svfitshop.com/wp-content/uploads/2026/10/V1-PURE-YOGURT-800x671.png',
    url: 'https://svfitshop.com/cua-hang/whey-protein/v1-pure-whey-protein-1kg-giam-99-lactose-san-xuat-tai-nhat-ban/',
    priceJpy: 7130,
    oldPriceJpy: null,
    badge: '99% ÍT LACTOSE',
    badgeType: 'best',
    rating: 4.9,
    reviews: 184,
    spec: '1kg · 33 lần dùng',
    flavors: ['Sữa chua', 'Dưa lưới'],
    inStock: true
  },
  {
    id: 'v1-whey-grass-fed-900g',
    sections: ['whey'],
    title: 'V1 Whey Protein Grass-Fed 900g (30 Servings) – Made In Japan',
    image: 'https://svfitshop.com/wp-content/uploads/2026/09/59-1-800x671.png',
    url: 'https://svfitshop.com/cua-hang/whey-protein/v1-whey-protein-grass-fed-900g-30servings-made-in-japan/',
    priceJpy: 6580,
    oldPriceJpy: null,
    badge: 'GRASS-FED',
    badgeType: 'best',
    rating: 4.9,
    reviews: 127,
    spec: '900g · 30 lần dùng',
    flavors: ['Trà sữa', 'Dưa lưới', 'Sữa chua'],
    inStock: true
  },

  // --- MASS GAINER (4 in-stock + 3 optional out-of-stock) ---
  {
    id: 'dinh-duong-nguoi-gay',
    sections: ['mass'],
    title: 'Dinh Dưỡng Cho Người Gầy (V1 Mass + Omega + D3K2)',
    image: 'https://svfitshop.com/wp-content/uploads/2026/06/Anh-dang-web-47-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/dinh-duong-cho-nguoi-gay-v1-mass-omega-d3k2/',
    priceJpy: 16400,
    priceMaxJpy: 17300,
    oldPriceJpy: null,
    badge: 'BÁN CHẠY',
    badgeType: 'best',
    rating: 4.9,
    reviews: 112,
    spec: 'Combo 3 món',
    flavors: ['Socola', 'Chanh'],
    inStock: true
  },
  {
    id: 'combo-tang-can-khoe-manh',
    sections: ['mass'],
    title: 'Combo Tăng Cân Khỏe Mạnh (V1 Mass + Omega 200v + ZMA)',
    image: 'https://svfitshop.com/wp-content/uploads/2023/10/Anh-dang-web-48-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/set-tang-can-cho-nguoi-gay-v1-mass-omega-200v-zma/',
    priceJpy: 18900,
    oldPriceJpy: null,
    badge: null,
    badgeType: null,
    rating: 4.8,
    reviews: 74,
    spec: 'Mass + Omega + ZMA',
    flavors: ['Socola'],
    inStock: true
  },
  {
    id: 'v1-mass-gainer-3kg',
    sections: ['mass'],
    title: 'V1 Mass Gainer 3kg – Siêu Tăng Cân Tăng Cơ Nạc Số 1 Nhật Bản',
    image: 'https://svfitshop.com/wp-content/uploads/2026/06/Anh-dang-web-6-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/v1-mass-gainer-3kg/',
    priceJpy: 8900,
    oldPriceJpy: null,
    badge: 'MADE IN JAPAN',
    badgeType: 'best',
    rating: 4.9,
    reviews: 203,
    spec: '3kg · Giàu Calo',
    flavors: ['Socola', 'Trà sữa'],
    inStock: true
  },
  {
    id: 'bo-sung-nac-oos',
    sections: ['mass'],
    title: 'Bổ Sung Dinh Dưỡng – Cải Thiện Hấp Thu (V1 Mass + Omega 200v + NAC 100v)',
    image: 'https://svfitshop.com/wp-content/uploads/2023/04/Anh-dang-web-1-1-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/set-tang-can-cung-v1/',
    priceJpy: 16800,
    oldPriceJpy: null,
    badge: 'HẾT HÀNG',
    badgeType: 'oos',
    rating: 4.8,
    reviews: 41,
    spec: 'Combo 3 món',
    flavors: [],
    inStock: false
  },
  {
    id: 'myprotein-malto-oos',
    sections: ['mass'],
    title: 'Myprotein Maltodextrin Carbs Bổ Sung Tinh Bột Giúp Tăng Cân Nhanh 2,5Kg',
    image: 'https://svfitshop.com/wp-content/uploads/2023/01/e71c4f0d-9c12-4a78-84bc-a70205ae16e4-800x670.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/myprotein-maltodextrin-carbs-bo-sung-tinh-bot-giup-tang-can-nhanh-25kg/',
    priceJpy: 6000,
    oldPriceJpy: null,
    badge: 'HẾT HÀNG',
    badgeType: 'oos',
    rating: 4.7,
    reviews: 33,
    spec: '2.5kg · Carbs',
    flavors: [],
    inStock: false
  },
  {
    id: 'combo-tai-nha-oos',
    sections: ['mass'],
    title: 'Combo Tăng Cân & Tập Luyện Tại Nhà (V1 Mass + Omega + V1 EAA + Dây)',
    image: 'https://svfitshop.com/wp-content/uploads/2022/12/Anh-dang-web-4-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/combo-tang-can-tap-luyen-tai-nha-v1-mass-omega-v1-eaa-day/',
    priceJpy: 20000,
    oldPriceJpy: 22280,
    badge: 'HẾT HÀNG',
    badgeType: 'oos',
    rating: 4.9,
    reviews: 52,
    spec: 'Combo 4 món',
    flavors: [],
    inStock: false
  }
];

// Blog posts — fixed missing thumbnails for the 2 October 2026 articles!
const BLOG_POSTS = [
  {
    title: 'Whey Grass-Fed là gì? Khác gì whey thông thường?',
    date: '9 Tháng 10, 2026',
    category: 'Kiến thức Whey',
    image: 'https://svfitshop.com/wp-content/uploads/2020/09/589423f7-7682-4964-9a18-9e82a0338116-1024x1024.png',
    link: 'https://svfitshop.com/whey-grass-fed-la-gi-khac-gi-whey-thong-thuong/'
  },
  {
    title: 'Combo V1 Protein + EAA+ giá ưu đãi tại SVFITSHOP',
    date: '9 Tháng 10, 2026',
    category: 'Khuyến mãi Nhật Bản',
    image: 'https://svfitshop.com/wp-content/uploads/2026/10/5f43a3db-6a86-4272-aa56-2a6754b646e0-800x800.png',
    link: 'https://svfitshop.com/combo-v1-protein-eaa-khuyen-mai-thang-10/'
  },
  {
    title: 'Probiotics – Lợi khuẩn đường ruột và những điều gymer nên biết',
    date: '21 Tháng 10, 2023',
    category: 'Dinh dưỡng',
    image: 'https://svfitshop.com/wp-content/uploads/2017/10/multivitamin-90v-nutri.jpg',
    link: 'https://svfitshop.com/probiotics-loi-khuan-va-nhung-dieu-nen-biet/'
  },
  {
    title: 'V1 Mass Gainer đạt chứng nhận Hiệp hội thanh tra vệ sinh ATTP Nhật Bản',
    date: '21 Tháng 10, 2023',
    category: 'Chứng nhận chất lượng',
    image: 'https://svfitshop.com/wp-content/uploads/2022/10/V1-MASS-LEMON-NUTRI--768x644.png',
    link: 'https://svfitshop.com/v1-mass-gainer-duoc-hiep-hoi-thanh-tra-ve-sinh-an-toan-thuc-pham-nhat-ban-cap-va-chung-nhan/'
  }
];

// ============================================================================
// Application State
// ============================================================================
const state = {
  store: localStorage.getItem('svfit_store') || 'jp',
  wishlist: new Set(JSON.parse(localStorage.getItem('svfit_wishlist') || '[]')),
  cart: JSON.parse(localStorage.getItem('svfit_cart') || '[]'),
  selectedFlavors: {},
  couponApplied: false,
  showOosMass: false
};

// ============================================================================
// Helpers
// ============================================================================
function formatPrice(jpy) {
  if (state.store === 'vn') {
    const vnd = Math.round((jpy * JPY_TO_VND) / 1000) * 1000;
    return vnd.toLocaleString('vi-VN') + '₫';
  }
  return '¥' + jpy.toLocaleString('en-US');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function saveState() {
  localStorage.setItem('svfit_store', state.store);
  localStorage.setItem('svfit_wishlist', JSON.stringify([...state.wishlist]));
  localStorage.setItem('svfit_cart', JSON.stringify(state.cart));
}

// ============================================================================
// Renderers
// ============================================================================
function renderProductCard(p) {
  const isWished = state.wishlist.has(p.id);
  const chosenFlavor = state.selectedFlavors[p.id] || (p.flavors[0] || '');
  const priceText = p.priceMaxJpy
    ? `${formatPrice(p.priceJpy)} – ${formatPrice(p.priceMaxJpy)}`
    : formatPrice(p.priceJpy);

  const badgeHtml = p.badge
    ? `<span class="product-badge ${p.badgeType === 'best' ? 'badge-best' : p.badgeType === 'oos' ? 'badge-oos' : ''}">${p.badge}</span>`
    : '';

  const flavorsHtml = p.flavors.length
    ? `<div class="flavor-row" role="group" aria-label="Chọn hương vị">
        ${p.flavors
          .map(
            (f) => `<button type="button" class="flavor-chip ${chosenFlavor === f ? 'active' : ''}" data-product-id="${p.id}" data-flavor="${f}">${f}</button>`
          )
          .join('')}
      </div>`
    : `<div class="flavor-row"></div>`;

  return `
    <article class="product-card ${p.inStock ? '' : 'is-oos'}">
      <div class="product-media">
        <a href="${p.url}" target="_blank" rel="noopener">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </a>
        ${badgeHtml}
        <button class="wish-btn ${isWished ? 'active' : ''}" type="button" data-wish-id="${p.id}" aria-label="Yêu thích ${p.title}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span class="product-rating"><span class="star">★</span> ${p.rating.toFixed(1)} <span class="muted">(${p.reviews})</span></span>
          <span class="product-spec-pill">${p.spec}</span>
        </div>
        <h3 class="product-title">
          <a href="${p.url}" target="_blank" rel="noopener">${p.title}</a>
        </h3>
        ${flavorsHtml}
        <div class="product-price-row">
          <span class="price-current ${p.oldPriceJpy ? 'is-sale' : ''}">${priceText}</span>
          ${p.oldPriceJpy ? `<span class="price-old">${formatPrice(p.oldPriceJpy)}</span>` : ''}
        </div>
        <button class="add-cart-btn" type="button" data-add-id="${p.id}" ${p.inStock ? '' : 'disabled'}>
          ${
            p.inStock
              ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> Thêm vào giỏ`
              : 'Tạm hết hàng'
          }
        </button>
      </div>
    </article>
  `;
}

function renderAllSections() {
  const deals = PRODUCTS.filter((p) => p.sections.includes('deals') && p.inStock);
  const whey = PRODUCTS.filter((p) => p.sections.includes('whey') && p.inStock);
  const mass = PRODUCTS.filter(
    (p) => p.sections.includes('mass') && (state.showOosMass || p.inStock)
  );

  document.getElementById('dealsGrid').innerHTML = deals.map(renderProductCard).join('');
  document.getElementById('wheyGrid').innerHTML = whey.map(renderProductCard).join('');
  document.getElementById('massGrid').innerHTML = mass.map(renderProductCard).join('');

  document.getElementById('blogGrid').innerHTML = BLOG_POSTS.map(
    (post) => `
      <article class="blog-card">
        <a href="${post.link}" target="_blank" rel="noopener" class="blog-thumb">
          <img src="${post.image}" alt="${post.title}" loading="lazy" />
        </a>
        <div class="blog-body">
          <span class="blog-cat">${post.category}</span>
          <h3 class="blog-title">
            <a href="${post.link}" target="_blank" rel="noopener">${post.title}</a>
          </h3>
          <span class="blog-date">${post.date}</span>
        </div>
      </article>
    `
  ).join('');
}

function renderStoreUI() {
  const isJP = state.store === 'jp';
  document.getElementById('activeFlag').textContent = isJP ? '🇯🇵' : '🇻🇳';
  document.getElementById('activeStoreLabel').textContent = isJP ? 'Nhật Bản (¥)' : 'Việt Nam (₫)';
  document.getElementById('trustShippingNote').textContent = isJP
    ? 'Ship toàn Nhật Bản, hỗ trợ COD nhận hàng trả tiền'
    : 'Giao nhanh toàn quốc Việt Nam · Thanh toán COD / Chuyển khoản';

  document.querySelectorAll('[data-store], [data-choose-store]').forEach((btn) => {
    const val = btn.dataset.store || btn.dataset.chooseStore;
    btn.classList.toggle('active', val === state.store);
  });
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('cartDrawerCount').textContent = `(${totalQty})`;
  document.getElementById('wishlistCount').textContent = state.wishlist.size;

  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <p>Giỏ hàng của bạn đang trống.<br/>Thêm sản phẩm V1 Nutrition để nhận ưu đãi 10% với mã <strong>SVFIT</strong>!</p>
      </div>
    `;
    footer.hidden = true;
    return;
  }

  footer.hidden = false;
  container.innerHTML = state.cart
    .map((item, idx) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return '';
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.title}" />
          <div class="cart-item-info">
            <div class="cart-item-title">${product.title}</div>
            ${item.flavor ? `<div class="cart-item-flavor">Hương vị: ${item.flavor}</div>` : ''}
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" data-qty-delta="-1" data-cart-idx="${idx}" aria-label="Giảm số lượng">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-delta="1" data-cart-idx="${idx}" aria-label="Tăng số lượng">+</button>
              </div>
              <strong>${formatPrice(product.priceJpy * item.qty)}</strong>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const subtotal = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.priceJpy * item.qty : 0);
  }, 0);

  const discount = state.couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);
  document.getElementById('cartDiscountRow').hidden = !state.couponApplied;
  document.getElementById('cartDiscountAmount').textContent = '-' + formatPrice(discount);
  document.getElementById('cartTotal').textContent = formatPrice(total);
}

// ============================================================================
// Interactions & Event Listeners
// ============================================================================
function setStore(storeCode) {
  state.store = storeCode;
  saveState();
  renderStoreUI();
  renderAllSections();
  renderCart();
  showToast(
    storeCode === 'jp'
      ? 'Đã chuyển sang Store Nhật Bản (JPY ¥)'
      : 'Đã chuyển sang Store Việt Nam (VND ₫)'
  );
}

function openCart() {
  document.getElementById('cartBackdrop').hidden = false;
  document.getElementById('cartDrawer').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartBackdrop').hidden = true;
  document.getElementById('cartDrawer').hidden = true;
  document.body.style.overflow = '';
}

function openMobileNav() {
  document.getElementById('mobileNavBackdrop').hidden = false;
  document.getElementById('mobileDrawer').hidden = false;
  document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  document.getElementById('mobileNavBackdrop').hidden = true;
  document.getElementById('mobileDrawer').hidden = true;
  document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function bindEvents() {
  // Delegated product card clicks (Wishlist, Flavor, Add to Cart)
  document.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wish-id]');
    if (wishBtn) {
      const id = wishBtn.dataset.wishId;
      if (state.wishlist.has(id)) {
        state.wishlist.delete(id);
        showToast('Đã bỏ khỏi danh sách yêu thích');
      } else {
        state.wishlist.add(id);
        showToast('Đã thêm vào danh sách yêu thích ♥');
      }
      saveState();
      renderAllSections();
      renderCart();
      return;
    }

    const flavorBtn = e.target.closest('[data-flavor]');
    if (flavorBtn) {
      state.selectedFlavors[flavorBtn.dataset.productId] = flavorBtn.dataset.flavor;
      renderAllSections();
      return;
    }

    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      const id = addBtn.dataset.addId;
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product || !product.inStock) return;
      const flavor = state.selectedFlavors[id] || product.flavors[0] || '';
      const existing = state.cart.find((item) => item.id === id && item.flavor === flavor);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({ id, flavor, qty: 1 });
      }
      saveState();
      renderCart();
      openCart();
      showToast(`Đã thêm "${product.title.slice(0, 32)}..." vào giỏ`);
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.cartIdx);
      const delta = Number(qtyBtn.dataset.qtyDelta);
      if (state.cart[idx]) {
        state.cart[idx].qty += delta;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        saveState();
        renderCart();
      }
    }
  });

  // Coupon Copy Button (Hero)
  const copyBtn = document.getElementById('copyCouponBtn');
  copyBtn.addEventListener('click', async () => {
    const code = copyBtn.dataset.code;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback for non-HTTPS local preview
    }
    copyBtn.classList.add('copied');
    copyBtn.querySelector('span').textContent = 'ĐÃ SAO CHÉP!';
    showToast(`Đã sao chép mã giảm 10%: ${code}`);
    setTimeout(() => {
      copyBtn.classList.remove('copied');
      copyBtn.querySelector('span').textContent = 'SAO CHÉP';
    }, 2200);
  });

  // Cart Coupon Apply
  document.getElementById('applyCartCouponBtn').addEventListener('click', () => {
    const val = document.getElementById('cartCouponInput').value.trim().toUpperCase();
    if (val === 'SVFIT' || val === 'SVFITSHOP') {
      state.couponApplied = true;
      renderCart();
      showToast('Áp dụng mã SVFIT thành công — Giảm 10%!');
    } else {
      showToast('Mã chưa hợp lệ. Hãy thử nhập mã: SVFIT');
    }
  });

  // OOS Toggle for Mass Gainer
  document.getElementById('toggleOosMass').addEventListener('change', (e) => {
    state.showOosMass = e.target.checked;
    renderAllSections();
  });

  // Cart Drawer
  document.getElementById('cartTriggerBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  document.getElementById('cartBackdrop').addEventListener('click', closeCart);

  // Mobile Nav Drawer
  document.getElementById('mobileMenuBtn').addEventListener('click', openMobileNav);
  document.getElementById('closeMobileNav').addEventListener('click', closeMobileNav);
  document.getElementById('mobileNavBackdrop').addEventListener('click', closeMobileNav);
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });

  // Store Switcher Modal & Buttons
  const storeModal = document.getElementById('storeModal');
  document.getElementById('storeSwitchBtn').addEventListener('click', () => {
    storeModal.hidden = false;
  });
  document.getElementById('closeStoreModal').addEventListener('click', () => {
    storeModal.hidden = true;
  });
  storeModal.addEventListener('click', (e) => {
    if (e.target === storeModal) storeModal.hidden = true;
  });
  document.querySelectorAll('[data-choose-store]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setStore(btn.dataset.chooseStore);
      storeModal.hidden = true;
    });
  });
  document.querySelectorAll('[data-store]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setStore(btn.dataset.store);
      closeMobileNav();
    });
  });

  // Live Search (Desktop + Mobile)
  const searchInput = document.getElementById('searchInput');
  const searchDropdown = document.getElementById('searchDropdown');

  function handleSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      searchDropdown.hidden = true;
      return;
    }
    const matches = PRODUCTS.filter((p) => p.title.toLowerCase().includes(q)).slice(0, 5);
    if (matches.length === 0) {
      searchDropdown.innerHTML = `<div class="search-empty">Không tìm thấy sản phẩm cho "${query}"</div>`;
    } else {
      searchDropdown.innerHTML = matches
        .map(
          (p) => `
          <a href="${p.url}" target="_blank" rel="noopener" class="search-result-item">
            <img src="${p.image}" alt="${p.title}" />
            <div class="search-result-info">
              <div class="search-result-title">${p.title}</div>
              <div class="search-result-price">${formatPrice(p.priceJpy)} ${p.inStock ? '' : '· Hết hàng'}</div>
            </div>
          </a>
        `
        )
        .join('');
    }
    searchDropdown.hidden = false;
  }

  searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#searchBox')) searchDropdown.hidden = true;
  });

  document.getElementById('mobileSearchInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById('deals-section').scrollIntoView({ behavior: 'smooth' });
      showToast(`Đang tìm: ${e.target.value}`);
    }
  });

  // Newsletter Submit
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    showToast(`Đăng ký thành công! Mã giảm 10% (SVFIT) đã gửi tới ${input.value}`);
    input.value = '';
  });

  // Sticky Header Shadow & Scroll-to-Top
  const header = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 16);
    scrollTopBtn.hidden = y < 420;
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================================================
// Init
// ============================================================================
renderStoreUI();
renderAllSections();
renderCart();
bindEvents();
