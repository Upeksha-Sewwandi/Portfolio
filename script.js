// ============ MOBILE MENU TOGGLE ============
// RESPONSIVE FIX: Improved mobile menu toggle with smooth height transition
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
let menuOpen = false;

// Function to toggle mobile menu with smooth animation
function toggleMobileMenu() {
    const icon = mobileMenuBtn.querySelector('i');
    
    if (menuOpen) {
        // Close menu
        mobileMenu.classList.add('hidden');
        mobileMenu.style.maxHeight = '0';
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
        document.body.classList.remove('menu-open');
        menuOpen = false;
    } else {
        // Open menu
        mobileMenu.classList.remove('hidden');
        // Calculate dynamic height based on content
        const menuHeight = mobileMenu.scrollHeight;
        mobileMenu.style.maxHeight = menuHeight + 'px';
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        document.body.classList.add('menu-open');
        menuOpen = true;
    }
}

// Toggle menu on button click
// mobileMenuBtn.addEventListener('click', toggleMobileMenu);
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Close mobile menu when a link is clicked
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (menuOpen) {
            toggleMobileMenu();
        }
    });
});

// ============ SMOOTH SCROLLING & ACTIVE NAV HIGHLIGHTING ============
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

// Function to highlight active nav link based on scroll position
function highlightActiveNav() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-blue-400');
        link.classList.add('text-gray-100');
        
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.remove('text-gray-100');
            link.classList.add('text-blue-400');
            
            // Animate the indicator
            const indicator = link.querySelector('.nav-indicator');
            if (indicator) {
                indicator.style.width = '100%';
            }
        } else {
            const indicator = link.querySelector('.nav-indicator');
            if (indicator) {
                indicator.style.width = '0';
            }
        }
    });
}

// Smooth scroll event listener
document.addEventListener('scroll', () => {
    highlightActiveNav();
});

// Smooth scroll on nav link click
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============ SCROLL REVEAL ANIMATIONS ============
const revealObserverOptions = {
    threshold: 0.14,
    rootMargin: '0px 0px -8% 0px'
};

const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        }

        const delay = entry.target.dataset.revealDelay || '0s';
        entry.target.style.transitionDelay = delay;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
    });
}, revealObserverOptions);

function queueReveal(element, delaySeconds = 0) {
    if (!element) {
        return;
    }

    element.dataset.revealDelay = `${delaySeconds}s`;
    revealObserver.observe(element);
}

function queueStaggeredReveal(selector, step = 0.14, start = 0) {
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((node, index) => {
        queueReveal(node, start + (index * step));
    });
}

// ============ FORM VALIDATION & SUBMISSION ============
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

// Form validation function
function validateForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let isValid = true;

    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(el => {
        el.classList.add('hidden');
        el.textContent = '';
    });
    document.querySelectorAll('input, textarea').forEach(el => {
        el.classList.remove('form-error');
    });

    // Validate name
    if (name.value.trim() === '') {
        showError(name, 'Name is required');
        isValid = false;
    } else if (name.value.trim().length < 3) {
        showError(name, 'Name must be at least 3 characters');
        isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }

    // Validate message
    if (message.value.trim() === '') {
        showError(message, 'Message is required');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters');
        isValid = false;
    }

    return isValid;
}

// Function to display error message
function showError(field, message) {
    field.classList.add('form-error');
    const errorSpan = field.parentElement.querySelector('.error-message');
    if (errorSpan) {
        errorSpan.textContent = message;
        errorSpan.classList.remove('hidden');
    }
}

// Form submission handler
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateForm()) {
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate network request
        setTimeout(() => {
            // Reset form
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Show success message
            formSuccess.classList.remove('hidden');

            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.classList.add('hidden');
            }, 5000);
        }, 1500);
    }
});

// Clear error on input
document.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => {
        if (field.classList.contains('form-error')) {
            field.classList.remove('form-error');
            const errorSpan = field.parentElement.querySelector('.error-message');
            if (errorSpan) {
                errorSpan.classList.add('hidden');
            }
        }
    });
});

// ============ PAGE INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    // Trigger initial highlight
    highlightActiveNav();

    // Add animation delays for sections that aren't in viewport
    const allAnimatedElements = document.querySelectorAll('.fade-in-left, .fade-in-right, .fade-in-up');
    allAnimatedElements.forEach((el, index) => {
        if (el.style.animationDelay === '') {
            el.style.animationDelay = `${index * 0.1}s`;
        }
    });

    // Reveal entire content sections while scrolling down.
    document.querySelectorAll('.reveal-section').forEach((section, index) => {
        queueReveal(section, index * 0.05);
    });

    // Stagger cards so they appear one-by-one with a soft slide-up and fade.
    queueStaggeredReveal('.skill-card', 0.12, 0.05);
    queueStaggeredReveal('.project-card', 0.14, 0.08);
    queueStaggeredReveal('.service-card', 0.14, 0.08);

    // Stagger supporting content blocks for smoother section entrance.
    queueStaggeredReveal('#about .reveal-item', 0.16, 0.06);
    queueStaggeredReveal('#contact .reveal-item', 0.16, 0.06);

    // Keep hero content visible immediately since it's above the fold.
    document.querySelectorAll('#home .fade-in-up').forEach((el) => {
        el.style.opacity = '1';
    });
});

// ============ SCROLL TO TOP BUTTON ============
// Create scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.id = 'scroll-top-btn';
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'fixed bottom-8 right-8 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 hidden z-40';
document.body.appendChild(scrollTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.remove('hidden');
    } else {
        scrollTopBtn.classList.add('hidden');
    }
});

// Scroll to top on button click
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============ KEYBOARD NAVIGATION ============
// Allow arrow keys to navigate between nav links
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const activeLink = document.querySelector('.nav-link.text-blue-400');
        if (activeLink) {
            const allLinks = Array.from(navLinks);
            const currentIndex = allLinks.indexOf(activeLink);
            let nextIndex;

            if (e.key === 'ArrowLeft') {
                nextIndex = (currentIndex - 1 + allLinks.length) % allLinks.length;
            } else {
                nextIndex = (currentIndex + 1) % allLinks.length;
            }

            const nextLink = allLinks[nextIndex];
            const targetId = nextLink.getAttribute('href').slice(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }
});

// ============ RESPONSIVE NAVBAR VISIBILITY ============
let lastScrollTop = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Keep navbar visible
    navbar.style.top = '0';
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============ LOADING ANIMATION ============
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ============ LAZY LOADING FOR IMAGES ============
const images = document.querySelectorAll('img');
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src; // Trigger image load
                imageObserver.unobserve(img);
            }
        });
    }, {
        threshold: 0.1
    });

    images.forEach(img => imageObserver.observe(img));
}

console.log('Portfolio website loaded successfully! 🚀');
