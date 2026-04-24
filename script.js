const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const yearNode = document.querySelectorAll("#year");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const revealTargets = document.querySelectorAll(
  ".section-heading, .feature-card, .service-card, .content-block, .image-stack, .cta-banner, .timeline-item, .contact-panel, .detail-card"
);

requestAnimationFrame(() => {
  document.body.classList.add("is-animated");
});

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

yearNode.forEach((node) => {
  node.textContent = new Date().getFullYear();
});

if (revealTargets.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // Adds staggered scroll-in reveals without hiding content when JavaScript is unavailable.
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal-block");
    element.style.setProperty("--reveal-delay", String(index % 4));
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealTargets.forEach((element) => {
    revealObserver.observe(element);
  });
}

if (contactForm && formStatus) {
  // Front-end placeholder so the contact page feels complete before backend wiring is added.
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Thanks for reaching out. Your message is ready to be connected to your email or backend service.";
    contactForm.reset();
  });
}
