/* ============================================================
   SOMMY BRAIDS & BEAUTY — SIMPLE JAVASCRIPT
   ------------------------------------------------------------
   Every feature below is small and independent. To change the
   WhatsApp number or salon name, edit the SETTINGS block only.
   ============================================================ */

/* ---------- SETTINGS (edit these two values) ---------- */
const SETTINGS = {
  whatsappNumber: "2347011904169", // Nigeria code 234 + 07011904169 (no + or spaces)
  salonName: "Sommy Braids & Beauty"
};

/* ============================================================
   1. MOBILE MENU (hamburger button)
   ============================================================ */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Open or close the menu when the hamburger is clicked
menuToggle.addEventListener("click", function () {
  mainNav.classList.toggle("open");
  menuToggle.classList.toggle("open");

  // aria-expanded tells screen readers whether the menu is open
  const isOpen = mainNav.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the menu after tapping any navigation link
mainNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* ============================================================
   2. HEADER SHADOW ON SCROLL
   ============================================================ */
const header = document.querySelector(".site-header");

window.addEventListener("scroll", function () {
  // Add a soft shadow once the user scrolls down 10 pixels
  header.classList.toggle("scrolled", window.scrollY > 10);
});

/* ============================================================
   3. SCROLL-REVEAL ANIMATION
   Fades sections/cards in as they enter the screen.
   Uses the browser's IntersectionObserver — no library needed.
   ============================================================ */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in"); // CSS handles the fade/slide
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) { revealObserver.observe(item); });
} else {
  // Very old browsers: just show everything
  revealItems.forEach(function (item) { item.classList.add("in"); });
}

/* ============================================================
   4. HERO COUNTERS (numbers count up when the page loads)
   ============================================================ */
const counters = document.querySelectorAll(".count");

function animateCount(el) {
  const target = parseFloat(el.getAttribute("data-count"));
  const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
  const duration = 1500; // milliseconds
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out
    const value = target * eased;
    el.textContent = value.toFixed(decimals);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toFixed(decimals);
  }
  requestAnimationFrame(step);
}

// Start counting as soon as the hero is on screen
counters.forEach(function (el) {
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(el);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.4 });
    counterObserver.observe(el);
  } else {
    animateCount(el);
  }
});

/* ============================================================
   5. SERVICE FILTER BUTTONS
   ============================================================ */
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosen = button.getAttribute("data-filter");

    // Highlight the clicked button
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    // Show matching cards and hide the rest
    serviceCards.forEach(function (card) {
      const category = card.getAttribute("data-category");
      if (chosen === "all" || category === chosen) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

/* ============================================================
   6. "BOOK THIS SERVICE" BUTTONS
   Fills in the service dropdown and scrolls to the booking form
   ============================================================ */
const serviceSelect = document.getElementById("serviceChoice");
const bookingSection = document.getElementById("booking");

document.querySelectorAll(".book-service").forEach(function (button) {
  button.addEventListener("click", function () {
    const serviceName = button.getAttribute("data-service");
    serviceSelect.value = serviceName;
    bookingSection.scrollIntoView({ behavior: "smooth" });

    // Focus the name field so the visitor can start typing right away
    setTimeout(function () {
      document.getElementById("clientName").focus();
    }, 500);
  });
});

/* ============================================================
   7. IMAGE LIGHTBOX (click a flyer to view it larger)
   ============================================================ */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

// Open the lightbox with the clicked image
document.querySelectorAll(".zoomable").forEach(function (image) {
  image.addEventListener("click", function () {
    // currentSrc picks the .webp chosen by the <picture> element
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.getAttribute("data-caption") || "";
    lightbox.hidden = false;
  });
});

// Close the lightbox using the X button
function closeLightbox() {
  lightbox.hidden = true;
}
lightboxClose.addEventListener("click", closeLightbox);

// Also close when clicking the dark area outside the image
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) closeLightbox();
});

// Also close with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});

/* ============================================================
   8. BOOKING FORM -> OPENS WHATSAPP WITH A READY MESSAGE
   No server or backend is needed for this simple landing page.
   ============================================================ */
const bookingForm = document.getElementById("bookingForm");
const formFeedback = document.getElementById("formFeedback");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  // Read the values typed by the visitor
  const name = document.getElementById("clientName").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const service = serviceSelect.value;
  const date = document.getElementById("preferredDate").value;
  const note = document.getElementById("clientNote").value.trim();

  // Build a short, tidy WhatsApp message
  const message =
    "Hello " + SETTINGS.salonName + "! I'd like to book an appointment.\n\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Service: " + service + "\n" +
    (date ? "Preferred date: " + date + "\n" : "") +
    (note ? "Note: " + note + "\n" : "");

  // WhatsApp link format: https://wa.me/<number>?text=<encoded message>
  const whatsappUrl =
    "https://wa.me/" + SETTINGS.whatsappNumber + "?text=" + encodeURIComponent(message);

  formFeedback.textContent = "Opening WhatsApp with your booking message...";
  window.open(whatsappUrl, "_blank", "noopener");
});

/* ============================================================
   9. CURRENT YEAR IN THE FOOTER
   ============================================================ */
document.getElementById("currentYear").textContent = new Date().getFullYear();
