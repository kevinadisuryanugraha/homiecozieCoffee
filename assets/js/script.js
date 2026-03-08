// Homie Cozie - Main Script

document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
  initReservationForm();
  initMobileMenu();
  initMenuTabs();
  updateLiveMusicSchedule();
});

/* -------------------------------------------------------------------------- */
/*                               Scroll Animations                            */
/* -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  revealElements.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/*                              Reservation System                            */
/* -------------------------------------------------------------------------- */
function initReservationForm() {
  const form = document.getElementById("wa-form");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Get Values
      const name = document.getElementById("name").value;
      const date = document.getElementById("date").value; // YYYY-MM-DD
      const time = document.getElementById("time").value;
      const pax = document.getElementById("pax").value;
      const event = document.getElementById("event").value;

      // Format Date to Indonesia format (Manual simple way)
      // YYYY-MM-DD -> DD/MM/YYYY
      const dateObj = new Date(date);
      const dateStr = dateObj.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      // Construct Message
      let message = `Halo Homie Cozie, saya ingin reservasi:\n\n`;
      message += `👤 Nama: ${name}\n`;
      message += `📅 Tanggal: ${dateStr}\n`;
      message += `⏰ Jam: ${time}\n`;
      message += `👥 Jumlah: ${pax} Orang\n`;

      if (event) {
        message += `🎉 Event: ${event}\n`;
      }

      // Encode and Redirect
      const phoneNumber = "6281234567890"; // REPLACE WITH CLIENT NUMBER
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
        message
      )}`;

      window.open(whatsappUrl, "_blank");
    });
  }
}

/* -------------------------------------------------------------------------- */
/*                                Mobile Menu                                 */
/* -------------------------------------------------------------------------- */
function initMobileMenu() {
  const btn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (btn && navLinks) {
    btn.addEventListener("click", () => {
      btn.classList.toggle("open");
      navLinks.classList.toggle("active");
    });

    // Close menu when link clicked
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        btn.classList.remove("open");
        navLinks.classList.remove("active");
      });
    });
  }
}

/* -------------------------------------------------------------------------- */
/*                             Live Music Logic                               */
/* -------------------------------------------------------------------------- */
function updateLiveMusicSchedule() {
  // This could be enhanced to show dates for "This Friday" and "This Saturday"
  // For now, the static HTML fallbacks work fine as general placeholders.
  // In a real CMS, this would fetch from an API.

  console.log("Homie Cozie script loaded.");
}

/* -------------------------------------------------------------------------- */
/*                                Menu Tabs                                   */
/* -------------------------------------------------------------------------- */
function initMenuTabs() {
  // ... existing tab logic ...
}

/* -------------------------------------------------------------------------- */
/*                            Parallax Effect                                 */
/* -------------------------------------------------------------------------- */
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  // Hero Parallax
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) {
    // Move background slower (0.5 speed)
    heroBg.style.transform = `translateY(${scrollY * 0.5}px)`;
  }

  // Section Parallax
  const parallaxSections = document.querySelectorAll(".parallax-section");
  parallaxSections.forEach((section) => {
    const bg = section.querySelector(".parallax-bg");
    if (bg) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      // Check if valid range
      if (
        scrollY > sectionTop - window.innerHeight &&
        scrollY < sectionTop + sectionHeight
      ) {
        const distance = scrollY - sectionTop;
        bg.style.transform = `translateY(${distance * 0.4}px)`;
      }
    }
  });
});

/* -------------------------------------------------------------------------- */
/*                                Menu Tabs                                   */
/* -------------------------------------------------------------------------- */
function initMenuTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  const grids = document.querySelectorAll(".menu-grid");

  if (tabs.length > 0) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        // Remove active class from all
        tabs.forEach((t) => t.classList.remove("active"));
        grids.forEach((g) => g.classList.remove("active"));

        // Add active to current
        tab.classList.add("active");

        // Show target grid
        const targetId = tab.getAttribute("data-tab");
        const targetGrid = document.getElementById(targetId);
        if (targetGrid) {
          targetGrid.classList.add("active");
          // Re-trigger scroll animation for elements in new grid
          const hiddenElements =
            targetGrid.querySelectorAll(".reveal-on-scroll");
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("active");
              }
            });
          });
          hiddenElements.forEach((el) => observer.observe(el));
        }
      });
    });
  }
}
