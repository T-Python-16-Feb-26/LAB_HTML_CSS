const loader = document.getElementById("loader");
const reveals = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");
const scrollTopBtn = document.getElementById("scrollTop");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const header = document.getElementById("header");
const counters = document.querySelectorAll(".counter");
const typingText = document.getElementById("typingText");
const cursorGlow = document.getElementById("cursorGlow");
const projectCards = document.querySelectorAll(".project-card");
const modals = document.querySelectorAll(".modal");
const closeButtons = document.querySelectorAll(".modal-close");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1200);
});

/* typing effect */
const textToType = "Creative web experiences with a modern professional edge.";
let typeIndex = 0;

function typeEffect() {
  if (!typingText) return;
  typingText.textContent = "";
  const interval = setInterval(() => {
    typingText.textContent += textToType.charAt(typeIndex);
    typeIndex++;

    if (typeIndex >= textToType.length) {
      clearInterval(interval);
    }
  }, 45);
}

setTimeout(typeEffect, 1400);

/* reveal on scroll */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.18 }
);

reveals.forEach((item) => observer.observe(item));

/* active nav */
function activeSection() {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

/* scroll top */
function toggleScrollTop() {
  if (window.scrollY > 420) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* header style */
function toggleHeaderStyle() {
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

/* mobile menu */
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("show");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});

/* counters */
let countersStarted = false;

function animateCounters() {
  if (countersStarted) return;

  const triggerPoint = window.innerHeight * 0.85;
  const homeSection = document.getElementById("home");

  if (homeSection.getBoundingClientRect().top < triggerPoint) {
    countersStarted = true;

    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      let current = 0;
      const increment = Math.max(1, Math.ceil(target / 40));

      const updateCounter = () => {
        current += increment;
        if (current > target) current = target;
        counter.textContent = current + (target > 1 ? "+" : "");

        if (current < target) {
          requestAnimationFrame(updateCounter);
        }
      };

      updateCounter();
    });
  }
}

/* cursor glow */
document.addEventListener("mousemove", (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

/* modals */
projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const modalId = card.getAttribute("data-modal");
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add("show");
  });
});

closeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".modal").classList.remove("show");
  });
});

modals.forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
    }
  });
});

/* scroll events */
window.addEventListener("scroll", () => {
  activeSection();
  toggleScrollTop();
  toggleHeaderStyle();
  animateCounters();
});

window.addEventListener("load", () => {
  activeSection();
  toggleScrollTop();
  toggleHeaderStyle();
  animateCounters();
});