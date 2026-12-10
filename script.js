document.addEventListener('DOMContentLoaded', () => {
  const heroSection = document.getElementById('hero');
  const heroImg = document.querySelector('.hero-img');
  const hireBtn = document.getElementById('hireBtn');

  // Subtle 3D mouse-move parallax effect on your portrait
  heroSection.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 35;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 35;
    heroImg.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
  });

  // Reset image position smoothly when mouse leaves hero section
  heroSection.addEventListener('mouseleave', () => {
    heroImg.style.transform = 'translate(0px, 0px)';
  });

  // Interactive feedback on "Hire Me" button click
  hireBtn.addEventListener('click', (e) => {
    // Remove e.preventDefault() once you add a #contact section to the page
    e.preventDefault();
    alert("Thanks for reaching out! Let's build something amazing together.");
  });
});

// Navigation
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle mobile menu open/close
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Close mobile menu and update active state when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');

      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Add subtle shadow and deeper background when scrolling down
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
});

// Footer
document.addEventListener('DOMContentLoaded', () => {
  const footerYear = document.getElementById('footerYear');
  const backToTopBtn = document.getElementById('backToTopBtn');

  // Keep copyright year current automatically
  if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = currentYear > 2026 ? `2026–${currentYear}` : `${currentYear}`;
  }

  // Smooth scroll back to the top of the page
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
// about section code
// 3. Scroll Reveal & Animated Number Counters using IntersectionObserver
  const observerOptions = {
    threshold: 0.2
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");

        // Trigger number count-up if stats exist inside this block
        const counters = entry.target.querySelectorAll(".stat-number");
        counters.forEach((counter) => {
          const target = +counter.getAttribute("data-target");
          const duration = 1500; // ms
          const increment = target / (duration / 16);
          let current = 0;

          const updateCounter = () => {
            current += increment;
            if (current < target) {
              counter.innerText = Math.ceil(current);
              requestAnimationFrame(updateCounter);
            } else {
              counter.innerText = target;
            }
          };
          updateCounter();
        });

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all reveal elements (especially below-the-fold sections)
  document.querySelectorAll(".about .reveal").forEach((el) => {
    scrollObserver.observe(el);
  });
  // skill section code
  // 4. Skills Section: Scroll Progress Bar Animation & Category Filtering
  const skillsSection = document.querySelector(".skills");
  const progressBars = document.querySelectorAll(".progress-fill");

  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");

        // Animate progress bars when the grid enters view
        if (entry.target.classList.contains("skills-grid")) {
          progressBars.forEach((bar) => {
            bar.style.width = bar.getAttribute("data-width");
          });
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".skills .reveal").forEach((el) => {
    skillsObserver.observe(el);
  });

  // Category Tab Filtering
  const tabButtons = document.querySelectorAll(".tab-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button state
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-category");

      skillCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
  // project section code
  // 5. Projects Section: Scroll Reveal & Category Filtering
  const projectRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".projects .reveal").forEach((el) => {
    projectRevealObserver.observe(el);
  });

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
  // gallery
  // 7. Gallery Section: Category Filtering & Lightbox Navigation
  const galleryFilterBtns = document.querySelectorAll(".gallery-filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
  const lightboxNextBtn = document.getElementById("lightboxNextBtn");

  let activeLightboxIndex = 0;

  function getVisibleGalleryItems() {
    return galleryItems.filter((item) => !item.classList.contains("hidden"));
  }

  function openLightboxAt(index) {
    const visible = getVisibleGalleryItems();
    if (!visible.length || !lightbox || !lightboxImg || !lightboxCaption) return;
    activeLightboxIndex = (index + visible.length) % visible.length;
    const item = visible[activeLightboxIndex];
    const img = item.querySelector("img");
    lightboxImg.src = img ? img.src : "";
    lightboxImg.alt = img ? img.alt : "";
    lightboxCaption.textContent = item.getAttribute("data-caption") || (img ? img.alt : "");
    lightbox.hidden = false;
  }

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      galleryFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-gallery-filter");
      galleryItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");
        if (category === "all" || itemCategory === category) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const visible = getVisibleGalleryItems();
      const idx = visible.indexOf(item);
      if (idx !== -1) openLightboxAt(idx);
    });
  });

  if (lightboxCloseBtn && lightbox) {
    lightboxCloseBtn.addEventListener("click", () => {
      lightbox.hidden = true;
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.hidden = true;
    });
  }

  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener("click", () => openLightboxAt(activeLightboxIndex - 1));
  }

  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener("click", () => openLightboxAt(activeLightboxIndex + 1));
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") lightbox.hidden = true;
    if (e.key === "ArrowLeft") openLightboxAt(activeLightboxIndex - 1);
    if (e.key === "ArrowRight") openLightboxAt(activeLightboxIndex + 1);
  });

  document.querySelectorAll(".gallery .reveal").forEach((el) => {
    scrollObserver.observe(el);
  });