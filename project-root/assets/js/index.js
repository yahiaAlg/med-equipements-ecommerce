// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Page Load Animations
window.addEventListener("load", function () {
  // Hero title animation - slide from left
  gsap.from("#heroTitle", {
    x: -100,
    opacity: 0,
    duration: 0.8,
    delay: 0.3,
    ease: "power2.out",
  });

  // Hero subtitle animation - slide from left
  gsap.from("#heroSubtitle", {
    x: -100,
    opacity: 0,
    duration: 0.8,
    delay: 0.6,
    ease: "power2.out",
  });

  // Hero buttons animation - fade in
  gsap.from("#heroButtons", {
    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 1.2,
    ease: "power2.out",
  });

  // Trust indicators - fade up with stagger
  gsap.from("#trustIndicators .trust-card", {
    scrollTrigger: {
      trigger: "#trustIndicators",
      start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: "power2.out",
  });

  // Specialties grid - fade up with stagger
  gsap.from("#specialtiesGrid .specialty-card", {
    scrollTrigger: {
      trigger: "#specialtiesGrid",
      start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.out",
  });

  // Products grid - fade in with stagger
  gsap.from("#productsGrid .product-card", {
    scrollTrigger: {
      trigger: "#productsGrid",
      start: "top 80%",
    },
    scale: 0.9,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.out",
  });

  // Timeline animation
  gsap.from(".timeline-step", {
    scrollTrigger: {
      trigger: ".timeline-container",
      start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out",
  });

  // Timeline progress line animation
  gsap.to("#timelineProgress", {
    scrollTrigger: {
      trigger: ".timeline-container",
      start: "top 80%",
    },
    width: "100%",
    duration: 1.5,
    ease: "power2.out",
  });

  // Footer fade in
  gsap.from(".footer .row", {
    scrollTrigger: {
      trigger: ".footer",
      start: "top 90%",
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
  });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector(".navbar-custom");

window.addEventListener("scroll", function () {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// Cart functionality
let cartCount = parseInt(localStorage.getItem("cartCount")) || 0;
const cartBadge = document.getElementById("cartBadge");
if (cartBadge) {
  cartBadge.textContent = cartCount;
}

// Add to cart buttons
document.querySelectorAll(".btn-add-cart").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    const productId = this.getAttribute("data-product-id");

    // Add bounce animation to button
    gsap.to(this, {
      scale: 1.1,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
    });

    // Animate product flying to cart (simplified version)
    const productCard = this.closest(".product-card");
    const productImage = productCard.querySelector(".product-image");
    const clone = productImage.cloneNode(true);

    clone.style.position = "fixed";
    clone.style.width = "60px";
    clone.style.height = "60px";
    clone.style.zIndex = "9999";
    clone.style.borderRadius = "8px";

    const rect = productImage.getBoundingClientRect();
    clone.style.left = rect.left + "px";
    clone.style.top = rect.top + "px";

    document.body.appendChild(clone);

    // Get cart icon position
    const cartIcon = document.querySelector(".navbar-icon .bi-cart3");
    const cartRect = cartIcon
      ? cartIcon.getBoundingClientRect()
      : { top: 20, left: window.innerWidth - 100 };

    // Animate clone to cart
    gsap.to(clone, {
      left: cartRect.left,
      top: cartRect.top,
      width: 0,
      height: 0,
      duration: 0.8,
      ease: "power2.in",
      onComplete: function () {
        document.body.removeChild(clone);

        // Update cart count
        cartCount++;
        localStorage.setItem("cartCount", cartCount);
        if (cartBadge) {
          cartBadge.textContent = cartCount;

          // Badge bounce animation
          gsap.from(cartBadge, {
            scale: 1.5,
            duration: 0.3,
            ease: "back.out(2)",
          });
        }

        // Show toast notification
        showToast("Produit ajouté au panier!", "success");
      },
    });
  });
});

// Wishlist functionality
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

document.querySelectorAll(".wishlist-icon").forEach((icon) => {
  const productId = icon.getAttribute("data-product-id");
  if (wishlist.includes(productId)) {
    icon.classList.add("active");
    icon.querySelector("i").classList.remove("bi-heart");
    icon.querySelector("i").classList.add("bi-heart-fill");
  }

  icon.addEventListener("click", function (e) {
    e.preventDefault();
    const productId = this.getAttribute("data-product-id");
    const heartIcon = this.querySelector("i");

    if (this.classList.contains("active")) {
      // Remove from wishlist
      this.classList.remove("active");
      heartIcon.classList.remove("bi-heart-fill");
      heartIcon.classList.add("bi-heart");
      wishlist = wishlist.filter((id) => id !== productId);
      showToast("Retiré de la liste de souhaits", "info");
    } else {
      // Add to wishlist
      this.classList.add("active");
      heartIcon.classList.remove("bi-heart");
      heartIcon.classList.add("bi-heart-fill");
      wishlist.push(productId);
      showToast("Ajouté à la liste de souhaits!", "success");

      // Heart pulse animation
      gsap.from(this, {
        scale: 1.3,
        duration: 0.3,
        ease: "back.out(2)",
      });
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  });
});

// Toast notification function
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast-notification toast-${type}`;
  toast.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background-color: ${
                  type === "success"
                    ? "var(--accent-color)"
                    : "var(--primary-color)"
                };
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 10000;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                font-weight: 600;
            `;

  const icon = type === "success" ? "✓" : "ℹ";
  toast.innerHTML = `<span style="font-size: 1.2rem;">${icon}</span> ${message}`;

  document.body.appendChild(toast);

  gsap.from(toast, {
    x: 100,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out",
  });

  setTimeout(() => {
    gsap.to(toast, {
      x: 100,
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => {
        document.body.removeChild(toast);
      },
    });
  }, 3000);
}

// Search functionality
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      const query = this.value.trim();
      if (query) {
        window.location.href = `search.html?q=${encodeURIComponent(query)}`;
      }
    }
  });
}
