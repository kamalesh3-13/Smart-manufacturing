// Mobile Menu Toggle with Full Screen
function initMobileMenu() {
  const btn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('nav');
  const authButtons = document.querySelector('.navbar > .auth-buttons');

  // Move the auth-buttons block to live inside <nav> so it shows up
  // inside the hamburger/mobile menu (Login, Sign Up, user info, Logout).
  if (nav && authButtons) {
    nav.appendChild(authButtons);
  }

  if (btn) {
    btn.addEventListener('click', () => {
      nav.classList.toggle('active');
      // Add animation to button
      btn.style.animation = 'spin 0.5s ease-in-out';
      setTimeout(() => {
        btn.style.animation = '';
      }, 500);
    });

    // Close menu when link is clicked
    document.querySelectorAll('nav a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        btn.style.animation = 'spin 0.5s ease-in-out reverse';
        setTimeout(() => {
          btn.style.animation = '';
        }, 500);
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('header')) {
        nav.classList.remove('active');
      }
    });
  }
}

// Form Validation
function validateForm(form) {
  const inputs = form.querySelectorAll('input, textarea');
  let isValid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#f44336';
      isValid = false;
    } else {
      input.style.borderColor = '#e0e0e0';
    }

    // Email validation
    if (input.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        input.style.borderColor = '#f44336';
        isValid = false;
      }
    }
  });

  return isValid;
}

// Form Submission Handler
function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  
  if (validateForm(form)) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show success message with animation
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = '✓ Message sent successfully! We will be in touch soon.';
    successDiv.style.animation = 'slideInDown 0.3s ease-out';
    form.parentElement.insertBefore(successDiv, form);
    
    // Clear form
    form.reset();
    
    // Remove success message after 5 seconds
    setTimeout(() => {
      successDiv.style.animation = 'fadeOut 0.3s ease-in';
      setTimeout(() => {
        successDiv.remove();
      }, 300);
    }, 5000);

    console.log('Form Data:', data);
  }
}

// Attach form listeners
function initForms() {
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', handleFormSubmit);
  });
}

// Smooth scroll for navigation links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}

// Scroll animation for elements
function initScrollAnimation() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'slideUp 0.6s ease-out forwards';
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.feature-card, .blog-card, .contact-item, .feature-detail').forEach(el => {
    observer.observe(el);
  });
}

// Remove preloader
function removePreloader() {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
      preloader.style.pointerEvents = 'none';
    }, 2500);
  }
}

// Password strength indicator
function initPasswordStrength() {
  const passwordInput = document.querySelector('input[type="password"]');
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      const strength = calculatePasswordStrength(this.value);
      const feedback = document.querySelector('.password-strength');
      
      if (!feedback) {
        const feedbackDiv = document.createElement('div');
        feedbackDiv.className = 'password-strength';
        feedbackDiv.style.marginTop = '8px';
        feedbackDiv.style.fontSize = '12px';
        feedbackDiv.style.fontWeight = '600';
        this.parentElement.appendChild(feedbackDiv);
      }
      
      const strengthText = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
      const feedbackDiv = document.querySelector('.password-strength');
      feedbackDiv.textContent = 'Strength: ' + strengthText[strength];
      feedbackDiv.style.color = ['#f44336', '#ff9800', '#ffc107', '#8bc34a', '#4caf50'][strength];
      feedbackDiv.style.animation = 'slideInDown 0.3s ease-out';
    });
  }
}

function calculatePasswordStrength(password) {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z\d]/.test(password)) strength++;
  return Math.min(strength - 1, 4);
}

// Social media share functionality
function initShareButtons() {
  document.querySelectorAll('.share-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const platform = this.dataset.platform;
      const url = encodeURIComponent(window.location.href);
      const title = encodeURIComponent(document.title);
      let shareUrl = '';

      switch(platform) {
        case 'facebook':
          shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
          break;
        case 'twitter':
          shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
          break;
        case 'linkedin':
          shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
          break;
      }

      if (shareUrl) window.open(shareUrl, '_blank');
    });
  });
}

// Newsletter subscription
function initNewsletterSubscription() {
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]');
      
      if (email.value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = '✓ Thank you for subscribing!';
        successDiv.style.animation = 'slideInDown 0.3s ease-out';
        this.parentElement.insertBefore(successDiv, this);
        email.value = '';
        
        setTimeout(() => {
          successDiv.style.animation = 'fadeOut 0.3s ease-in';
          setTimeout(() => {
            successDiv.remove();
          }, 300);
        }, 5000);
      }
    });
  }
}

// Lazy load images
function initLazyLoad() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
}

// Active navigation link on scroll
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section, main');
  const navLinks = document.querySelectorAll('nav a');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Initialize all functions when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  removePreloader();
  initAuthState();
  initMobileMenu();
  initForms();
  initSmoothScroll();
  initScrollAnimation();
  initPasswordStrength();
  initShareButtons();
  initNewsletterSubscription();
  initLazyLoad();
  updateActiveNavLink();
});

// Add ripple effect to buttons
function addRippleEffect() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Only create ripple if click is within button
      if (e.clientX === 0 && e.clientY === 0) return;
      
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      ripple.style.position = 'absolute';

      // Ensure button has position relative
      if (getComputedStyle(this).position === 'static') {
        this.style.position = 'relative';
      }

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// Counter animation for statistics
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const counter = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target;
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(start);
    }
  }, 16);
}

// Parallax effect
function initParallax() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  if (parallaxElements.length) {
    window.addEventListener('scroll', () => {
      parallaxElements.forEach(element => {
        const scrollPosition = window.pageYOffset;
        const elementPosition = element.offsetTop;
        const distance = scrollPosition - elementPosition;
        element.style.transform = `translateY(${distance * 0.5}px)`;
      });
    });
  }
}

// Back to top button
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// Authentication state management
function initAuthState() {
  // Check if user is logged in (from localStorage)
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const authButtons = document.querySelector('.auth-buttons');

  if (isLoggedIn && authButtons) {
    const userName = localStorage.getItem('userName') || 'User';
    authButtons.innerHTML = `
      <span style="color: #333; padding: 8px 15px; font-weight: 500;">👤 ${userName}</span>
      <button type="button" class="logout-btn btn btn-text">Logout</button>
    `;
    const logoutBtn = authButtons.querySelector('.logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', logout);
    }
  }
}

// Logout function (works regardless of current page depth)
function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userName');
  // Figure out the correct relative path back to the site root
  const inPagesFolder = window.location.pathname.includes('/pages/');
  window.location.href = inPagesFolder ? '../index.html' : 'index.html';
}

// Call all initialization functions
window.addEventListener('load', () => {
  addRippleEffect();
  initParallax();
  initBackToTop();
  
  // Add stagger animation to multiple elements
  document.querySelectorAll('.feature-card, .tech-card, .blog-card').forEach((el, index) => {
    el.style.animationDelay = `${index * 0.1}s`;
  });
});

// Smooth page transitions
window.addEventListener('beforeunload', () => {
  const main = document.querySelector('main');
  if (main) {
    main.style.animation = 'fadeOut 0.3s ease-in';
  }
});

// Add cursor pointer effect to interactive elements
function initCursorEffects() {
  document.querySelectorAll('.feature-card, .blog-card, .contact-item, .btn, .social-link').forEach(el => {
    el.addEventListener('mouseenter', function() {
      this.style.cursor = 'pointer';
    });
  });
}

// Additional animations on page load
function initPageLoadAnimations() {
  const elements = document.querySelectorAll('.hero-content, .section-title, .navbar');
  elements.forEach((el, index) => {
    el.style.animation = `slideUp 0.6s ease-out ${index * 0.1}s both`;
  });
}

// Call additional animations after DOM loads
document.addEventListener('DOMContentLoaded', function() {
  initCursorEffects();
  initPageLoadAnimations();
});

// Add scroll reveal animations
const scrollRevealElements = document.querySelectorAll('.feature-detail, .overview-content');
const scrollRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInScale 0.6s ease-out forwards';
      scrollRevealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

scrollRevealElements.forEach(el => scrollRevealObserver.observe(el));
