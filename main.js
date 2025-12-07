/* ============================================
   MDM DAWADI HOSPITAL - MAIN JAVASCRIPT
   ============================================ */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function () {
    initLoadingScreen();
    initNavigation();
    initScrollAnimations();
    initCounters();
    initMobileMenu();
    initSmoothScroll();
    initCircularGallery();
    initTestimonialsCarousel();
    initFormValidation();
});


/* ============================================
   LOADING SCREEN WITH ECG ANIMATION
   ============================================ */
function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    const body = document.body;

    if (!loadingScreen) return;

    // Hide loading screen after page loads
    window.addEventListener('load', function () {
        setTimeout(function () {
            loadingScreen.classList.add('hidden');
            body.classList.remove('loading');
        }, 1500);
    });

    // Force hide after 3 seconds max (safety fallback)
    setTimeout(function () {
        if (!loadingScreen.classList.contains('hidden')) {
            loadingScreen.classList.add('hidden');
            body.classList.remove('loading');
        }
    }, 3000);
}


/* ============================================
   NAVIGATION
   ============================================ */
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        // Add scrolled class when scrolled down
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide/show navbar on scroll
        if (currentScroll > lastScroll && currentScroll > 300) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });

    // Active link highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   MOBILE MENU
   ============================================ */
function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-menu');
    const overlay = document.querySelector('.nav-overlay');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
        menu.classList.toggle('active');
        toggle.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!menu.contains(e.target) && !toggle.contains(e.target)) {
            menu.classList.remove('active');
            toggle.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });

    // Close menu when clicking a link
    const navLinks = menu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            menu.classList.remove('active');
            toggle.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.scroll-fade-up, .scroll-fade-left, .scroll-fade-right, .scroll-scale, .reveal');

    if (!animatedElements.length) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view', 'active');
                // Don't unobserve to allow re-animation if needed
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
}

/* ============================================
   COUNTER ANIMATION
   ============================================ */
function initCounters() {
    const counters = document.querySelectorAll('.counter-number');
    if (!counters.length) return;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(function () {
        current += step;
        if (current >= target) {
            element.textContent = target.toLocaleString() + (element.getAttribute('data-suffix') || '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   CIRCULAR GALLERY
   ============================================ */
function initCircularGallery() {
    const gallery = document.querySelector('.circular-gallery');
    if (!gallery) return;

    const track = gallery.querySelector('.circular-gallery-track');
    const items = gallery.querySelectorAll('.circular-gallery-item');
    let isPaused = false;

    // Click to pause/resume
    gallery.addEventListener('click', function (e) {
        if (e.target.closest('.circular-gallery-item')) {
            // Open lightbox for clicked image
            const img = e.target.closest('.circular-gallery-item').querySelector('img');
            openLightbox(img.src, img.alt);
        } else {
            isPaused = !isPaused;
            track.classList.toggle('paused', isPaused);
        }
    });

    // Hover pause
    items.forEach(item => {
        item.addEventListener('mouseenter', () => track.classList.add('paused'));
        item.addEventListener('mouseleave', () => {
            if (!isPaused) track.classList.remove('paused');
        });
    });
}

/* ============================================
   LIGHTBOX
   ============================================ */
function openLightbox(src, alt) {
    // Create lightbox if it doesn't exist
    let lightbox = document.querySelector('.lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.className = 'lightbox modal-backdrop';
        lightbox.innerHTML = `
            <div class="lightbox-content modal-content">
                <button class="lightbox-close" aria-label="Close">&times;</button>
                <img src="" alt="" class="lightbox-image">
            </div>
        `;
        document.body.appendChild(lightbox);

        // Close on click outside or close button
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                lightbox.classList.remove('active');
            }
        });

        // Close on escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') lightbox.classList.remove('active');
        });
    }

    const img = lightbox.querySelector('.lightbox-image');
    img.src = src;
    img.alt = alt || '';
    lightbox.classList.add('active');
}

/* ============================================
   TESTIMONIALS CAROUSEL
   ============================================ */
function initTestimonialsCarousel() {
    const carousel = document.querySelector('.testimonials-carousel');
    if (!carousel) return;

    const track = carousel.querySelector('.testimonials-track');
    if (!track) return;

    // Clone items for infinite scroll
    const items = track.innerHTML;
    track.innerHTML = items + items;

    // Pause on hover
    carousel.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    carousel.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
}

/* ============================================
   FORM VALIDATION
   ============================================ */
function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');

    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;
            const inputs = form.querySelectorAll('[required]');

            inputs.forEach(input => {
                if (!validateInput(input)) {
                    isValid = false;
                    showError(input);
                } else {
                    clearError(input);
                }
            });

            if (isValid) {
                // Show success message
                showNotification('Form submitted successfully!', 'success');
                form.reset();
            }
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function () {
                if (this.hasAttribute('required')) {
                    if (validateInput(this)) {
                        clearError(this);
                    } else {
                        showError(this);
                    }
                }
            });
        });
    });
}

function validateInput(input) {
    const value = input.value.trim();
    const type = input.type;

    if (!value) return false;

    if (type === 'email') {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    if (type === 'tel') {
        return /^[\d\s\-\+]{10,}$/.test(value);
    }

    return true;
}

function showError(input) {
    input.classList.add('error');
    const errorMsg = input.parentElement.querySelector('.error-message');
    if (!errorMsg) {
        const msg = document.createElement('span');
        msg.className = 'error-message';
        msg.textContent = input.getAttribute('data-error') || 'This field is required';
        input.parentElement.appendChild(msg);
    }
}

function clearError(input) {
    input.classList.remove('error');
    const errorMsg = input.parentElement.querySelector('.error-message');
    if (errorMsg) errorMsg.remove();
}

/* ============================================
   NOTIFICATIONS
   ============================================ */
function showNotification(message, type = 'info') {
    const container = getNotificationContainer();
    const notification = document.createElement('div');
    notification.className = `notification notification-${type} notification-enter`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    container.appendChild(notification);

    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        removeNotification(notification);
    });

    // Auto remove after 5 seconds
    setTimeout(() => removeNotification(notification), 5000);
}

function removeNotification(notification) {
    notification.classList.remove('notification-enter');
    notification.classList.add('notification-exit');
    setTimeout(() => notification.remove(), 300);
}

function getNotificationContainer() {
    let container = document.querySelector('.notification-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
    return container;
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Lazy loading images
function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', initLazyLoad);
