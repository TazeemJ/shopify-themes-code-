




let allProducts = [];
let activeFilters = {
  price: null,
  brand: null,
  availability: null,
  sort: null,
  collection: null 
};

// Fetch all products
fetch('/collections/all/products.json?limit=250')
  .then(res => res.json())
  .then(data => {
    allProducts = data.products;
    renderProducts(allProducts);
    setupPriceFilter();
    setupBrandFilter();
    setupAvailabilityFilter();
    setupSortFilter();
    setupCollectionFilter(); // ✅ NEW
  })
  .catch(err => console.error('Error fetching products:', err));


// ========================
// APPLY ALL FILTERS
// ========================
function applyAllFilters() {
  let result = [...allProducts];

  // PRICE
  if (activeFilters.price) {
    const value = activeFilters.price;

    if (value.includes('+')) {
      const min = parseFloat(value.replace('+', ''));
      result = result.filter(p => parseFloat(p.variants[0].price) >= min);
    } else if (value.includes('-')) {
      const [min, max] = value.split('-').map(v => parseFloat(v));
      result = result.filter(p => {
        const price = parseFloat(p.variants[0].price);
        return price >= min && price <= max;
      });
    }
  }

  // BRAND
  if (activeFilters.brand) {
    result = result.filter(p => p.vendor.toLowerCase() === activeFilters.brand);
  }

  // AVAILABILITY
  if (activeFilters.availability) {
    if (activeFilters.availability === 'in-stock') {
      result = result.filter(p => p.variants.some(v => v.inventory_quantity > 0));
    } else {
      result = result.filter(p => p.variants.every(v => v.inventory_quantity === 0));
    }
  }

  // COLLECTION (NEW)
  if (activeFilters.collection) {
    result = result.filter(p =>
      p.collections && p.collections.some(c => c.handle === activeFilters.collection)
    );
  }

  // SORTING
  if (activeFilters.sort) {
    switch (activeFilters.sort) {
      case 'best-selling':
        result.sort((a, b) => b.total_sales - a.total_sales);
        break;
      case 'price-asc':
        result.sort((a, b) =>
          parseFloat(a.variants[0].price) - parseFloat(b.variants[0].price)
        );
        break;
      case 'price-desc':
        result.sort((a, b) =>
          parseFloat(b.variants[0].price) - parseFloat(a.variants[0].price)
        );
        break;
      case 'date-desc':
        result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        break;
    }
  }

  console.log("Final Filtered Products:", result);
  renderProducts(result);
  return result;
}

function renderProducts(products) {
  const container = document.getElementById('collection_list_show');

  if (!products.length) {
    container.innerHTML = '<p>No products found</p>';
    return;
  }

  let html = '';

  products.forEach(product => {
    const image = product.images.length ? product.images[0].src : '';
    const title = product.title;
    const price = product.variants[0].price;

    html += `
      <div class="product-card">
        <img src="${image}" alt="${title}" style="width:100%; height:auto;" />
        <h3>${title}</h3>
        <p>$${price}</p>
      </div>
    `;
  });

  container.innerHTML = html;
  
}


// ========================
// REUSABLE FUNCTION — HANDLE ACTIVE CLASS TOGGLE
// ========================
function toggleActiveClass(menu, clickedItem, isActive) {
  menu.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('active'));
  if (isActive) clickedItem.classList.add('active');
}



// ========================
// PRICE FILTER (Toggle)
// ========================
function setupPriceFilter() {
  const priceMenu = document.getElementById('price-menu');

  priceMenu.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      const clicked = item.dataset.value.trim();
      const isActivating = activeFilters.price !== clicked;

      activeFilters.price = isActivating ? clicked : null;
      toggleActiveClass(priceMenu, item, isActivating);

      applyAllFilters();
    });
  });
}



// ========================
// BRAND FILTER (Toggle)
// ========================
function setupBrandFilter() {
  const brandMenu = document.getElementById('brand-menu');

  brandMenu.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      const clicked = item.dataset.value.trim().toLowerCase();
      const isActivating = activeFilters.brand !== clicked;

      activeFilters.brand = isActivating ? clicked : null;
      toggleActiveClass(brandMenu, item, isActivating);

      applyAllFilters();
    });
  });
}



// ========================
// AVAILABILITY FILTER (Toggle)
// ========================
function setupAvailabilityFilter() {
  const availabilityMenu = document.getElementById('availability-menu');

  availabilityMenu.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      const clicked = item.dataset.value.trim().toLowerCase();
      const isActivating = activeFilters.availability !== clicked;

      activeFilters.availability = isActivating ? clicked : null;
      toggleActiveClass(availabilityMenu, item, isActivating);

      applyAllFilters();
    });
  });
}



// ========================
// SORT FILTER (Toggle)
// ========================
function setupSortFilter() {
  const sortMenu = document.getElementById('sort-menu');

  sortMenu.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      const clicked = item.dataset.sortValue.trim();
      const isActivating = activeFilters.sort !== clicked;

      activeFilters.sort = isActivating ? clicked : null;
      toggleActiveClass(sortMenu, item, isActivating);

      applyAllFilters();
    });
  });
}



// ========================
// COLLECTION FILTER (Toggle) — NEW
// ========================
function setupCollectionFilter() {
  const collectionMenu = document.getElementById('collection-menu');

  collectionMenu.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      const clicked = item.dataset.value.trim().toLowerCase();
      const isActivating = activeFilters.collection !== clicked;

      activeFilters.collection = isActivating ? clicked : null;

      toggleActiveClass(collectionMenu, item, isActivating);

      applyAllFilters();
    });
  });
}



console.log("All Products", allProducts);





document.querySelectorAll('.sf-item').forEach(item => {
  item.addEventListener('click', () => {
    let type = item.dataset.type;
    let value = item.dataset.value.trim().toLowerCase();

    // SAME logic as top filter
    activeFilters[type] = activeFilters[type] === value ? null : value;

    // Remove active class from siblings
    item.parentElement.querySelectorAll('.sf-item').forEach(i => i.classList.remove('active'));
    if (activeFilters[type] === value) item.classList.add('active');

    applyAllFilters();
  });
});







document.addEventListener("DOMContentLoaded", () => {

  const allItems = document.querySelectorAll("[data-type][data-value]");

  allItems.forEach(item => {
    item.addEventListener("click", () => {

      const type  = item.dataset.type;
      const value = item.dataset.value;

      allItems.forEach(i => {
        if (i.dataset.type === type) {
          i.classList.toggle("active", i.dataset.value === value);
        }
      });

    });
  });

});







//   custom filter collection sidebar

  const sidebar = document.querySelector('.simple-filter-sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const openBtn = document.querySelector('.open_filter');
  const closeBtn = document.querySelector('.sf-close');

  openBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
    overlay.classList.add('active');
  });
  closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
  });
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
  });

  document.querySelectorAll('.sf-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.parentElement.classList.toggle('active');
    });
  });
  














