document.addEventListener('DOMContentLoaded', () => {
    console.log("Warung Pak Tani is open for business!");

    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // ==========================================
    // LOADING SCREEN
    // ==========================================
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('exit');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800);
        }, 2500);
    }

    // Initial Animation: Hero Section
    const heroTl = gsap.timeline();

    heroTl.from('.since-badge', {
        y: -50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    })
        .from('.hero-logo', {
            scale: 0.5,
            opacity: 0,
            duration: 1.2,
            ease: "back.out(1.7)"
        }, "-=0.5")
        .from('.hero p', {
            opacity: 0,
            y: 20,
            duration: 0.8
        }, "-=0.5")
        .from('.hero .cta-button', {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.7)"
        }, "-=0.3");

    // Navbar Entry
    gsap.from('.navbar', {
        y: -100,
        duration: 1,
        ease: "power3.out",
        delay: 0.5
    });

    // Mobile Menu Toggle (Basic)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger icon
            if (navLinks.classList.contains('active')) {
                menuToggle.innerHTML = "&times;"; // Change to X
            } else {
                menuToggle.innerHTML = "&#9776;"; // Back to Hamburger
            }
        });

        // Close mobile menu when clicking a nav link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.innerHTML = "&#9776;";
            });
        });
    }

    // Menu Scroll Animation
    gsap.from(".menu-category", {
        scrollTrigger: {
            trigger: "#menu",
            start: "top 80%", /* Starts when top of #menu hits 80% viewport height */
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: "power2.out"
    });

    // Story Section Animation
    gsap.from(".story-image-wrapper", {
        scrollTrigger: {
            trigger: ".story-section",
            start: "top 70%",
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from(".story-content", {
        scrollTrigger: {
            trigger: ".story-section",
            start: "top 70%",
        },
        x: 100,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out"
    });

    // Timeline Items Animation
    gsap.utils.toArray(".timeline-item").forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });

    // Location Animation
    gsap.from(".location-content", {
        scrollTrigger: {
            trigger: ".location-section",
            start: "top 75%",
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
    });

    // Lightbox Functionality
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("lightboxImg");
    const captionText = document.getElementById("caption");
    const closeBtn = document.querySelector(".close-lightbox");
    const prevBtn = document.querySelector(".lightbox-prev");
    const nextBtn = document.querySelector(".lightbox-next");

    let currentImageIndex = 0;
    let currentGalleryImages = [];

    // Get all gallery images
    const allGalleryImages = document.querySelectorAll(".timeline-gallery img");

    allGalleryImages.forEach(img => {
        img.onclick = function () {
            modal.style.display = "block";
            modalImg.src = this.src;
            captionText.innerHTML = this.alt;

            // Identify which gallery this image belongs to
            const parentGallery = this.closest('.timeline-gallery');
            // update current gallery images list based on the parent
            currentGalleryImages = Array.from(parentGallery.querySelectorAll('img'));
            // Find index of clicked image
            currentImageIndex = currentGalleryImages.indexOf(this);
        }
    });

    // Navigation Functions
    function showImage(index) {
        if (index >= currentGalleryImages.length) {
            currentImageIndex = 0; // Loop to start
        } else if (index < 0) {
            currentImageIndex = currentGalleryImages.length - 1; // Loop to end
        } else {
            currentImageIndex = index;
        }

        const img = currentGalleryImages[currentImageIndex];
        modalImg.src = img.src;
        captionText.innerHTML = img.alt;

        // Slightly animate transition
        gsap.from(modalImg, { opacity: 0.5, duration: 0.2 });
    }

    if (prevBtn) {
        prevBtn.onclick = function (e) {
            e.stopPropagation(); // Prevent closing modal
            showImage(currentImageIndex - 1);
        };
    }

    if (nextBtn) {
        nextBtn.onclick = function (e) {
            e.stopPropagation(); // Prevent closing modal
            showImage(currentImageIndex + 1);
        };
    }

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
        if (modal.style.display === "block") {
            if (e.key === "ArrowLeft") showImage(currentImageIndex - 1);
            if (e.key === "ArrowRight") showImage(currentImageIndex + 1);
            if (e.key === "Escape") modal.style.display = "none";
        }
    });

    // Close functionality
    if (closeBtn) {
        closeBtn.onclick = function () {
            modal.style.display = "none";
        }
    }

    // Close when clicking outside the image
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    // Carousel Navigation Bubbles (Prev/Next for Gallery Strip)
    document.querySelectorAll('.gallery-wrapper').forEach(wrapper => {
        const stripPrev = wrapper.querySelector('.prev');
        const stripNext = wrapper.querySelector('.next');
        const gallery = wrapper.querySelector('.timeline-gallery');

        if (stripPrev && stripNext && gallery) {
            stripPrev.addEventListener('click', () => {
                gallery.scrollBy({ left: -150, behavior: 'smooth' });
            });

            stripNext.addEventListener('click', () => {
                gallery.scrollBy({ left: 150, behavior: 'smooth' });
            });
        }
    });

    // Navbar Scroll Effect & Hero Parallax
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');

        // Navbar shrink on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // ADAPTIVE NAVBAR (Dark Mode on Dark Sections)
    // ==========================================
    const navbar = document.querySelector('.navbar');

    // Dark mode for Menu section
    ScrollTrigger.create({
        trigger: '#menu',
        start: 'top 80px',
        end: 'bottom 80px',
        onEnter: () => navbar.classList.add('dark-mode'),
        onLeave: () => navbar.classList.remove('dark-mode'),
        onEnterBack: () => navbar.classList.add('dark-mode'),
        onLeaveBack: () => navbar.classList.remove('dark-mode'),
    });

    // Dark mode for Timeline section
    ScrollTrigger.create({
        trigger: '#timeline',
        start: 'top 80px',
        end: 'bottom 80px',
        onEnter: () => navbar.classList.add('dark-mode'),
        onLeave: () => navbar.classList.remove('dark-mode'),
        onEnterBack: () => navbar.classList.add('dark-mode'),
        onLeaveBack: () => navbar.classList.remove('dark-mode'),
    });

    // ==========================================
    // COUNTER STATS ANIMATION
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = target > 100 ? 2000 : 1500;
        const start = 0;
        const startTime = Date.now();

        function update() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(start + (target - start) * eased);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
                el.classList.add('animated');
            }
        }
        requestAnimationFrame(update);
    }

    statNumbers.forEach(num => {
        ScrollTrigger.create({
            trigger: num,
            start: 'top 85%',
            once: true,
            onEnter: () => animateCounter(num),
        });
    });

    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Custom Cursor Logic
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    // Check if device has fine pointer (mouse)
    if (window.matchMedia("(pointer: fine)").matches) {
        document.body.style.cursor = 'none'; // Hide default cursor
        document.querySelectorAll('a, button, .timeline-gallery img').forEach(el => {
            el.style.cursor = 'none';
        });

        window.addEventListener("mousemove", function (e) {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot follows instantly
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Outline follows with delay (GSAP)
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Add hover effect
        const interactiveElements = document.querySelectorAll("a, button, .menu-item, .timeline-gallery img, .story-img");
        interactiveElements.forEach(el => {
            el.addEventListener("mouseenter", () => {
                document.body.classList.add("hovering");
                gsap.to(cursorOutline, { scale: 1.5, duration: 0.3 });
            });
            el.addEventListener("mouseleave", () => {
                document.body.classList.remove("hovering");
                gsap.to(cursorOutline, { scale: 1, duration: 0.3 });
            });
        });
    } else {
        // Hide custom cursor on touch devices
        cursorDot.style.display = 'none';
        cursorOutline.style.display = 'none';
    }

    // Section Titles Reveal
    gsap.utils.toArray("h2").forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: "top 85%",
            },
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Menu Hover Image Reveal
    const revealImg = document.querySelector(".menu-reveal-img");
    const menuItems = document.querySelectorAll(".menu-list li");

    menuItems.forEach(item => {
        item.addEventListener("mouseenter", function () {
            const imageUrl = this.getAttribute("data-image");
            if (imageUrl) {
                revealImg.style.backgroundImage = `url('${imageUrl}')`;
                revealImg.classList.add("active");
            }
        });

        item.addEventListener("mouseleave", function () {
            revealImg.classList.remove("active");
        });

        item.addEventListener("mousemove", function (e) {
            // Position the image near cursor but slightly offset
            const x = e.clientX;
            const y = e.clientY;

            // Animate using GSAP for smooth following
            gsap.to(revealImg, {
                x: x + 20, // Offset 20px right
                y: y - 100, // Offset 100px up to visually float
                duration: 0.2,
                ease: "power2.out"
            });
        });
    });
});
