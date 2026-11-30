// Footer Silké : apparition du gros titre et scroll doux vers la réservation.
document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector(".sk-footer");
  if (!footer) {
    return;
  }

  const title = footer.querySelector(".sk-title");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (title) {
    if (reduce || !("IntersectionObserver" in window)) {
      title.classList.add("in");
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 },
      );
      observer.observe(title);
    }
  }

  footer.querySelectorAll('a[href="#booking"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const booking = document.getElementById("booking");
      if (!booking) {
        return;
      }
      event.preventDefault();
      booking.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
  });
});
