
document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      nav.classList.toggle("open");
      menuButton.textContent = nav.classList.contains("open") ? "CLOSE" : "MENU";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.textContent = "MENU";
      });
    });
  }

  // Reveal sections smoothly
  const revealItems = document.querySelectorAll(
    ".project, .feature-card, .service-line, .price-card, .principle-list article"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => {
      item.classList.add("reveal-item");
      observer.observe(item);
    });
  }
});

