// ============================================
// CREATIVE DESIGNER PORTFOLIO - INTERACTIONS
// ============================================

// ============================================
// CUSTOM CURSOR SYSTEM
// ============================================
// Design Implementation:
// - Smooth cursor following with easing for natural movement
// - Physics-based trailing effect for visual interest
// - Context-aware transformations based on element data attributes
// - Magnetic attraction to interactive elements for enhanced UX
// - Performance optimized using requestAnimationFrame and transforms

(function initCustomCursor() {
    // Only initialize on devices with fine pointer (not touch)
    if (window.matchMedia('(pointer: coarse)').matches) {
        return;
    }

    const cursor = document.querySelector('.cursor');
    const cursorTrail = document.querySelector('.cursor-trail');

    if (!cursor || !cursorTrail) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let trailX = 0;
    let trailY = 0;

    // Smooth easing factor (lower = smoother but slower)
    const CURSOR_EASE = 0.15;
    const TRAIL_EASE = 0.08;

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate cursor with easing
    function animateCursor() {
        // Calculate distance for smooth following
        const distX = mouseX - cursorX;
        const distY = mouseY - cursorY;

        // Apply easing
        cursorX += distX * CURSOR_EASE;
        cursorY += distY * CURSOR_EASE;

        // Apply to cursor
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;

        // Trail follows with more delay
        const trailDistX = mouseX - trailX;
        const trailDistY = mouseY - trailY;

        trailX += trailDistX * TRAIL_EASE;
        trailY += trailDistY * TRAIL_EASE;

        cursorTrail.style.transform = `translate(${trailX}px, ${trailY}px)`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Cursor state management based on element interaction
    const cursorStates = {
        link: 'cursor-link',
        button: 'cursor-button',
        view: 'cursor-view',
        skill: 'cursor-skill',
        social: 'cursor-social'
    };

    // Add event listeners to all elements with cursor data attributes
    document.querySelectorAll('[data-cursor]').forEach(element => {
        element.addEventListener('mouseenter', function() {
            const cursorType = this.getAttribute('data-cursor');
            if (cursorStates[cursorType]) {
                document.body.classList.add(cursorStates[cursorType]);
            }
        });

        element.addEventListener('mouseleave', function() {
            // Remove all cursor state classes
            Object.values(cursorStates).forEach(state => {
                document.body.classList.remove(state);
            });
        });
    });

    // Hide cursor when leaving viewport
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorTrail.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorTrail.style.opacity = '1';
    });

})();

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ============================================
// SCROLL ANIMATIONS - INTERSECTION OBSERVER
// ============================================
// Animate elements when they enter viewport

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply to project cards
document.querySelectorAll('.project-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`;
    animateOnScroll.observe(card);
});

// Apply to skill bars
document.querySelectorAll('.skill-item').forEach((skill, index) => {
    skill.style.opacity = '0';
    skill.style.transform = 'translateX(-40px)';
    skill.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`;
    animateOnScroll.observe(skill);
});

// ============================================
// SKILL BAR ANIMATION
// ============================================
// Animate skill bars when they become visible

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillFill = entry.target.querySelector('.skill-fill');
            if (skillFill) {
                const targetWidth = skillFill.style.width;
                skillFill.style.width = '0%';

                // Trigger animation after a short delay
                setTimeout(() => {
                    skillFill.style.width = targetWidth;
                }, 200);
            }
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-item').forEach(skill => {
    skillObserver.observe(skill);
});

// ============================================
// PARALLAX EFFECT FOR HERO SHAPES
// ============================================
// Subtle parallax movement based on mouse position

const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        // Calculate movement (normalized to -1 to 1)
        const xMove = (clientX / innerWidth - 0.5) * 2;
        const yMove = (clientY / innerHeight - 0.5) * 2;

        // Apply subtle parallax to different shapes
        const shapes = heroVisual.querySelectorAll('.shape-circle-1, .shape-circle-2, .shape-path');
        shapes.forEach((shape, index) => {
            const depth = (index + 1) * 5; // Different depths for each shape
            shape.style.transform = `translate(${xMove * depth}px, ${yMove * depth}px)`;
        });
    });
}

// ============================================
// CTA BUTTON INTERACTION
// ============================================
// Scroll to projects section when CTA is clicked

const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const projectsSection = document.querySelector('#work');
        if (projectsSection) {
            projectsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// ============================================
// PROJECT CARD MAGNETIC EFFECT
// ============================================
// Cards slightly follow cursor when hovering

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        this.style.transform = `
            translateY(-12px)
            scale(1.02)
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// ============================================
// NAVIGATION SCROLL EFFECT
// ============================================
// Add background to nav on scroll

const nav = document.querySelector('.nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        nav.style.background = 'rgba(10, 14, 26, 0.95)';
        nav.style.backdropFilter = 'blur(10px)';
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        nav.style.background = 'transparent';
        nav.style.backdropFilter = 'none';
        nav.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Reduce animations on low-performance devices

(function optimizePerformance() {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        // Disable all animations
        document.querySelectorAll('*').forEach(element => {
            element.style.animation = 'none';
            element.style.transition = 'none';
        });
    }

    // Detect low-performance devices (basic heuristic)
    const isLowPerf = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;

    if (isLowPerf) {
        // Reduce animation complexity
        document.querySelectorAll('.shape-circle-1, .shape-circle-2, .shape-path').forEach(shape => {
            shape.style.animation = 'none';
        });
    }
})();

// ============================================
// LAZY LOADING FOR IMAGES
// ============================================
// Load images only when they're about to enter viewport

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        }
    });
}, {
    rootMargin: '50px'
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================
// Skip link for keyboard navigation

const skipLink = document.createElement('a');
skipLink.href = '#work';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--primary);
    color: white;
    padding: 8px 16px;
    text-decoration: none;
    z-index: 10000;
    border-radius: 0 0 4px 0;
    transition: top 0.3s;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// ============================================
// CONSOLE EASTER EGG
// ============================================
// Fun message for developers who inspect the code

console.log('%c👋 Hello, curious developer!', 'font-size: 20px; font-weight: bold; color: #6366F1;');
console.log('%cLike what you see? This portfolio was built with modern web technologies.', 'font-size: 14px; color: #CBD5E1;');
console.log('%cColor Palette:', 'font-size: 16px; font-weight: bold; color: #EC4899; margin-top: 10px;');
console.log('%c■ Primary: #6366F1 (Vibrant Indigo)', 'color: #6366F1; font-size: 12px;');
console.log('%c■ Accent: #EC4899 (Electric Pink)', 'color: #EC4899; font-size: 12px;');
console.log('%c■ Highlight: #14B8A6 (Teal)', 'color: #14B8A6; font-size: 12px;');
console.log('%c■ Background: #0A0E1A (Deep Night)', 'color: #0A0E1A; background: #F1F5F9; font-size: 12px;');

// ============================================
// INITIALIZATION COMPLETE
// ============================================

console.log('%c✅ Portfolio initialized successfully!', 'font-size: 14px; color: #14B8A6; font-weight: bold;');
