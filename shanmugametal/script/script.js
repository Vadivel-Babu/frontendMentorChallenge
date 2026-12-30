document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".testimonials__track");
  const cards = document.querySelectorAll(".testimonial__card");
  const prevBtn = document.querySelector(".testimonials__btn--prev");
  const nextBtn = document.querySelector(".testimonials__btn--next");

  let currentIndex = 0;

  // Read how many cards are currently visible from CSS variable
  function getVisibleCards() {
    const styles = getComputedStyle(document.querySelector(".testimonials"));
    return parseInt(styles.getPropertyValue("--cards-visible"), 10) || 1;
  }

  function updateCarousel() {
    const visibleCards = getVisibleCards();
    const maxIndex = Math.max(0, cards.length - visibleCards);

    // Clamp currentIndex if user resizes browser from mobile to desktop
    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }

    // Calculate shift using actual card width + flex gap
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const moveDistance = currentIndex * (cardWidth + gap);

    track.style.transform = `translateX(-${moveDistance}px)`;

    // Update arrow disabled states
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
  }

  nextBtn.addEventListener("click", () => {
    const maxIndex = cards.length - getVisibleCards();
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateCarousel();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  });

  // Recalculate position cleanly on screen resize
  window.addEventListener("resize", updateCarousel);

  // Initialize on load
  updateCarousel();
});

//year
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

//links
document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav__links a");

  navLinks.forEach((link) => {
    const linkPath = new URL(link.href).pathname;

    // Match exact path (and handle clean URLs if server strips .html)
    if (
      currentPath === linkPath ||
      currentPath.replace(/\.html$/, "") === linkPath.replace(/\.html$/, "")
    ) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("product-search");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  const emptyMessage = document.getElementById("products-empty");

  if (!searchInput || !productCards.length) return;

  let activeMetal = "all";

  function filterProducts() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach((card) => {
      const cardMetal = card.dataset.metal.toLowerCase();
      const cardName = card
        .querySelector(".product-card__name")
        .textContent.toLowerCase();

      const matchesMetal = activeMetal === "all" || cardMetal === activeMetal;
      const matchesSearch = cardName.includes(searchTerm);

      if (matchesMetal && matchesSearch) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    emptyMessage.hidden = visibleCount > 0;
  }

  // Handle metal button clicks
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      activeMetal = btn.dataset.metal;
      filterProducts();
    });
  });

  // Handle live typing in search input
  searchInput.addEventListener("input", filterProducts);
});

document.addEventListener("DOMContentLoaded", () => {
  const navMenu = document.querySelector(".nav__links--mobile");
  const openBtn = document.getElementById("nav-open-btn");
  const closeBtn = document.getElementById("nav-close-btn");

  function openMenu() {
    navMenu.classList.add("is-open");
  }

  function closeMenu() {
    navMenu.classList.remove("is-open");
  }

  // Open on hamburger click
  openBtn.addEventListener("click", openMenu);

  // Close ONLY when user clicks the close button
  closeBtn?.addEventListener("click", closeMenu);
});
