document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Reveal on Scroll Logic (Hardened)
    const revealElements = document.querySelectorAll('.reveal');
    try {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const revealElement = entry.target;
                    
                    // Find index of this element within its parent to stagger
                    const container = revealElement.parentElement;
                    const siblings = Array.from(container.querySelectorAll('.reveal'));
                    const index = siblings.indexOf(revealElement);
                    
                    // Apply staggered delay (150ms per element)
                    revealElement.style.transitionDelay = `${index * 150}ms`;
                    revealElement.classList.add('active');
                    
                    // stop observing once revealed for performance
                    revealObserver.unobserve(revealElement);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => revealObserver.observe(el));
    } catch (error) {
        console.error("RevealObserver failed, falling back to manual activation:", error);
        revealElements.forEach(el => el.classList.add('active'));
    }

    // Navbar Scroll Effect (Hardened & Optimized)
    const navbar = document.querySelector('.navbar');
    const sentinel = document.querySelector('#top-sentinel');

    if (navbar && sentinel) {
        try {
            const navObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) {
                        // Scrolled down past 50px
                        navbar.style.padding = '12px 0';
                        navbar.style.background = 'rgba(10, 11, 16, 0.95)';
                    } else {
                        // At the top (0-50px)
                        navbar.style.padding = '20px 0';
                        navbar.style.background = 'rgba(18, 20, 28, 0.8)';
                    }
                });
            }, { threshold: 1.0 });

            navObserver.observe(sentinel);
        } catch (error) {
            console.error("NavObserver failed:", error);
        }
    }

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Portfolio Filtering (Event Delegation)
    const filterNav = document.querySelector('.filter-nav');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterNav && projectCards.length > 0) {
        filterNav.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;

            // Remove active class from all buttons and add to the clicked one
            const filterButtons = filterNav.querySelectorAll('.filter-btn');
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hidden');
                    // Add a tiny delay to reset the reveal state if it was hidden
                    setTimeout(() => {
                        card.classList.add('active');
                    }, 50);
                } else {
                    card.classList.add('hidden');
                    card.classList.remove('active');
                }
            });
        });
    }

    // Magnetic Custom Cursor Logic (Performance Optimized)
    const pointerFine = window.matchMedia('(pointer: fine)');
    let cursorAnimationFrame;

    const initCursor = () => {
        const cursor = document.querySelector('#cursor');
        if (!cursor || !pointerFine.matches) return;

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let isCursorActive = false;

        const onMouseMove = (e) => {
            if (!isCursorActive) {
                cursor.classList.add('active');
                isCursorActive = true;
            }
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        const animateCursor = () => {
            const speed = 0.15;
            cursorX += (mouseX - cursorX) * speed;
            cursorY += (mouseY - cursorY) * speed;
            cursor.style.transform = `translate3d(${cursorX - 6}px, ${cursorY - 6}px, 0)`;
            cursorAnimationFrame = requestAnimationFrame(animateCursor);
        };

        window.addEventListener('mousemove', onMouseMove);
        animateCursor();

        // Magnetic Interactions
        const magneticTargets = document.querySelectorAll('a, button, .project-card');
        const onMouseEnter = () => cursor.classList.add('cursor-hover');
        const onMouseLeave = () => cursor.classList.remove('cursor-hover');

        magneticTargets.forEach(target => {
            target.addEventListener('mouseenter', onMouseEnter);
            target.addEventListener('mouseleave', onMouseLeave);
        });

        // Cleanup function for dynamic switching
        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(cursorAnimationFrame);
            cursor.classList.remove('active', 'cursor-hover');
            magneticTargets.forEach(target => {
                target.removeEventListener('mouseenter', onMouseEnter);
                target.removeEventListener('mouseleave', onMouseLeave);
            });
        };
    };

    let cleanupCursor = initCursor();

    // Handle dynamic switching (DevTools / Resize)
    pointerFine.addEventListener('change', (e) => {
        if (cleanupCursor) cleanupCursor();
        if (e.matches) {
            cleanupCursor = initCursor();
        }
    });

    // Cart Logic
    window.toggleCart = () => {
        document.body.classList.toggle('cart-active');
    };

    window.addToCart = (productName) => {
        const cartBtn = document.querySelector('.cart-btn');
        const cartCount = document.querySelector('.cart-count');
        
        // Micro-interaction: Cart Bounce
        if (cartBtn) {
            cartBtn.classList.remove('cart-bounce');
            void cartBtn.offsetWidth; // Trigger reflow
            cartBtn.classList.add('cart-bounce');
        }

        // Update count for demo
        if (cartCount) {
            let count = parseInt(cartCount.textContent) || 0;
            cartCount.textContent = count + 1;
        }

        // Optionally open cart or show toast
        console.log(`Added ${productName} to cart`);
    };
});
