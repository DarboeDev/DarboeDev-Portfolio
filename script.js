/* ============================================================
   MUHAMMED DARBOE — PORTFOLIO SCRIPT (REDESIGNED)
   ============================================================ */

// ─── PROJECT DATA ────────────────────────────────────────────
// image: path to screenshot file. Set to null to show gradient placeholder.
// gradient: CSS gradient used as fallback / background for placeholder
const projectData = [
  {
    num: "01",
    icon: "🖥️",
    category: "Web App",
    title: "TeranGO Admin Dashboard",
    description:
      "Full-featured admin and vendor management portal. Handles orders, analytics, user management, and store configurations across all platform verticals.",
    tech: ["Next.js", "TypeScript", "Supabase", "Cloudinary"],
    image: "images/terango-admin.jpeg",
    gradient: "linear-gradient(135deg,#1a1a0a 0%,#2a2a10 50%,#1a2a1a 100%)",
    placeholderLabel: "Admin Dashboard",
  },
  {
    num: "02",
    icon: "📱",
    category: "Mobile App",
    title: "TeranGO User App",
    description:
      "Consumer-facing mobile app for food, groceries, pharmacy, and delivery. Features real-time order tracking, multi-vendor cart, and integrated local payment.",
    tech: ["React Native", "Supabase", "Wave Pay", "Real-time"],
    image: "images/terango-user.png",
    gradient: "linear-gradient(135deg,#0a1a2a 0%,#102030 50%,#0a1520 100%)",
    placeholderLabel: "User App",
  },
  {
    num: "02",
    icon: "🌐",
    category: "Website",
    title: "TeranGO Website",
    description:
      "Landing page and web portal for TeranGO's consumer app. Showcases features, vendor partnerships, and company mission with a sleek, modern design.",
    tech: ["Html", "CSS", "JavaScript"],
    image: "images/terango-website.jpeg",
    gradient: "linear-gradient(135deg,#0a1a2a 0%,#102030 50%,#0a1520 100%)",
    placeholderLabel: "TeranGO Website",
  },
  {
    num: "03",
    icon: "🚗",
    category: "Mobile App",
    title: "TeranGO Driver App",
    description:
      "Driver-side mobile application with live location tracking, ride booking management, delivery status updates, and earnings dashboard.",
    tech: ["React Native", "Supabase", "Maps API", "Push Notifications"],
    image: "images/terango-driver.jpeg",
    gradient: "linear-gradient(135deg,#1a0a0a 0%,#2a1010 50%,#1a1500 100%)",
    placeholderLabel: "Driver App",
  },
  {
    num: "04",
    icon: "🌍",
    category: "Child Fund Website",
    title: "DDYF Website",
    description:
      "Official website for Ding Ding Yiriwara Foundation — a child fund organization supporting youth welfare in The Gambia. Built to amplify their impact with a clean, modern, and accessible public-facing site.",
    tech: ["Next.js", "WordPress", "Responsive Design"],
    image: "images/ddyf.jpeg",
    gradient: "linear-gradient(135deg,#0a1a0a 0%,#102a15 50%,#0a2010 100%)",
    placeholderLabel: "DDYF Website",
  },
];

// ─── RENDER PROJECT CARDS ────────────────────────────────────
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  grid.innerHTML = projectData
    .map(
      (p) => `
    <div class="project-card reveal">
      <div class="pc-image-wrap">
        <img
          src="${p.image}"
          alt="${p.title} screenshot"
          class="pc-image"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
        />
        <div class="pc-image-fallback" style="background:${p.gradient}">
          <span class="pc-fallback-icon">${p.icon}</span>
          <span class="pc-fallback-label">${p.placeholderLabel}</span>
        </div>
        <div class="pc-image-overlay">
          <span class="pc-cat-badge">${p.category}</span>
        </div>
      </div>
      <div class="pc-body">
        <div class="pc-top-row">
          <h3>${p.title}</h3>
          <span class="pc-num">${p.num}</span>
        </div>
        <p>${p.description}</p>
        <div class="pc-tech">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
      </div>
    </div>
  `,
    )
    .join("");
}

// ─── TYPED TEXT EFFECT ───────────────────────────────────────
const phrases = [
  "Entrepreneur & Founder",
  "Full-Stack Engineer",
  "Mobile & Web Developer",
  "Product Builder",
  "Digital Transformation Advocate",
];
let phraseIdx = 0,
  charIdx = 0,
  isDeleting = false;
const typedEl = document.getElementById("typed-text");

function typeLoop() {
  if (!typedEl) return;
  const current = phrases[phraseIdx];
  typedEl.textContent = isDeleting
    ? current.substring(0, charIdx - 1)
    : current.substring(0, charIdx + 1);
  if (isDeleting) charIdx--;
  else charIdx++;
  let delay = isDeleting ? 35 : 65;
  if (!isDeleting && charIdx === current.length) {
    delay = 2200;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    delay = 400;
  }
  setTimeout(typeLoop, delay);
}

// ─── CUSTOM CURSOR ───────────────────────────────────────────
const dot = document.getElementById("cursorDot");
const ring = document.getElementById("cursorRing");
let mouseX = 0,
  mouseY = 0,
  ringX = 0,
  ringY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
  requestAnimationFrame(animateRing);
}
animateRing();

// ─── HERO PHOTO FALLBACK ─────────────────────────────────────
const heroPhoto = document.getElementById("heroPhoto");
const photoFallback = document.getElementById("photoFallback");
if (heroPhoto) {
  heroPhoto.addEventListener("error", () => {
    heroPhoto.style.display = "none";
    if (photoFallback) photoFallback.style.display = "flex";
  });
  heroPhoto.addEventListener("load", () => {
    if (photoFallback) photoFallback.style.display = "none";
  });
}

// ─── NAVBAR ──────────────────────────────────────────────────
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
  revealOnScroll();
  highlightNav();
});

hamburger.addEventListener("click", () => mobileMenu.classList.toggle("open"));
mobileMenu
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => mobileMenu.classList.remove("open")),
  );

// ─── SCROLL REVEAL ───────────────────────────────────────────
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal:not(.visible)");
  const wh = window.innerHeight;
  reveals.forEach((el, i) => {
    if (el.getBoundingClientRect().top < wh - 70) {
      const siblings = [...el.parentElement.querySelectorAll(".reveal")];
      el.style.transitionDelay = `${siblings.indexOf(el) * 0.06}s`;
      el.classList.add("visible");
    }
  });
}

// ─── ACTIVE NAV HIGHLIGHT ────────────────────────────────────
function highlightNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a, .mobile-menu a");
  let current = "";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
  });
  navLinks.forEach((a) => {
    a.style.color = "";
    if (a.getAttribute("href") === `#${current}`) a.style.color = "var(--gold)";
  });
}

// ─── SMOOTH SCROLL ───────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  typeLoop();
  revealOnScroll();

  // Re-reveal dynamically rendered cards
  setTimeout(revealOnScroll, 100);
});

window.addEventListener("resize", revealOnScroll);
