// ============================================
// PERFORMANCE OPTIMIZATIONS APPLIED
// ============================================
// ✓ RequestAnimationFrame for smooth 60fps scroll effects
// ✓ Passive event listeners to prevent scroll blocking
// ✓ Batched DOM queries for element selection
// ✓ IntersectionObserver for efficient scroll animations
// ✓ GPU acceleration with transform3d
// ✓ Removed smooth scroll behavior for better performance
// ✓ Optimized parallax with transform instead of background-position
// ✓ Efficient scroll progress bar updates
// ============================================

// ============================================
// CONFIGURATION
// ============================================

const BACKEND_URL = 'http://localhost:5000'; // Change this to your backend URL
const API = `${BACKEND_URL}/api`;

// ============================================
// TOAST NOTIFICATION SYSTEM
// ============================================

class Toast {
    static show(message, type = 'success', duration = 3000) {
        const container = document.getElementById('toast-container');
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        // Auto-remove after duration
        setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, duration);
    }

    static success(message, duration = 3000) {
        this.show(message, 'success', duration);
    }

    static error(message, duration = 3000) {
        this.show(message, 'error', duration);
    }
}

// ============================================
// WISHLIST FUNCTIONALITY
// ============================================

class WishlistManager {
    constructor() {
        this.form = document.getElementById('wishlist-form');
        this.nameInput = document.getElementById('name-input');
        this.emailInput = document.getElementById('email-input');
        this.submitBtn = document.getElementById('submit-btn');
        this.wishlistCountElement = document.getElementById('wishlist-count');
        
        this.setupEventListeners();
        this.fetchWishlistCount();
    }

    setupEventListeners() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const name = this.nameInput.value.trim();
        const email = this.emailInput.value.trim();
        
        // Validation
        if (!name || !email) {
            Toast.error('Please fill in all fields');
            return;
        }

        // Email validation
        if (!this.isValidEmail(email)) {
            Toast.error('Please enter a valid email address');
            return;
        }

        // Disable button during submission
        this.submitBtn.disabled = true;
        const originalText = this.submitBtn.textContent;
        this.submitBtn.textContent = 'ADDING...';

        try {
            // Try to submit to backend
            const response = await fetch(`${API}/wishlist`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email })
            });

            if (response.ok) {
                Toast.success("You're on the list! We'll notify you when the game launches.");
                this.form.reset();
                this.fetchWishlistCount();
            } else if (response.status === 400) {
                Toast.error('This email is already on the wishlist!');
            } else {
                Toast.error('Something went wrong. Please try again.');
            }
        } catch (error) {
            // If backend is not available, show a demo message
            console.warn('Backend not available:', error);
            Toast.success('Thanks for your interest! (Demo mode - no backend)');
            this.form.reset();
        } finally {
            // Re-enable button
            this.submitBtn.disabled = false;
            this.submitBtn.textContent = originalText;
        }
    }

    async fetchWishlistCount() {
        try {
            const response = await fetch(`${API}/wishlist/count`);
            if (response.ok) {
                const data = await response.json();
                this.updateWishlistCount(data.count);
            }
        } catch (error) {
            console.warn('Could not fetch wishlist count:', error);
            // Demo mode - show a random count
            const demoCount = Math.floor(Math.random() * 5000) + 1000;
            this.updateWishlistCount(demoCount);
        }
    }

    updateWishlistCount(count) {
        if (count > 0 && this.wishlistCountElement) {
            this.wishlistCountElement.textContent = `${count.toLocaleString()} souls already waiting`;
            this.wishlistCountElement.style.display = 'block';
        }
    }

    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

class ScrollAnimations {
    constructor() {
        this.animatedElements = new Set();
        this.setupIntersectionObserver();
    }

    setupIntersectionObserver() {
        // Use a lower threshold for better performance
        const observerOptions = {
            threshold: [0.01],
            rootMargin: '50px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                    this.animateElement(entry.target);
                    this.animatedElements.add(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Batch query for better performance
        const scrollAnimatedElements = document.querySelectorAll(
            '.scroll-fade-in, .scroll-slide-left, .scroll-slide-right, ' +
            '.scroll-scale-up, .scroll-rotate-in, .scroll-bounce-in, ' +
            '.scroll-glow, .scroll-flip, .scroll-pulse'
        );

        scrollAnimatedElements.forEach(el => {
            observer.observe(el);
        });
    }

    animateElement(element) {
        // Trigger reflow to restart animation
        void element.offsetWidth;
        element.classList.add('animated');
    }
}

// ============================================
// ADVANCED SCROLL EFFECTS
// ============================================

class AdvancedScrollEffects {
    constructor() {
        this.scrollProgressBar = null;
        this.heroBg = document.querySelector('.hero-bg');
        this.lastScrollPosition = 0;
        this.ticking = false;
        this.setupParallaxElements();
        this.setupScrollProgress();
        this.setupRevealOnScroll();
    }

    setupParallaxElements() {
        if (this.heroBg) {
            // Use passive event listener for better performance
            window.addEventListener('scroll', () => {
                if (!this.ticking) {
                    window.requestAnimationFrame(() => {
                        this.updateParallax();
                        this.ticking = false;
                    });
                    this.ticking = true;
                }
            }, { passive: true });
        }
    }

    updateParallax() {
        if (this.heroBg) {
            const scrollPosition = window.scrollY;
            // Use transform instead of background-position for better performance
            const offset = scrollPosition * 0.5;
            this.heroBg.style.transform = `translateY(${offset}px)`;
        }
    }

    setupScrollProgress() {
        this.scrollProgressBar = document.createElement('div');
        this.scrollProgressBar.id = 'scroll-progress';
        this.scrollProgressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(to right, #7f1d1d, #dc2626);
            width: 0;
            z-index: 10001;
            will-change: width;
            transform: translateZ(0);
        `;
        
        if (!document.getElementById('scroll-progress')) {
            document.body.appendChild(this.scrollProgressBar);
        }

        window.addEventListener('scroll', () => {
            if (!this.ticking) {
                window.requestAnimationFrame(() => {
                    this.updateScrollProgress();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        }, { passive: true });
    }

    updateScrollProgress() {
        if (this.scrollProgressBar) {
            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            this.scrollProgressBar.style.width = scrolled + '%';
        }
    }

    setupRevealOnScroll() {
        const revealElements = document.querySelectorAll('.section-header, .feature-card, .gallery-item, .wishlist-text');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => {
            if (!el.classList.contains('animated')) {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                revealObserver.observe(el);
            }
        });
    }
}

// ============================================
// SCROLL ANIMATIONS (Original)
// ============================================

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

class SmoothScroll {
    constructor() {
        this.setupSmoothScroll();
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'auto',
                        block: 'start'
                    });
                }
            }, { passive: false });
        });
    }
}

// ============================================
// GALLERY INTERACTION
// ============================================

class GalleryInteraction {
    constructor() {
        this.setupGallery();
    }

    setupGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach((item, index) => {
            // Add slight rotation variations
            const rotation = (index % 2 === 0 ? -0.5 : 0.5);
            item.style.transform = `rotate(${rotation}deg)`;
        });
    }
}

// ============================================
// PARALLAX EFFECT
// ============================================

class ParallaxEffect {
    constructor() {
        this.heroBg = document.querySelector('.hero-bg');
        this.ticking = false;
        this.setupParallax();
    }

    setupParallax() {
        if (this.heroBg) {
            // Use passive event listener and requestAnimationFrame for optimal performance
            window.addEventListener('scroll', () => {
                if (!this.ticking) {
                    window.requestAnimationFrame(() => {
                        this.updateParallax();
                        this.ticking = false;
                    });
                    this.ticking = true;
                }
            }, { passive: true });
        }
    }

    updateParallax() {
        if (this.heroBg) {
            const scrollPosition = window.scrollY;
            // Use transform3d for better GPU acceleration
            this.heroBg.style.transform = `translate3d(0, ${scrollPosition * 0.5}px, 0)`;
        }
    }
}

// ============================================
// RESPONSIVE MENU (Future enhancement)
// ============================================

class ResponsiveMenu {
    constructor() {
        this.setupMenu();
    }

    setupMenu() {
        // Add responsive menu logic here if needed
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    handleResize() {
        // Handle responsive behavior
    }
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

class KeyboardNavigation {
    constructor() {
        this.setupKeyboardNavigation();
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Add keyboard shortcuts here
            switch(e.key) {
                case 'Escape':
                    this.closeModals();
                    break;
                // Add more keyboard shortcuts as needed
            }
        });
    }

    closeModals() {
        // Close any open modals if they exist
    }
}

// ============================================
// LAZY LOADING IMAGES
// ============================================

class LazyLoadImages {
    constructor() {
        this.setupLazyLoad();
    }

    setupLazyLoad() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }
}

// ============================================
// THEME MANAGER
// ============================================

class ThemeManager {
    constructor() {
        this.setupTheme();
    }

    setupTheme() {
        // Check for saved theme preference or default to dark theme
        const savedTheme = localStorage.getItem('theme') || 'dark';
        this.setTheme(savedTheme);
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }

    getTheme() {
        return localStorage.getItem('theme') || 'dark';
    }
}

// ============================================
// APP INITIALIZATION
// ============================================

class App {
    constructor() {
        this.init();
    }

    init() {
        // Initialize all modules
        new ThemeManager();
        new WishlistManager();
        new SmoothScroll();
        new ScrollAnimations();
        new AdvancedScrollEffects();
        new GalleryInteraction();
        new ParallaxEffect();
        new KeyboardNavigation();
        new ResponsiveMenu();
        new LazyLoadImages();

        // Log that app is ready
        console.log('Locked In Fear - Landing Page Loaded');
    }
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Throttle function for frequent events - increased from 10ms to 60ms for 60fps
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Debounce function for scroll/resize events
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

// ============================================
// DOM READY
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new App();
    });
} else {
    // DOM is already loaded
    new App();
}

// ============================================
// SERVICE WORKER REGISTRATION (Optional)
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js').catch(err => console.log('SW registration failed:', err));
    });
}
