// Main Application Logic - Vanilla JS
// No frameworks - pure ES6+ JavaScript

const App = (function () {
  "use strict";

  // Configuration
  const CONFIG = {
    dataPath: "/data-samples/",
    storageKeys: {
      cart: "medsupply_cart",
      user: "medsupply_user",
      savedLists: "medsupply_saved_lists",
      notes: "medsupply_notes",
    },
    debounceDelay: 300,
    animationDelay: 100,
  };

  // State Management
  let state = {
    products: [],
    cart: [],
    user: null,
    currentPage: 1,
    productsPerPage: 12,
  };

  // Utility Functions
  const utils = {
    debounce: function (func, wait) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    },

    showToast: function (message, type = "success") {
      const toastContainer = document.getElementById("toastContainer");
      if (!toastContainer) return;

      const toast = document.createElement("div");
      toast.className = `toast ${type}`;
      toast.textContent = message;
      toast.setAttribute("role", "alert");
      toast.setAttribute("aria-live", "assertive");

      toastContainer.appendChild(toast);

      setTimeout(() => {
        toast.style.animation = "slideOutRight 0.3s ease";
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    },

    formatPrice: function (price) {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(price);
    },

    generateId: function () {
      return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
  };

  // Local Storage Functions
  const storage = {
    get: function (key) {
      try {
        const item = localStorage.getItem(CONFIG.storageKeys[key] || key);
        return item ? JSON.parse(item) : null;
      } catch (e) {
        console.error("Storage get error:", e);
        return null;
      }
    },

    set: function (key, value) {
      try {
        localStorage.setItem(
          CONFIG.storageKeys[key] || key,
          JSON.stringify(value)
        );
        return true;
      } catch (e) {
        console.error("Storage set error:", e);
        return false;
      }
    },

    remove: function (key) {
      try {
        localStorage.removeItem(CONFIG.storageKeys[key] || key);
        return true;
      } catch (e) {
        console.error("Storage remove error:", e);
        return false;
      }
    },
  };

  // Data Loading Functions
  const data = {
    loadProducts: async function () {
      try {
        const response = await fetch(CONFIG.dataPath + "products.json");
        if (!response.ok) throw new Error("Failed to load products");
        state.products = await response.json();
        return state.products;
      } catch (error) {
        console.error("Error loading products:", error);
        // Return sample data for demo
        state.products = data.getSampleProducts();
        return state.products;
      }
    },

    getSampleProducts: function () {
      return [
        {
          id: "p001",
          name: "Digital Stethoscope",
          sku: "MED-ST-001",
          price: 299.99,
          specialty: "cardiology",
          availability: "in-stock",
          image: null,
          description: "Advanced digital stethoscope with noise cancellation",
        },
        {
          id: "p002",
          name: "Blood Pressure Monitor",
          sku: "MED-BP-002",
          price: 89.99,
          specialty: "cardiology",
          availability: "in-stock",
          image: null,
          description: "Automatic blood pressure monitor",
        },
        {
          id: "p003",
          name: "Surgical Gloves Box",
          sku: "MED-GL-003",
          price: 24.99,
          specialty: "surgery",
          availability: "low-stock",
          image: null,
          description: "Latex-free surgical gloves, 100 pairs",
        },
        {
          id: "p004",
          name: "X-Ray Film Viewer",
          sku: "MED-XR-004",
          price: 449.99,
          specialty: "radiology",
          availability: "in-stock",
          image: null,
          description: "LED X-ray film viewer, double panel",
        },
        {
          id: "p005",
          name: "Pediatric Thermometer",
          sku: "MED-TH-005",
          price: 34.99,
          specialty: "pediatrics",
          availability: "in-stock",
          image: null,
          description: "Non-contact infrared thermometer for children",
        },
        {
          id: "p006",
          name: "Orthopedic Knee Brace",
          sku: "MED-KB-006",
          price: 79.99,
          specialty: "orthopedics",
          availability: "in-stock",
          image: null,
          description: "Adjustable knee brace with side stabilizers",
        },
        {
          id: "p007",
          name: "EEG Electrodes Pack",
          sku: "MED-EEG-007",
          price: 149.99,
          specialty: "neurology",
          availability: "out-of-stock",
          image: null,
          description: "Disposable EEG electrodes, 50 pack",
        },
        {
          id: "p008",
          name: "Surgical Mask Box",
          sku: "MED-SM-008",
          price: 19.99,
          specialty: "surgery",
          availability: "in-stock",
          image: null,
          description: "Disposable 3-ply surgical masks, 50 pieces",
        },
      ];
    },
  };

  // Cart Functions
  const cart = {
    init: function () {
      const savedCart = storage.get("cart");
      state.cart = savedCart || [];
    },

    add: function (productId, quantity = 1) {
      const product = state.products.find((p) => p.id === productId);
      if (!product) {
        utils.showToast("Product not found", "error");
        return false;
      }

      if (product.availability === "out-of-stock") {
        utils.showToast(
          "هذا المنتج غير متوفر حالياً — Product unavailable",
          "error"
        );
        return false;
      }

      const existingItem = state.cart.find(
        (item) => item.productId === productId
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.cart.push({
          productId,
          quantity,
          addedAt: new Date().toISOString(),
        });
      }

      storage.set("cart", state.cart);
      cart.updateBadge();
      cart.animateAddToCart(productId);
      utils.showToast("Added to cart");

      return true;
    },

    remove: function (productId) {
      state.cart = state.cart.filter((item) => item.productId !== productId);
      storage.set("cart", state.cart);
      cart.updateBadge();
      utils.showToast("Removed from cart");
    },

    updateQuantity: function (productId, quantity) {
      const item = state.cart.find((item) => item.productId === productId);
      if (item) {
        item.quantity = Math.max(1, quantity);
        storage.set("cart", state.cart);
        cart.updateBadge();
      }
    },

    getCount: function () {
      return state.cart.reduce((sum, item) => sum + item.quantity, 0);
    },

    updateBadge: function () {
      const count = cart.getCount();
      const badges = document.querySelectorAll(".cart-badge");
      badges.forEach((badge) => {
        badge.textContent = count;
        badge.style.display = count > 0 ? "flex" : "none";
      });
    },

    animateAddToCart: function (productId) {
      const productCard = document.querySelector(
        `[data-product-id="${productId}"]`
      );
      if (!productCard || typeof gsap === "undefined") return;

      const cartIcon =
        document.querySelector(".fab-cart") ||
        document.querySelector(".cart-icon");
      if (!cartIcon) return;

      const productRect = productCard.getBoundingClientRect();
      const cartRect = cartIcon.getBoundingClientRect();

      const flyingItem = document.createElement("div");
      flyingItem.textContent = "🛒";
      flyingItem.style.position = "fixed";
      flyingItem.style.left = productRect.left + "px";
      flyingItem.style.top = productRect.top + "px";
      flyingItem.style.fontSize = "24px";
      flyingItem.style.zIndex = "9999";
      flyingItem.style.pointerEvents = "none";

      document.body.appendChild(flyingItem);

      gsap.to(flyingItem, {
        duration: 0.8,
        x: cartRect.left - productRect.left,
        y: cartRect.top - productRect.top,
        scale: 0.5,
        opacity: 0,
        ease: "power2.in",
        onComplete: () => {
          flyingItem.remove();
          gsap.to(cartIcon, {
            scale: 1.2,
            duration: 0.2,
            yoyo: true,
            repeat: 1,
          });
        },
      });
    },
  };

  // UI Rendering Functions
  const ui = {
    renderProducts: function (products, containerId = "productsGrid") {
      const container = document.getElementById(containerId);
      if (!container) return;

      container.innerHTML = "";

      const productsToShow = products.slice(
        0,
        state.currentPage * state.productsPerPage
      );

      productsToShow.forEach((product, index) => {
        const card = ui.createProductCard(product);
        container.appendChild(card);

        // Stagger animation
        if (typeof gsap !== "undefined") {
          gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            delay: index * 0.05,
            ease: "power2.out",
          });
        } else {
          setTimeout(() => {
            card.classList.add("animate-in");
          }, index * CONFIG.animationDelay);
        }
      });

      // Show/hide load more button
      const loadMoreBtn = document.getElementById("loadMoreBtn");
      if (loadMoreBtn) {
        loadMoreBtn.style.display =
          productsToShow.length < products.length ? "inline-block" : "none";
      }
    },

    createProductCard: function (product) {
      const card = document.createElement("div");
      card.className = "product-card";
      card.setAttribute("data-product-id", product.id);
      card.setAttribute("role", "listitem");

      const availabilityClass =
        product.availability === "out-of-stock" ? "out-of-stock" : "";
      const availabilityText =
        product.availability === "in-stock"
          ? "In Stock"
          : product.availability === "low-stock"
          ? "Low Stock"
          : "Out of Stock";

      card.innerHTML = `
                <div class="product-image">
                    ${
                      product.image
                        ? `<img src="${product.image}" alt="${product.name}">`
                        : "📦"
                    }
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-sku">${product.sku}</div>
                    <div class="product-price">${utils.formatPrice(
                      product.price
                    )}</div>
                    <div class="product-availability ${availabilityClass}">${availabilityText}</div>
                    <button 
                        class="btn-add-cart" 
                        data-product-id="${product.id}"
                        ${
                          product.availability === "out-of-stock"
                            ? "disabled"
                            : ""
                        }
                        aria-label="Add ${product.name} to cart"
                    >
                        ${
                          product.availability === "out-of-stock"
                            ? "Unavailable"
                            : "Add to Cart"
                        }
                    </button>
                </div>
            `;

      // Click handler for card (go to product page)
      card.addEventListener("click", function (e) {
        if (!e.target.classList.contains("btn-add-cart")) {
          window.location.href = `/pages/product.html?id=${product.id}`;
        }
      });

      // Add to cart button handler
      const addButton = card.querySelector(".btn-add-cart");
      addButton.addEventListener("click", function (e) {
        e.stopPropagation();
        cart.add(product.id);
      });

      return card;
    },
  };

  // Search Functions
  const search = {
    init: function () {
      const searchInput = document.getElementById("mainSearch");
      if (!searchInput) return;

      const debouncedSearch = utils.debounce(
        search.perform,
        CONFIG.debounceDelay
      );

      searchInput.addEventListener("input", function (e) {
        debouncedSearch(e.target.value);
      });

      searchInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
          window.location.href = `/pages/search.html?q=${encodeURIComponent(
            e.target.value
          )}`;
        }
      });
    },

    perform: function (query) {
      if (!query || query.length < 2) {
        search.hideSuggestions();
        return;
      }

      const results = state.products
        .filter(
          (product) =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.sku.toLowerCase().includes(query.toLowerCase()) ||
            product.specialty.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 5);

      search.showSuggestions(results, query);
    },

    showSuggestions: function (results, query) {
      const container = document.getElementById("searchSuggestions");
      if (!container) return;

      if (results.length === 0) {
        container.innerHTML =
          '<div class="p-3 text-muted">No results found</div>';
        container.style.display = "block";
        return;
      }

      container.innerHTML = results
        .map(
          (product) => `
                <a href="/pages/product.html?id=${product.id}" class="suggestion-item">
                    <strong>${product.name}</strong>
                    <small class="text-muted">${product.sku}</small>
                </a>
            `
        )
        .join("");

      container.style.display = "block";
    },

    hideSuggestions: function () {
      const container = document.getElementById("searchSuggestions");
      if (container) {
        container.style.display = "none";
      }
    },
  };

  // Specialty Cards Setup
  function setupSpecialtyCards() {
    const specialtyCards = document.querySelectorAll(".specialty-card");

    specialtyCards.forEach((card) => {
      card.addEventListener("click", function () {
        const specialty = this.getAttribute("data-specialty");
        window.location.href = `/pages/category.html?specialty=${specialty}`;
      });

      card.addEventListener("keypress", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.click();
        }
      });
    });
  }

  // Animation Functions
  function animateProductCards() {
    if (typeof gsap === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".product-card").forEach((card) => {
      observer.observe(card);
    });
  }

  // Public API
  return {
    init: function () {
      cart.init();
      search.init();
    },

    loadProducts: async function () {
      await data.loadProducts();
      ui.renderProducts(state.products);
    },

    updateCartBadge: function () {
      cart.updateBadge();
    },

    animateProductCards: function () {
      animateProductCards();
    },

    setupSpecialtyCards: function () {
      setupSpecialtyCards();
    },

    // Expose for other pages
    cart: cart,
    utils: utils,
    storage: storage,
    data: data,
    ui: ui,
    search: search,
    state: state,
  };
})();

// Initialize app when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", App.init);
} else {
  App.init();
}

// Load more products handler
document.addEventListener("DOMContentLoaded", function () {
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", function () {
      App.state.currentPage++;
      App.ui.renderProducts(App.state.products);
    });
  }

  // FAB cart handler
  const fabCart = document.getElementById("fabCart");
  const cartToggle = document.getElementById("cartToggle");

  if (fabCart) {
    fabCart.addEventListener("click", () => {
      window.location.href = "/pages/cart.html";
    });
  }

  if (cartToggle) {
    cartToggle.addEventListener("click", () => {
      window.location.href = "/pages/cart.html";
    });
  }
});
