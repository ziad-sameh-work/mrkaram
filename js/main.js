/* ============================================
   كرم محمد أبو الحسن - Main JS
   Interactions, Animations & Effects
   ============================================ */

(function () {
    "use strict";

    /* =================== Preloader =================== */
    window.addEventListener("load", function () {
        const preloader = document.querySelector(".preloader");
        setTimeout(() => preloader.classList.add("hidden"), 600);
    });

    /* =================== AOS Init =================== */
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 900,
            easing: "ease-out-cubic",
            once: true,
            offset: 80,
            mirror: false,
        });
    }

    /* =================== Custom Cursor =================== */
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (cursorDot && window.matchMedia("(min-width: 1025px)").matches) {
        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        window.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + "px";
            cursorDot.style.top = mouseY + "px";
        });

        const animateOutline = () => {
            outlineX += (mouseX - outlineX) * 0.18;
            outlineY += (mouseY - outlineY) * 0.18;
            cursorOutline.style.left = outlineX + "px";
            cursorOutline.style.top = outlineY + "px";
            requestAnimationFrame(animateOutline);
        };
        animateOutline();

        // Cursor hover effect on interactive elements
        const hoverables = document.querySelectorAll("a, button, .btn, .service-card, .why-card, .faq-question, input, textarea, select");
        hoverables.forEach((el) => {
            el.addEventListener("mouseenter", () => cursorOutline.classList.add("hover"));
            el.addEventListener("mouseleave", () => cursorOutline.classList.remove("hover"));
        });
    }

    /* =================== Navbar Scroll =================== */
    const navbar = document.getElementById("navbar");
    const scrollProgress = document.querySelector(".scroll-progress");
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;

        if (scrollProgress) scrollProgress.style.width = progress + "%";

        if (scrollTop > 60) navbar.classList.add("scrolled");
        else navbar.classList.remove("scrolled");

        if (scrollTop > 400) backToTop.classList.add("show");
        else backToTop.classList.remove("show");

        updateActiveNav();
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* =================== Mobile Menu =================== */
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });

    /* =================== Active Nav on Scroll =================== */
    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-link");

    function updateActiveNav() {
        const scrollPos = window.scrollY + 120;
        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");
            if (scrollPos >= top && scrollPos < top + height) {
                navItems.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === "#" + id) link.classList.add("active");
                });
            }
        });
    }

    /* =================== Counter Animation =================== */
    const counters = document.querySelectorAll(".counter-number, .stat-number");
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute("data-target"));
                let current = 0;
                const duration = 2000;
                const steps = 60;
                const increment = target / steps;
                const interval = duration / steps;

                const counter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(counter);
                    } else {
                        el.textContent = Math.ceil(current);
                    }
                }, interval);

                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach((counter) => counterObserver.observe(counter));

    /* =================== FAQ Accordion =================== */
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
        const question = item.querySelector(".faq-question");
        question.addEventListener("click", () => {
            const isActive = item.classList.contains("active");
            faqItems.forEach((i) => i.classList.remove("active"));
            if (!isActive) item.classList.add("active");
        });
    });

    /* =================== Testimonials Swiper =================== */
    if (typeof Swiper !== "undefined") {
        new Swiper(".testimonialsSwiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            breakpoints: {
                768: { slidesPerView: 2, spaceBetween: 25 },
                1024: { slidesPerView: 3, spaceBetween: 30 },
            },
        });
    }

    /* =================== Magnetic Buttons =================== */
    const magneticButtons = document.querySelectorAll(".magnetic-btn");
    magneticButtons.forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
            if (!window.matchMedia("(min-width: 1025px)").matches) return;
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "";
        });
    });

    /* =================== Parallax Mouse Effect =================== */
    const heroSection = document.querySelector(".hero");
    const parallaxElements = document.querySelectorAll(".floating-shape, .parallax-image, .floating-card");

    if (heroSection) {
        heroSection.addEventListener("mousemove", (e) => {
            if (!window.matchMedia("(min-width: 992px)").matches) return;
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            parallaxElements.forEach((el, index) => {
                const speed = (index + 1) * 8;
                el.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });

        heroSection.addEventListener("mouseleave", () => {
            parallaxElements.forEach((el) => {
                el.style.transform = "";
            });
        });
    }

    /* =================== Scroll Parallax (Hero) =================== */
    const heroBg = document.querySelector(".hero-bg");
    if (heroBg) {
        window.addEventListener("scroll", () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
            }
        }, { passive: true });
    }

    /* =================== Contact Form =================== */
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        // Set placeholders for floating label trick
        contactForm.querySelectorAll("input, textarea").forEach((el) => {
            el.setAttribute("placeholder", " ");
        });

        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const submitBtn = contactForm.querySelector(".form-submit");
            const originalContent = submitBtn.innerHTML;

            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>جاري الإرسال...</span>';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> <span>تم الإرسال بنجاح</span>';
                submitBtn.style.background = "#25d366";
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.innerHTML = originalContent;
                    submitBtn.style.background = "";
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    /* =================== Footer Year =================== */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* =================== Smooth Scroll Enhancement =================== */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({ top: offsetTop, behavior: "smooth" });
            }
        });
    });

    /* =================== Service Card Tilt Effect =================== */
    const tiltCards = document.querySelectorAll(".service-card, .why-card");
    tiltCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            if (!window.matchMedia("(min-width: 1025px)").matches) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 25;
            const rotateY = (centerX - x) / 25;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });

    /* =================== Text Typing Effect (Hero subtitle) =================== */
    // Optional - currently the subtitle is static; reveal animation handled by CSS

    /* =================== Console Branding =================== */
    console.log(
        "%c كرم محمد أبو الحسن ⚖ ",
        "background: linear-gradient(135deg, #d4af37, #f4d36b); color: #0a0a0a; font-size: 18px; font-weight: 900; padding: 10px 20px; border-radius: 8px;"
    );
    console.log(
        "%c مكتب المحاماة والاستشارات القانونية ",
        "color: #d4af37; font-size: 14px; font-weight: 700;"
    );

})();
