document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       Header Styling on Scroll
       ========================================================================== */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       Mobile Menu Toggle
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('active');
        mobileNav.classList.toggle('open');
        document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    };

    mobileToggle.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    /* ==========================================================================
       Smooth Scrolling
       ========================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 90; // Adjust based on header height
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================================================
       Vanilla Intersection Observer (for simple reveals & counters)
       Fallback or primary if GSAP isn't needed for everything
       ========================================================================== */
    // Counter Animation
    const counters = document.querySelectorAll('.counter');
    const animateCounter = (el) => {
        const target = parseFloat(el.getAttribute('data-target'));
        const duration = 2000; // ms
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;
        
        const isDecimal = target % 1 !== 0;

        const counterInterval = setInterval(() => {
            frame++;
            const progress = (frame / totalFrames);
            // Ease out quad
            const currentCount = target * progress * (2 - progress);

            if (frame === totalFrames) {
                clearInterval(counterInterval);
                el.innerText = isDecimal ? target.toFixed(1) : target;
            } else {
                el.innerText = isDecimal ? currentCount.toFixed(1) : Math.round(currentCount);
            }
        }, frameRate);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    /* ==========================================================================
       GSAP & ScrollTrigger Animations
       ========================================================================== */
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Advanced Reveal Up
        gsap.utils.toArray('.reveal-up').forEach(element => {
            gsap.to(element, {
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out"
            });
        });

        // Reveal Zoom
        gsap.utils.toArray('.reveal-zoom').forEach(element => {
            gsap.to(element, {
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                scale: 1,
                opacity: 1,
                duration: 0.8,
                ease: "back.out(1.7)"
            });
        });

        // Reveal Left
        gsap.utils.toArray('.reveal-left').forEach(element => {
            gsap.to(element, {
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out"
            });
        });

        // Reveal Right
        gsap.utils.toArray('.reveal-right').forEach(element => {
            gsap.to(element, {
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out"
            });
        });

        // Hero Dashboard Initial Animation (Triggered immediately)
        gsap.to('.hero-visual.reveal-zoom', {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            delay: 0.2
        });
        
        gsap.to('.hero-content.reveal-up', {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        });

        // Parallax for Background Orbs
        gsap.to('.orb-1', {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
        
        gsap.to('.orb-2', {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    } else {
        // Fallback for simple CSS transitions if GSAP fails to load
        const fallbackReveal = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translate(0, 0) scale(1)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        const elements = document.querySelectorAll('.reveal-up, .reveal-down, .reveal-left, .reveal-right, .reveal-scale, .reveal-zoom');
        elements.forEach(el => {
            // Set basic CSS transitions just in case
            el.style.transition = 'all 0.8s ease-out';
            fallbackReveal.observe(el);
        });
    }
});
