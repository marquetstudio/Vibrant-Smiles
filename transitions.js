// Smooth Transitions and Component Loader for Vibrant Smiles

document.addEventListener('DOMContentLoaded', () => {
    // Reveal page smoothly
    requestAnimationFrame(() => {
        document.body.classList.add('page-loaded');
    });

    // Image smooth load handler
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => img.classList.add('loaded'));
        }
    });

    // Mobile Menu Toggle logic
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const closeIcon = document.getElementById('close-icon');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                if (hamburgerIcon) hamburgerIcon.classList.add('hidden');
                if (closeIcon) closeIcon.classList.remove('hidden');
            } else {
                mobileMenu.classList.add('hidden');
                if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
                if (closeIcon) closeIcon.classList.add('hidden');
            }
        });

        // Close on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
                if (closeIcon) closeIcon.classList.add('hidden');
            });
        });
    }

    // IntersectionObserver for smooth scroll-triggered component reveals
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Once revealed, unobserve to free resources
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    }

    // Testimonials manual carousel controls
    const testimonialsTrack = document.getElementById('testimonials-track');
    const prevBtn = document.getElementById('testimonials-prev');
    const nextBtn = document.getElementById('testimonials-next');

    if (testimonialsTrack && prevBtn && nextBtn) {
        const getScrollStep = () => {
            const firstCard = testimonialsTrack.firstElementChild;
            if (!firstCard) return 360;
            const style = window.getComputedStyle(firstCard);
            const marginLeft = parseFloat(style.marginLeft) || 0;
            const marginRight = parseFloat(style.marginRight) || 0;
            return firstCard.offsetWidth + marginLeft + marginRight;
        };

        const updateButtons = () => {
            const maxScrollLeft = testimonialsTrack.scrollWidth - testimonialsTrack.clientWidth;
            prevBtn.disabled = testimonialsTrack.scrollLeft <= 2;
            nextBtn.disabled = testimonialsTrack.scrollLeft >= maxScrollLeft - 2;
        };

        prevBtn.addEventListener('click', () => {
            testimonialsTrack.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            testimonialsTrack.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
        });

        testimonialsTrack.addEventListener('scroll', updateButtons, { passive: true });
        window.addEventListener('resize', updateButtons);
        updateButtons();
    }
});
