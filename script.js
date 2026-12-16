
const loader = document.getElementById("loader");

if (loader) {
  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("done"), 1100);
  });
}

// Mobile navigation
document.querySelectorAll(".menu-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("open");
    button.textContent = nav.classList.contains("open") ? "✕" : "☰";
  });
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links")?.classList.remove("open");
    document.querySelectorAll(".menu-toggle").forEach(btn => {
      btn.textContent = "☰";
    });
  });
});

// Subtle pointer lighting on desktop
const glow = document.querySelector(".cursor-glow");

if (glow && window.matchMedia("(pointer:fine)").matches) {
  glow.style.cssText = `
    position:fixed;width:260px;height:260px;
    border-radius:50%;pointer-events:none;
    background:radial-gradient(circle,rgba(65,145,220,.10),transparent 70%);
    transform:translate(-50%,-50%);
    z-index:0;
  `;

  window.addEventListener("pointermove", event => {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  });
}

// Reveal elements as they enter the screen
const revealTargets = document.querySelectorAll(
  ".feature-card,.work-card,.price-card,.service-row,.showcase-visual"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});

  revealTargets.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(24px)";
    element.style.transition = "opacity .7s ease, transform .7s ease";
    observer.observe(element);
  });

  const style = document.createElement("style");
  style.textContent = ".visible{opacity:1!important;transform:translateY(0)!important}";
  document.head.appendChild(style);
} else {
  revealTargets.forEach(element => {
    element.style.opacity = "1";
    element.style.transform = "none";
  });
}
