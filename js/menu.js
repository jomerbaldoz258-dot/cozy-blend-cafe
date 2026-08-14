/* ==========================================================================
   Cozy Blend Café — Menu Interactive Filtering & Data
   ========================================================================== */

const menuData = [
  {
    id: 1,
    name: "Cozy Caramel Latte",
    category: "coffee",
    price: "$5.75",
    desc: "Signature dark roast espresso blended with velvety steamed oat milk, homemade vanilla bean syrup, and a warm caramel drizzle.",
    badge: "Signature",
    badgeType: "signature",
    tastingNotes: "Notes of toasted hazelnut, vanilla bean, and warm butterscotch."
  },
  {
    id: 2,
    name: "Honey Roasted Cold Brew",
    category: "coffee",
    price: "$5.25",
    desc: "Slow-steeped 18-hour cold brew coffee infused with local organic clover honey and topped with a delicate cinnamon cold foam.",
    badge: "Barista Favorite",
    badgeType: "signature",
    tastingNotes: "Crisp dark chocolate finish with floral honey undertones."
  },
  {
    id: 3,
    name: "Smoked Vanilla Cappuccino",
    category: "coffee",
    price: "$4.95",
    desc: "Double shot espresso with micro-foamed milk, natural smoked vanilla bean powder, and raw brown sugar crust.",
    badge: "Single Origin",
    badgeType: "vegan",
    tastingNotes: "Rich cocoa, oak smoke aroma, smooth creaminess."
  },
  {
    id: 4,
    name: "Chai Spice Botanical Tea",
    category: "tea",
    price: "$4.50",
    desc: "Hand-blended loose leaf black tea slow-simmered with cardamom, crushed ginger, star anise, clove, and warm almond milk.",
    badge: "Organic",
    badgeType: "vegan",
    tastingNotes: "Spicy warmth, smooth clove, soothing honey finish."
  },
  {
    id: 5,
    name: "Matcha Cream Latte",
    category: "tea",
    price: "$5.50",
    desc: "First-harvest ceremonial Grade-A Uji matcha whisked with warm cream and organic agave nectar.",
    badge: "Antioxidant Rich",
    badgeType: "vegan",
    tastingNotes: "Umami richness, sweet botanical aroma, emerald green color."
  },
  {
    id: 6,
    name: "Warm Almond Cinnamon Croissant",
    category: "pastries",
    price: "$4.25",
    desc: "Flaky 81-layer butter croissant filled with artisanal almond frangipane and dusted with toasted almond flakes.",
    badge: "Fresh Baked Daily",
    badgeType: "signature",
    tastingNotes: "Crispy outer crust, buttery almond melt-in-mouth center."
  },
  {
    id: 7,
    name: "Blueberry Lemon Thyme Scone",
    category: "pastries",
    price: "$3.95",
    desc: "Handcrafted rustic scone bursting with wild blueberries, lemon zest glaze, and a hint of fresh farm thyme.",
    badge: "Local Fruit",
    badgeType: "vegan",
    tastingNotes: "Zesty lemon glaze, buttery crumb, fresh sweet blueberries."
  },
  {
    id: 8,
    name: "Autumn Harvest Spice Blend",
    category: "seasonal",
    price: "$6.25",
    desc: "Limited autumn special: Espresso brewed with pumpkin purée, maple nutmeg drizzle, and toasted pecan crumble top.",
    badge: "Autumn Limited",
    badgeType: "seasonal",
    tastingNotes: "Spiced pecan, roasted pumpkin, rich maple sugar finish."
  }
];

document.addEventListener('DOMContentLoaded', () => {
  renderMenuItems(menuData);
  initCategoryFilters();
  initDownloadMenuBtn();
});

function renderMenuItems(items) {
  const container = document.getElementById('menu-items-grid');
  if (!container) return;

  container.innerHTML = items.map(item => `
    <div class="menu-card reveal-on-scroll visible" data-category="${item.category}">
      <div class="menu-card-header">
        <h4 class="menu-item-name">${item.name}</h4>
        <span class="menu-item-price">${item.price}</span>
      </div>
      <p class="menu-item-desc">${item.desc}</p>
      <div style="margin-bottom: 0.75rem;">
        <span class="badge badge-${item.badgeType}">${item.badge}</span>
      </div>
      <div class="menu-card-footer">
        <span style="font-size: 0.8rem; color: var(--color-text-light); font-style: italic;">
          ${item.tastingNotes}
        </span>
        <button class="btn btn-sm btn-secondary quick-view-btn" onclick="quickViewItem(${item.id})">Details</button>
      </div>
    </div>
  `).join('');
}

function initCategoryFilters() {
  const tabs = document.querySelectorAll('.category-tab');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');
      
      if (filter === 'all') {
        renderMenuItems(menuData);
      } else {
        const filtered = menuData.filter(item => item.category === filter);
        renderMenuItems(filtered);
      }
    });
  });
}

function quickViewItem(id) {
  const item = menuData.find(i => i.id === id);
  if (!item) return;

  if (window.showToast) {
    window.showToast(`Selected: ${item.name} (${item.price}) — Ready for online order!`);
  }
}

function initDownloadMenuBtn() {
  const btn = document.getElementById('download-menu-btn');
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.showToast) {
        window.showToast('Downloading Cozy Blend Full Menu PDF...');
      }
    });
  }
}
