/**
 * Unified Site Script (All interactive features across all pages)
 */
document.addEventListener('DOMContentLoaded', function () {
  // 1. Animated Counters (Home & About)
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    counters.forEach((counter) => {
      const target = +counter.getAttribute('data-target');
      const increment = target / 100;
      let current = 0;

      const updateCounter = () => {
        if (current < target) {
          current += increment;
          counter.innerText = Math.ceil(current);
          setTimeout(updateCounter, 20);
        } else {
          counter.innerText = target;
        }
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateCounter();
            observer.unobserve(entry.target);
          }
        });
      });

      observer.observe(counter);
    });
  }

  // 2. Video Modal Autoplay & Cleanup (Home)
  const videoModal = document.getElementById('videoModal');
  if (videoModal) {
    videoModal.addEventListener('shown.bs.modal', function () {
      const video = document.getElementById('companyVideo');
      if (video) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(function () {
            video.muted = true;
            video.play().catch(function () {});
          });
        }
      }
    });

    videoModal.addEventListener('hidden.bs.modal', function () {
      const video = document.getElementById('companyVideo');
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    });
  }

  // 3. Products Page Filter
  const productFilterBtns = document.querySelectorAll('.filter-btn');
  if (productFilterBtns.length > 0) {
    const productItems = document.querySelectorAll('.product-item');
    productFilterBtns.forEach((button) => {
      button.addEventListener('click', function () {
        productFilterBtns.forEach((btn) => btn.classList.remove('active'));
        this.classList.add('active');
        const filterValue = this.getAttribute('data-filter');
        productItems.forEach((item) => {
          if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // 4. Furniture Page Search & Category Filter
  const mainSearch = document.getElementById('main-search');
  const furnitureFilterBtns = document.querySelectorAll('#filter-buttons .btn');
  if (mainSearch && furnitureFilterBtns.length > 0) {
    const categories = document.querySelectorAll('.category-section');
    const noResults = document.getElementById('no-results');
    let currentCategory = 'all';
    let currentSearchTerm = '';

    function applyFurnitureFilters() {
      let visibleCount = 0;
      categories.forEach((section) => {
        const itemsInSection = section.querySelectorAll('.product-item');
        let sectionHasVisibleItem = false;

        itemsInSection.forEach((item) => {
          const itemCategory = item.getAttribute('data-cat') || item.getAttribute('data-category') || '';
          const itemTitle = item.querySelector('.card-title').textContent.toLowerCase();
          const itemDesc = item.querySelector('.card-text').textContent.toLowerCase();
          const matchesCategory = currentCategory === 'all' || itemCategory === currentCategory;
          const itemMetaTitle = (item.getAttribute('data-title') || '').toLowerCase();
          const matchesSearch =
            currentSearchTerm === '' ||
            itemMetaTitle.includes(currentSearchTerm) ||
            itemTitle.includes(currentSearchTerm) ||
            itemDesc.includes(currentSearchTerm);

          if (matchesCategory && matchesSearch) {
            item.style.display = 'block';
            sectionHasVisibleItem = true;
            visibleCount++;
          } else {
            item.style.display = 'none';
          }
        });

        section.style.display = sectionHasVisibleItem ? 'block' : 'none';
      });

      if (noResults) {
        noResults.classList.toggle('d-none', visibleCount > 0);
      }
    }

    mainSearch.addEventListener('input', (e) => {
      currentSearchTerm = e.target.value.trim().toLowerCase();
      applyFurnitureFilters();
    });

    furnitureFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        furnitureFilterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.getAttribute('data-filter');
        applyFurnitureFilters();
      });
    });

    window.resetFilters = function () {
      mainSearch.value = '';
      currentSearchTerm = '';
      currentCategory = 'all';
      furnitureFilterBtns.forEach((b) => b.classList.remove('active'));
      const allBtn = document.querySelector('[data-filter="all"]');
      if (allBtn) allBtn.classList.add('active');
      applyFurnitureFilters();
    };
  }

  // 5. Kitchens Page Filter & Show More
  const kitchenFilterBtns = document.querySelectorAll('.btn-filter');
  if (kitchenFilterBtns.length > 0) {
    kitchenFilterBtns.forEach((btn) => {
      btn.addEventListener('click', function () {
        kitchenFilterBtns.forEach((b) => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.dataset.filter;
        const items = document.querySelectorAll('.kitchen-item');

        items.forEach((item) => {
          if (filter === 'all') {
            if (item.dataset.default === 'hidden') {
              item.classList.add('kitchen-hidden');
              item.style.display = 'none';
              item.classList.remove('kitchen-visible');
            } else {
              item.classList.remove('kitchen-hidden');
              item.style.display = 'block';
              item.classList.add('kitchen-visible');
            }
          } else if (item.dataset.category === filter) {
            item.classList.remove('kitchen-hidden');
            item.style.display = 'block';
            item.classList.add('kitchen-visible');
          } else {
            item.classList.add('kitchen-hidden');
            item.style.display = 'none';
            item.classList.remove('kitchen-visible');
          }
        });
      });
    });

    const allKitchenBtn = document.querySelector('.btn-filter[data-filter="all"]');
    if (allKitchenBtn) allKitchenBtn.click();

    window.showMoreKitchens = function (sectionId) {
      const activeBtn = document.querySelector('.btn-filter.active');
      const activeFilter = activeBtn ? activeBtn.dataset.filter : 'all';
      const selector =
        activeFilter === 'all'
          ? `#${sectionId} .kitchen-hidden`
          : `#${sectionId} .kitchen-hidden[data-category="${activeFilter}"]`;

      const hiddenKitchens = document.querySelectorAll(selector);
      const count = Math.min(2, hiddenKitchens.length);
      for (let i = 0; i < count; i++) {
        hiddenKitchens[i].classList.remove('kitchen-hidden');
        hiddenKitchens[i].classList.add('kitchen-visible');
        hiddenKitchens[i].style.display = 'block';
      }
    };
  }
});

// 6. Content Protection (Safe when #copyAlert is absent)
function showCopyAlert() {
  const alertEl = document.getElementById('copyAlert');
  if (!alertEl) return;
  alertEl.style.display = 'block';
  setTimeout(function () {
    alertEl.style.display = 'none';
  }, 2000);
}

document.addEventListener('copy', function (e) {
  e.preventDefault();
  showCopyAlert();
});

document.addEventListener('contextmenu', function (e) {
  e.preventDefault();
  showCopyAlert();
});

document.addEventListener('dragstart', function (e) {
  e.preventDefault();
});
