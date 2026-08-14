/* ==========================================================================
   Cozy Blend Café — Main Interactive JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
  initGalleryLightbox();
  initTestimonialsCarousel();
});

/* --------------------------------------------------------------------------
   Sticky Navbar & Mobile Menu Drawer
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navWrapper = document.querySelector('.nav-links-wrapper');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    highlightActiveSection();
  });

  // Mobile menu toggle
  if (hamburger && navWrapper) {
    hamburger.addEventListener('click', () => {
      navWrapper.classList.toggle('open');
      const isExpanded = navWrapper.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navWrapper.classList.remove('open');
      });
    });
  }
}

// Highlight active section in navbar based on scroll position
function highlightActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.pageYOffset;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 120;
    const sectionId = current.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add('active');
      } else {
        navLink.classList.remove('active');
      }
    }
  });
}

/* --------------------------------------------------------------------------
   Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(element => revealObserver.observe(element));
}

/* --------------------------------------------------------------------------
   Gallery Lightbox Modal
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  if (galleryItems.length === 0) return;

  // Create modal container dynamically if not exists
  let modal = document.getElementById('lightbox-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'lightbox-modal';
    modal.className = 'lightbox-modal';
    modal.innerHTML = `
      <div class="lightbox-content">
        <button class="lightbox-close" aria-label="Close modal">&times;</button>
        <img id="lightbox-img" src="" alt="Gallery Preview">
        <div class="lightbox-caption">
          <h4 id="lightbox-title"></h4>
          <p id="lightbox-desc"></p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    // Style modal dynamically
    const style = document.createElement('style');
    style.textContent = `
      .lightbox-modal {
        position: fixed;
        inset: 0;
        z-index: 3000;
        background: rgba(15, 8, 4, 0.9);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
        padding: 1.5rem;
      }
      .lightbox-modal.active {
        opacity: 1;
        pointer-events: auto;
      }
      .lightbox-content {
        position: relative;
        max-width: 800px;
        width: 100%;
        background: var(--color-espresso-dark);
        border-radius: var(--radius-md);
        overflow: hidden;
        border: 1px solid var(--color-crema-gold);
        box-shadow: var(--shadow-lg);
      }
      .lightbox-content img {
        width: 100%;
        max-height: 520px;
        object-fit: cover;
      }
      .lightbox-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: rgba(0,0,0,0.6);
        color: white;
        border: none;
        font-size: 2rem;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        cursor: pointer;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .lightbox-caption {
        padding: 1.25rem 1.75rem;
        color: var(--color-cream-light);
      }
      .lightbox-caption h4 {
        font-family: var(--font-heading);
        color: var(--color-crema-gold);
        font-size: 1.3rem;
      }
    `;
    document.head.appendChild(style);
  }

  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const closeBtn = modal.querySelector('.lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-overlay h4')?.textContent || '';
      const desc = item.querySelector('.gallery-overlay p')?.textContent || '';

      lightboxImg.src = img.src;
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = desc;

      modal.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
}

/* --------------------------------------------------------------------------
   Testimonials Auto/Manual Switching
   -------------------------------------------------------------------------- */
function initTestimonialsCarousel() {
  const testimonials = [
    {
      quote: "Cozy Blend is my sacred morning spot! The Cozy Caramel Latte is unreal, and the warm wooden interior makes working or reading feel so peaceful.",
      author: "Elena Rostova",
      role: "Regular since 2022",
      stars: "★★★★★"
    },
    {
      quote: "The open mic acoustic nights are magic. It really captures what a neighborhood café should be — genuine coffee lovers and warm community vibes.",
      author: "Marcus Vance",
      role: "Local Musician & Coffee Enthusiast",
      stars: "★★★★★"
    },
    {
      quote: "Best pastries in town by far! Their warm cinnamon rolls paired with an oat milk pour-over coffee is the ultimate weekend treat.",
      author: "Sophia Chen",
      role: "Food & Lifestyle Blogger",
      stars: "★★★★★"
    }
  ];

  let currentIndex = 0;
  const quoteEl = document.querySelector('.quote-text');
  const authorNameEl = document.querySelector('.author-details h4');
  const authorRoleEl = document.querySelector('.author-details p');
  const starsEl = document.querySelector('.stars');

  if (!quoteEl) return;

  function updateTestimonial(index) {
    const t = testimonials[index];
    quoteEl.style.opacity = 0;
    
    setTimeout(() => {
      quoteEl.textContent = `"${t.quote}"`;
      authorNameEl.textContent = t.author;
      authorRoleEl.textContent = t.role;
      starsEl.textContent = t.stars;
      quoteEl.style.opacity = 1;
    }, 250);
  }

  // Rotate every 6 seconds
  setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateTestimonial(currentIndex);
  }, 6000);
}

/* Helper function to trigger toast notification */
window.showToast = function(message) {
  let toast = document.querySelector('.toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
};
