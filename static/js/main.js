// Main JavaScript file for WisdomWeb

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeFormValidation();
    initializeScrollEffects();
    initializeLazyLoading();
    initializeTooltips();
    initializeModalHandlers();
});

// Animation handling
function initializeAnimations() {
    // Add intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });

    // Observe elements for animation
    document.querySelectorAll('.card, .process-step, .stats-card').forEach(el => {
        observer.observe(el);
    });

    // Counter animation for statistics
    animateCounters();
}

// Counter animation
function animateCounters() {
    const displays = document.querySelectorAll('[class*="display-"]');
    const counters = Array.from(displays).filter(el => 
        el.textContent.includes('%') || el.textContent.includes('+')
    );
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        if (target && target > 0) {
            animateValue(counter, 0, target, 2000);
        }
    });
}

function animateValue(element, start, end, duration) {
    let current = start;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (element.textContent.includes('%') ? '%' : '+');
    }, 16);
}

// Form validation and enhancement
function initializeFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
                
                // Focus on first invalid field
                const firstInvalid = form.querySelector(':invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
            form.classList.add('was-validated');
        });

        // Real-time validation feedback
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.checkValidity()) {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                } else {
                    this.classList.remove('is-valid');
                    this.classList.add('is-invalid');
                }
            });
        });
    });

    // Enhanced contact form
    enhanceContactForm();
}

function enhanceContactForm() {
    const serviceSelect = document.getElementById('service');
    const budgetSelect = document.getElementById('budget');
    const messageTextarea = document.getElementById('message');

    if (serviceSelect && messageTextarea) {
        serviceSelect.addEventListener('change', function() {
            const service = this.value;
            if (service && messageTextarea.value.trim() === '') {
                updateMessagePlaceholder(service, messageTextarea);
            }
        });
    }

    // Auto-resize textarea
    if (messageTextarea) {
        messageTextarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    }

    // Budget and timeline correlation
    if (budgetSelect) {
        budgetSelect.addEventListener('change', function() {
            const timelineSelect = document.getElementById('timeline');
            if (timelineSelect) {
                updateTimelineOptions(this.value, timelineSelect);
            }
        });
    }
}

function updateMessagePlaceholder(service, textarea) {
    const placeholders = {
        'web-development': 'I\'m interested in developing a new website. My project involves... (Please describe your requirements, target audience, and any specific features you need)',
        'mobile-apps': 'I need a mobile application for... (Please describe the app concept, target platforms, key features, and your target audience)',
        'seo': 'I want to improve my website\'s search engine rankings for... (Please describe your current website, target keywords, and SEO goals)',
        'ui-ux': 'I need UI/UX design services for... (Please describe your project, target users, and design preferences)',
        'consultation': 'I\'d like to schedule a consultation to discuss... (Please describe your business goals and how we can help)'
    };

    if (placeholders[service]) {
        textarea.placeholder = placeholders[service];
    }
}

function updateTimelineOptions(budget, timelineSelect) {
    // Suggest realistic timelines based on budget
    const timelineMap = {
        'under-5k': ['1-month', '1-3-months'],
        '5k-15k': ['1-3-months', '3-6-months'],
        '15k-50k': ['3-6-months', '6-months-plus'],
        '50k-plus': ['6-months-plus', 'flexible']
    };

    if (timelineMap[budget]) {
        const options = timelineSelect.querySelectorAll('option');
        options.forEach(option => {
            if (option.value && !timelineMap[budget].includes(option.value)) {
                option.style.opacity = '0.5';
            } else {
                option.style.opacity = '1';
            }
        });
    }
}

// Scroll effects
function initializeScrollEffects() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
                navbar.style.backgroundColor = 'rgba(33, 37, 41, 0.95)';
            } else {
                navbar.classList.remove('navbar-scrolled');
                navbar.style.backgroundColor = '';
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Lazy loading for images
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('loading');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Tooltip initialization
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Modal handlers
function initializeModalHandlers() {
    // Handle modal keyboard navigation
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('shown.bs.modal', function() {
            const firstInput = this.querySelector('input, textarea, select, button');
            if (firstInput) {
                firstInput.focus();
            }
        });
    });
}

// Utility functions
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
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Performance monitoring
function trackPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // In production, send error to logging service
});

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/service-worker.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Export functions for use in other scripts
window.WisdomWeb = {
    animateValue,
    debounce,
    throttle,
    trackPerformance
};

// Initialize performance tracking
trackPerformance();

// Cookie consent (basic implementation)
function initializeCookieConsent() {
    if (!localStorage.getItem('cookieConsent')) {
        const banner = document.createElement('div');
        banner.className = 'position-fixed bottom-0 start-0 end-0 bg-dark text-light p-3 border-top border-info';
        banner.style.zIndex = '9999';
        banner.innerHTML = `
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-md-8">
                        <small>We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.</small>
                    </div>
                    <div class="col-md-4 text-md-end">
                        <button class="btn btn-info btn-sm me-2" onclick="acceptCookies()">Accept</button>
                        <button class="btn btn-outline-light btn-sm" onclick="declineCookies()">Decline</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(banner);
        
        window.acceptCookies = function() {
            localStorage.setItem('cookieConsent', 'accepted');
            banner.remove();
        };
        
        window.declineCookies = function() {
            localStorage.setItem('cookieConsent', 'declined');
            banner.remove();
        };
    }
}

// Initialize cookie consent on page load
setTimeout(initializeCookieConsent, 2000);
