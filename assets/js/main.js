document.addEventListener('DOMContentLoaded', () => {
    let navPanelThreshold = window.innerWidth >= 992 ? 140 : 80;
    let navPanelTicking = false;

    const updateFixedNavPanel = () => {
        const shouldShowPanel = window.scrollY > navPanelThreshold;
        document.body.classList.toggle('nav-panel-visible', shouldShowPanel);
        navPanelTicking = false;
    };

    const requestNavPanelUpdate = () => {
        if (navPanelTicking) return;
        navPanelTicking = true;
        window.requestAnimationFrame(updateFixedNavPanel);
    };

    updateFixedNavPanel();
    window.addEventListener('scroll', requestNavPanelUpdate, { passive: true });
    window.addEventListener('resize', () => {
        navPanelThreshold = window.innerWidth >= 992 ? 140 : 80;
        requestNavPanelUpdate();
    }, { passive: true });

    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isOpen = document.body.classList.toggle('mobile-menu-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
        document.querySelectorAll('.main-nav a').forEach((link) => {
            link.addEventListener('click', () => {
                document.body.classList.remove('mobile-menu-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const animateButton = (button) => {
        if (!button || !button.animate) return;
        button.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(0.86)' },
            { transform: 'scale(1)' }
        ], { duration: 180 });
    };

    const heroImage = document.getElementById('heroCarouselImage');
    const heroDescription = document.querySelector('.hero-description p');
    const heroPrev = document.getElementById('heroPrev');
    const heroNext = document.getElementById('heroNext');
    const heroDots = Array.from(document.querySelectorAll('#heroDots button'));

    if (heroImage && heroDescription && heroPrev && heroNext && heroDots.length) {
        const heroSlides = [
            {
                src: 'assets/images/hero-dancers.webp',
                alt: 'Latin dance couple performing a dramatic pose',
                text: 'Learn the art of Latin dance in a vibrant and inspiring atmosphere. From your first step to advanced choreography, every class is full of rhythm, energy, and joy.'
            },
            {
                src: 'assets/images/hero-dancers-2.webp',
                alt: 'Elegant Latin dance couple in a classic pose',
                text: 'Discover salsa, bachata, tango and kizomba with teachers who help every dancer feel confident from the first class.'
            },
            {
                src: 'assets/images/hero-dancers-3.webp',
                alt: 'Dance partners moving in an expressive ballroom pose',
                text: 'Move with passion, improve your technique and enjoy the friendly atmosphere of Casa del Rytmo.'
            },
            {
                src: 'assets/images/hero-dancers-4.webp',
                alt: 'Solo Latin dancer in a performance costume',
                text: 'Every lesson combines music, movement and emotion so that dance becomes part of your lifestyle.'
            }
        ];

        let heroIndex = 0;

        const showHeroSlide = (index) => {
            heroIndex = (index + heroSlides.length) % heroSlides.length;
            const slide = heroSlides[heroIndex];
            heroImage.classList.add('is-changing');
            setTimeout(() => {
                heroImage.src = slide.src;
                heroImage.alt = slide.alt;
                heroDescription.textContent = slide.text;
                heroImage.classList.remove('is-changing');
            }, 120);
            heroDots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === heroIndex));
        };

        heroPrev.addEventListener('click', (event) => {
            animateButton(event.currentTarget);
            showHeroSlide(heroIndex - 1);
        });

        heroNext.addEventListener('click', (event) => {
            animateButton(event.currentTarget);
            showHeroSlide(heroIndex + 1);
        });

        heroDots.forEach((dot, index) => {
            dot.addEventListener('click', () => showHeroSlide(index));
        });
    }

    const gallery = document.getElementById('danceGallery');
    const galleryPrev = document.getElementById('galleryPrev');
    const galleryNext = document.getElementById('galleryNext');
    const galleryDots = Array.from(document.querySelectorAll('#galleryDots button'));

    if (gallery && galleryPrev && galleryNext && galleryDots.length) {
        const gallerySlides = [
            [
                { src: 'assets/images/pair-standing.webp', alt: 'Expressive Latin dancer portrait' },
                { src: 'assets/images/pair-tango.webp', alt: 'Tango dancers in close position' },
                { src: 'assets/images/embrace.webp', alt: 'Dance partners in a soft embrace' }
            ],
            [
                { src: 'assets/images/gallery-solo-1.webp', alt: 'Smiling dancer during a Latin performance' },
                { src: 'assets/images/gallery-solo-2.webp', alt: 'Latin dancer posing on the dance floor' },
                { src: 'assets/images/gallery-couple-1.webp', alt: 'Couple dancing in a studio pose' }
            ],
            [
                { src: 'assets/images/rhythm.webp', alt: 'Dancer enjoying Latin rhythm' },
                { src: 'assets/images/promo-dancers.webp', alt: 'Dance couple in a tango pose' },
                { src: 'assets/images/gallery-solo-3.webp', alt: 'Solo Latin dancer performing with elegance' }
            ],
            [
                { src: 'assets/images/embrace.webp', alt: 'Dance partners in a soft embrace' },
                { src: 'assets/images/pair-standing.webp', alt: 'Expressive Latin dancer portrait' },
                { src: 'assets/images/pair-tango.webp', alt: 'Tango dancers in close position' }
            ]
        ];

        const galleryImages = Array.from(gallery.querySelectorAll('img'));
        let galleryIndex = 0;

        const showGallerySlide = (index) => {
            galleryIndex = (index + gallerySlides.length) % gallerySlides.length;
            gallery.classList.add('is-changing');
            setTimeout(() => {
                gallerySlides[galleryIndex].forEach((item, itemIndex) => {
                    if (galleryImages[itemIndex]) {
                        galleryImages[itemIndex].src = item.src;
                        galleryImages[itemIndex].alt = item.alt;
                    }
                });
                gallery.classList.remove('is-changing');
            }, 120);
            galleryDots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === galleryIndex));
        };

        galleryPrev.addEventListener('click', (event) => {
            animateButton(event.currentTarget);
            showGallerySlide(galleryIndex - 1);
        });

        galleryNext.addEventListener('click', (event) => {
            animateButton(event.currentTarget);
            showGallerySlide(galleryIndex + 1);
        });

        galleryDots.forEach((dot, index) => {
            dot.addEventListener('click', () => showGallerySlide(index));
        });
    }
});
