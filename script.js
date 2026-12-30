const PROJECT_DETAILS = {
  rasoi360: {
    category: "AI & Full-Stack Platform",
    title: "Rasoi360 — Smart Kitchen, Meal Planning & Expense System",
    summary:
      "Full-stack React Native (Expo 54, TypeScript) client paired with an Express.js + MySQL backend featuring LLM recipe orchestration, relational data modeling, Firebase Phone Auth/FCM, and household collaboration.",
    architecture: [
      "AI Pipeline: Spawns opencode-ai with primary model mimo-v2.6-flash-free and automatic fallback to nemotron-3.5-lightning-free, strips markdown wrappers with extractJsonArray, and generates diet/state-aware fallback recipes if offline.",
      "Database & API: 13 Express route modules and 19 auto-provisioned MySQL tables with cascading foreign keys across users, pantry inventory, purchase logs, custom recipes, notifications, friends, party groups, and expenses.",
      "Auth & RBAC: Client verifies SMS OTP via @react-native-firebase/auth; backend verifies RS256 Firebase ID tokens against Google X.509 certificates and mints 30-day HS256 JWTs. familyAccessMiddleware gives sub-users transparent read access while returning 403 on mutations.",
      "Client Engineering: Ingredient matcher (word-boundary check for short names, substring match for longer items), 12-language UI dictionary, 35-state district mapping, and bill-to-pantry syncing."
    ],
    note:
      "Engineering Transparency: The receipt scanner UI uses simulated preset store extraction (RECEIPT_PRESETS) with camera/gallery image attachment rather than a live OCR model, and the hidden Diet tab uses static local state."
  },
  jmdprime: {
    category: "Dual-Stack Backend & Mobile Client",
    title: "JMD Prime — Subscription-Gated Streaming Client & Payment API",
    summary:
      "Cross-platform subscription paywall client in React Native + TypeScript backed by two feature-equivalent REST APIs written in Node.js/Express and PSR-4 PHP 7.4+.",
    architecture: [
      "Dual Backend Parity: Identical 7-endpoint REST API implemented in Express + Sequelize and custom PSR-4 PHP + PDO, portable across SQLite, MySQL, PostgreSQL, and Oracle SQL (including Oracle trg_users_update trigger DDL).",
      "Auth & Payments: Google OAuth 2.0 via expo-auth-session synced to JWT sessions, Razorpay native checkout, HMAC-SHA256 signature verification, Razorpay Payments API checks, and raw-body webhook validation for payment.captured and order.paid.",
      "WebView Engineering: Fetches dynamic target URLs from /api/static-data, injects cross-frame CSS and MutationObserver DOM scripts, blocks download navigation, bridges an injected Account menu to native sign-out via postMessage, and locks landscape orientation on fullscreen video."
    ],
    note:
      "Engineering Transparency: Uses Razorpay test-mode keys and includes a simulator payment fallback route (/api/payment/success) for local Expo development."
  },
  scalepulse: {
    category: "Offline-First Mobile Analytics",
    title: "ScalePulse — Weight Analytics & BMI Tracker",
    summary:
      "Dark-themed offline-first weight and BMI tracker built with strict TypeScript, Expo Router, AsyncStorage, and custom react-native-svg data visualization.",
    architecture: [
      "Data Integrity: Normalizes all entries into kilograms in AsyncStorage so switching between kg and lbs converts charts, stats, history deltas, and BMI ranges without rounding drift.",
      "Custom SVG Visualization: Renders smooth cubic Bezier curves with vertical LinearGradient fills, 7D/30D/3M/1Y/ALL timeframe filters, and enlarged transparent touch targets (r=18) for inspecting exact points.",
      "Metrics & Calendar UX: Computes weekly pace, net change, average, min, and max weights, alongside a 4-zone BMI spectrum gauge and reusable modal calendar highlighting logged dates."
    ],
    note:
      "Engineering Transparency: Purely local offline persistence (no backend sync) and focused on weight/BMI tracking without a separate target-goal-weight feature."
  },
  jmdservices: {
    category: "Mobile Utility App",
    title: "JMD Services — Cab Reservation & Dispatch App",
    summary:
      "4-screen React Native cab booking workflow connecting GPS pickup detection, date/time scheduling, SMS/WhatsApp dispatch, and offline booking history.",
    architecture: [
      "Navigation Flow: 4-screen React Navigation Native Stack (BookingDetails -> ContactDetails -> Confirmation -> Bookings) with vehicle capacity tiers (4, 5, and 7 Seater).",
      "Location & Scheduling: Uses expo-location to capture GPS coordinates and reverse-geocode pickup addresses, paired with @react-native-community/datetimepicker.",
      "Dispatch & Persistence: Generates unique booking IDs, sends confirmation messages via expo-sms and WhatsApp deep links, and stores history locally in AsyncStorage."
    ],
    note:
      "Engineering Transparency: Uses client-side SMS/WhatsApp dispatch and AsyncStorage persistence; src/utils/api.js contains unused backend placeholder scaffolding."
  }
};

// Theme toggle
const rootEl = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const savedTheme = localStorage.getItem("akg_portfolio_theme");
if (savedTheme === "light" || savedTheme === "dark") {
  rootEl.setAttribute("data-theme", savedTheme);
}

function syncThemeIcon() {
  const current = rootEl.getAttribute("data-theme");
  themeIcon.textContent = current === "light" ? "☾" : "☀";
}
syncThemeIcon();

themeToggle?.addEventListener("click", () => {
  const next = rootEl.getAttribute("data-theme") === "light" ? "dark" : "light";
  rootEl.setAttribute("data-theme", next);
  localStorage.setItem("akg_portfolio_theme", next);
  syncThemeIcon();
});

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

menuToggle?.addEventListener("click", () => {
  const isOpen = !mobileMenu.hidden;
  mobileMenu.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.hidden = true;
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Project filter pills
const filterButtons = document.querySelectorAll(".filter-pill");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    projectCards.forEach((card) => {
      const categories = (card.getAttribute("data-category") || "").split(" ");
      if (filter === "all" || categories.includes(filter)) {
        card.classList.remove("hidden-card");
      } else {
        card.classList.add("hidden-card");
      }
    });
  });
});

// Copy email button
const copyEmailBtn = document.getElementById("copy-email-btn");
copyEmailBtn?.addEventListener("click", async () => {
  const email = copyEmailBtn.getAttribute("data-email") || "anshg9530@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    const original = copyEmailBtn.textContent;
    copyEmailBtn.textContent = "Copied: " + email;
    setTimeout(() => {
      copyEmailBtn.textContent = original;
    }, 2000);
  } catch {
    window.location.href = "mailto:" + email;
  }
});

// Architecture modal
const modal = document.getElementById("project-modal");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

function openProjectModal(projectKey) {
  const data = PROJECT_DETAILS[projectKey];
  if (!data) return;

  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;
  modalBody.innerHTML = "";

  const summaryP = document.createElement("p");
  summaryP.textContent = data.summary;
  modalBody.appendChild(summaryP);

  const archSection = document.createElement("div");
  archSection.className = "modal-section";
  const archHeading = document.createElement("h4");
  archHeading.textContent = "Technical Architecture";
  const archList = document.createElement("ul");
  data.architecture.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    archList.appendChild(li);
  });
  archSection.appendChild(archHeading);
  archSection.appendChild(archList);
  modalBody.appendChild(archSection);

  const noteDiv = document.createElement("div");
  noteDiv.className = "modal-note";
  noteDiv.textContent = data.note;
  modalBody.appendChild(noteDiv);

  modal.hidden = false;
  modalClose?.focus();
}

function closeProjectModal() {
  modal.hidden = true;
}

document.querySelectorAll(".open-modal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    openProjectModal(btn.getAttribute("data-project"));
  });
});

modalClose?.addEventListener("click", closeProjectModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeProjectModal();
});
