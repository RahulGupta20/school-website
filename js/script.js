// ===========================
// Date and Time Display
// ===========================
function updateDateTime() {
    const now = new Date();

    // Format date: "Friday, January 31, 2026"
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', dateOptions);

    // Format time: "10:30:45 AM"
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const timeString = now.toLocaleTimeString('en-US', timeOptions);

    const dateElement = document.getElementById('currentDate');
    const timeElement = document.getElementById('currentTime');

    if (dateElement) dateElement.textContent = dateString;
    if (timeElement) timeElement.textContent = timeString;
}

// Update time every second
function initDateTime() {
    updateDateTime();
    setInterval(updateDateTime, 1000);
}

// ===========================
// Counter Animation
// ===========================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.ceil(start);
        }
    }, 16);
}

// Initialize counters when they come into view
function initCounters() {
    const counters = document.querySelectorAll('.counter');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ===========================
// Smooth Scrolling
// ===========================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ===========================
// Navbar Scroll Effect
// ===========================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===========================
// Form Validation & Submission
// ===========================
function initFormValidation() {
    // Admission Form
    const admissionForm = document.getElementById('admissionForm');
    if (admissionForm) {
        admissionForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (this.checkValidity()) {
                // Collect form data
                const formData = {
                    student: {
                        firstName: document.getElementById('firstName').value,
                        lastName: document.getElementById('lastName').value,
                        dob: document.getElementById('dob').value,
                        grade: document.getElementById('grade').value,
                        currentSchool: document.getElementById('currentSchool').value
                    },
                    parent: {
                        firstName: document.getElementById('parentFirstName').value,
                        lastName: document.getElementById('parentLastName').value,
                        email: document.getElementById('email').value,
                        phone: document.getElementById('phone').value,
                        address: document.getElementById('address').value,
                        city: document.getElementById('city').value,
                        state: document.getElementById('state').value,
                        zip: document.getElementById('zip').value
                    },
                    additional: {
                        interests: document.getElementById('interests').value,
                        whyApply: document.getElementById('whyApply').value,
                        tourDate: document.getElementById('tourDate').value
                    }
                };

                // Simulate form submission
                showSuccessMessage('Application submitted successfully! We will contact you soon.');
                this.reset();
            } else {
                this.classList.add('was-validated');
            }
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (this.checkValidity()) {
                // Collect form data
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('contactEmail').value,
                    phone: document.getElementById('contactPhone').value,
                    subject: document.getElementById('subject').value,
                    message: document.getElementById('message').value
                };

                // Simulate form submission
                showSuccessMessage('Message sent successfully! We will get back to you soon.');
                this.reset();
            } else {
                this.classList.add('was-validated');
            }
        });
    }
}

// ===========================
// Success Message Display
// ===========================
function showSuccessMessage(message) {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-5';
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
        alertDiv.classList.remove('show');
        setTimeout(() => alertDiv.remove(), 150);
    }, 5000);
}

// ===========================
// Lazy Loading Images
// ===========================
function initLazyLoading() {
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

// ===========================
// Scroll to Top Button
// ===========================
function initScrollToTop() {
    // Create button
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'btn btn-primary position-fixed bottom-0 end-0 m-2 rounded-circle p-0';
    scrollBtn.style.cssText = 'width: 50px; height: 50px; z-index: 1000; display: none; box-shadow: 0 4px 12px rgba(0,0,0,0.3);';
    scrollBtn.id = 'scrollToTopBtn';
    document.body.appendChild(scrollBtn);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    // Scroll to top on click
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===========================
// Animate Elements on Scroll
// ===========================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.card, .feature-box, .step-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(element => observer.observe(element));
}

// ===========================
// Active Navigation Link
// ===========================
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===========================
// Mobile Menu Close on Click
// ===========================
function initMobileMenuClose() {
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                navbarToggler.click();
            }
        });
    });
}

// ===========================
// Accordion State Persistence
// ===========================
function initAccordionPersistence() {
    const accordionButtons = document.querySelectorAll('.accordion-button');

    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-bs-target');
            if (target) {
                localStorage.setItem('lastAccordion', target);
            }
        });
    });

    // Restore last opened accordion
    const lastAccordion = localStorage.getItem('lastAccordion');
    if (lastAccordion) {
        const accordion = document.querySelector(lastAccordion);
        if (accordion && accordion.classList.contains('collapse')) {
            const button = document.querySelector(`[data-bs-target="${lastAccordion}"]`);
            if (button && button.classList.contains('collapsed')) {
                // Don't auto-open, just store the preference
            }
        }
    }
}

// ===========================
// Current Year in Footer
// ===========================
function updateFooterYear() {
    const yearElements = document.querySelectorAll('.footer [class*="copy"]');
    const currentYear = new Date().getFullYear();

    yearElements.forEach(element => {
        element.textContent = element.textContent.replace(/\d{4}/, currentYear);
    });
}

// ===========================
// Toast Notifications
// ===========================
function showToast(message, type = 'info') {
    const toastContainer = document.createElement('div');
    toastContainer.className = 'position-fixed bottom-0 end-0 p-3';
    toastContainer.style.zIndex = '9999';

    const toastId = 'toast-' + Date.now();
    toastContainer.innerHTML = `
        <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="toast-header bg-${type} text-white">
                <i class="fas fa-info-circle me-2"></i>
                <strong class="me-auto">Notification</strong>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `;

    document.body.appendChild(toastContainer);

    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();

    toastElement.addEventListener('hidden.bs.toast', () => {
        toastContainer.remove();
    });
}

// ===========================
// Hero Carousel Enhancement
// ===========================
function initHeroCarousel() {
    const heroCarousel = document.getElementById('heroCarousel');
    if (heroCarousel) {
        // Auto-play with smooth transitions
        const carousel = new bootstrap.Carousel(heroCarousel, {
            interval: 5000,
            ride: 'carousel',
            pause: 'hover',
            wrap: true,
            keyboard: true,
            touch: true
        });
    }
}

// ===========================
// Card Entrance Animations
// ===========================
function initCardAnimations() {
    const cards = document.querySelectorAll('.program-card, .news-card, .feature-box, .step-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(card);
    });
}

// ===========================
// Gallery Filter
// ===========================
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter gallery items
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    item.classList.remove('hide');
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                    item.classList.add('hide');
                }
            });
        });
    });
}

// ===========================
// Initialize All Functions
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initDateTime();
    initCounters();
    initSmoothScroll();
    initNavbarScroll();
    initFormValidation();
    initLazyLoading();
    initScrollToTop();
    initScrollAnimations();
    setActiveNavLink();
    initMobileMenuClose();
    initAccordionPersistence();
    updateFooterYear();
    initHeroCarousel();
    initCardAnimations();
    initGalleryFilter();

    // Log initialization
    console.log('Excellence Academy website initialized successfully!');
});

// ===========================
// Window Load Event
// ===========================
window.addEventListener('load', function() {
    // Hide any loading spinners if present
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.display = 'none';
    }
});

// ===========================
// Handle Online/Offline Status
// ===========================
window.addEventListener('online', () => {
    showToast('You are back online!', 'success');
});

window.addEventListener('offline', () => {
    showToast('You are currently offline', 'warning');
});

// ===========================
// Print Page Functionality
// ===========================
function printPage() {
    window.print();
}

// ===========================
// Export Functions for Global Use
// ===========================
window.schoolWebsite = {
    showToast,
    printPage,
    animateCounter,
    showSuccessMessage
};
