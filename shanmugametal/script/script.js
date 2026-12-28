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
