// ============================================
// DOM ELEMENTS
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// ============================================
// HAMBURGER MENU FUNCTIONALITY
// ============================================

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ============================================
// SMOOTH SCROLLING
// ============================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for navbar height
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards, project cards, demo cards, and skills
document.querySelectorAll('.service-card, .project-card, .demo-card, .skill').forEach(el => {
    observer.observe(el);
});

// ============================================
// SCROLL EFFECT FOR NAVBAR
// ============================================

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    
    // Add shadow effect when scrolled
    if (scrollTop > 10) {
        navbar.classList.add('scrolled');
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ============================================
// BUTTON SCROLL TO ACTION
// ============================================

const seeWorkBtn = document.querySelector('.hero-buttons .btn-primary');
const buildWithMeBtn = document.querySelector('.hero-buttons .btn-secondary');

if (seeWorkBtn) {
    seeWorkBtn.addEventListener('click', (e) => {
        const href = seeWorkBtn.getAttribute('href');
        if (href === '#projects') {
            e.preventDefault();
            const projectsSection = document.querySelector('#projects');
            const offsetTop = projectsSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

if (buildWithMeBtn) {
    buildWithMeBtn.setAttribute('aria-label', 'View resume');
}

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ============================================
// ACTIVE NAV LINK HIGHLIGHTING
// ============================================

window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--accent-color)';
        } else {
            link.style.color = 'var(--text-dark)';
        }
    });
});

// ============================================
// PROJECT CARD CLICK HANDLER
// ============================================

const projectCards = document.querySelectorAll('.project-card .btn, .demo-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        if (card.classList.contains('btn')) {
            card.style.transform = 'scale(1.05)';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        if (card.classList.contains('btn')) {
            card.style.transform = 'scale(1)';
        }
    });
});

// ============================================
// PARALLAX EFFECT FOR HERO IMAGE (OPTIONAL)
// ============================================

const heroImage = document.querySelector('.hero-image');

if (heroImage) {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroSection = document.querySelector('.hero');
        
        if (scrolled < heroSection.offsetHeight) {
            heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// ============================================
// FORM INTERACTIONS (IF NEEDED IN FUTURE)
// ============================================

// Update contact links with actual information
function initializeContactLinks() {
    const emailLink = document.querySelector('a[href^="mailto:"]');
    const linkedinLink = document.querySelector('a[href*="linkedin"]');
    const githubLink = document.querySelector('a[href*="github"]');
    
    // You can update these with actual information
    // emailLink.setAttribute('href', 'mailto:your-actual-email@example.com');
    // linkedinLink.setAttribute('href', 'https://linkedin.com/in/your-profile');
    // githubLink.setAttribute('href', 'https://github.com/your-username');
}

initializeContactLinks();

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    // Close menu on Escape
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ============================================
// PERFORMANCE: LAZY LOAD IMAGES (IF ADDED)
// ============================================

// If you add actual images, add loading="lazy" attribute
// This will automatically handle lazy loading

// ============================================
// ACCESSIBILITY IMPROVEMENTS
// ============================================

// Skip to main content
const skipLink = document.createElement('a');
skipLink.href = '#home';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: #FF6B6B;
    color: white;
    padding: 8px;
    text-decoration: none;
    z-index: 100;
    border-radius: 0 0 4px 0;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// ============================================
// PAGE LOAD ANIMATION
// ============================================

window.addEventListener('load', () => {
    // Trigger fade-in animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const elements = heroContent.querySelectorAll('.fade-in');
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.style.animation = 'fadeIn 0.8s ease-out forwards';
            }, index * 100);
        });
    }
});

// ============================================
// CONSOLE MESSAGE (FUN!)
// ============================================

console.log('%cHey there! 👋', 'font-size: 24px; color: #FF6B6B; font-weight: bold;');
console.log(
    '%cThanks for checking out my portfolio. If you have any amazing project ideas, feel free to reach out!',
    'font-size: 14px; color: #2D3436;'
);
console.log(
    '%cBuilt with ❤️ using vanilla HTML, CSS & JavaScript',
    'font-size: 12px; color: #4ECDC4; font-style: italic;'
);
