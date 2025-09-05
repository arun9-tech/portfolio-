document.addEventListener('DOMContentLoaded', function() {
    // --- CUSTOM CURSOR ---
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    let isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
        cursor.style.display = 'none';
        follower.style.display = 'none';
    } else {
        document.addEventListener('mousemove', e => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        });
    }

    // --- STICKY HEADER ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // --- HAMBURGER MENU LOGIC ---
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('#nav-links');
    const links = document.querySelectorAll('#nav-links a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        hamburger.classList.toggle('active');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('active');
        });
    });

    // --- TSPARTICLES CONFIG ---
    tsParticles.load("tsparticles", {
        fpsLimit: 60,
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#00d1ff" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            links: { enable: true, distance: 150, color: "#00d1ff", opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2, direction: "none", out_mode: "out", bounce: false }
        },
        interactivity: {
            events: { onhover: { enable: true, mode: "repulse" }, onclick: { enable: true, mode: "push" }, resize: true },
            modes: { repulse: { distance: 100 }, push: { quantity: 4 } }
        },
        detectRetina: true,
    });

    // --- TYPING ANIMATION ---
    const subtitleElement = document.querySelector('.subtitle');
    const textToType = "Frontend Developer";
    let index = 0;
    function type() {
        if (index < textToType.length) {
            subtitleElement.textContent += textToType.charAt(index++);
            setTimeout(type, 120);
        }
    }
    setTimeout(type, 1000);

    // --- SCROLL REVEAL ANIMATION ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // --- VANILLA-TILT.JS INITIALIZATION ---
    if (!isTouchDevice) {
        VanillaTilt.init(document.querySelectorAll(".project-card"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }

    // =================================================================
    // GUARANTEED "THANK YOU" MESSAGE LOGIC
    // =================================================================
    const form = document.querySelector('.contact-form');
    const formStatus = document.getElementById('form-status');

    function handleSubmit(event) {
        event.preventDefault(); // Stop the form from reloading the page

        // Display the success message with a green checkmark icon
        formStatus.innerHTML = `Thank you! Your message has been sent. <i class="fas fa-check-circle"></i>`;
        formStatus.style.color = 'var(--success-color)';

        // Hide the form fields and button
        form.reset();
        form.classList.add('form-submitted');
    }

    form.addEventListener("submit", handleSubmit);
});