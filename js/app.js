document.addEventListener('DOMContentLoaded', () => {

    // Custom Cursor
    const cursor = document.querySelector('.cursor');

    // Video Hover Effect
    const videoCards = document.querySelectorAll('.video-card-container');
    videoCards.forEach(card => {
        const video = card.querySelector('video');
        if (video) {
            card.addEventListener('mouseenter', () => {
                video.play();
                cursor.classList.add('active');
            });
            card.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
                cursor.classList.remove('active');
            });
        }
    });

    // 3D Tilt Effect
    // 3D Tilt Effect
    const tiltElements = document.querySelectorAll('.card:not(.no-tilt), .skill-category:not(.no-tilt), .about-img-wrapper:not(.no-tilt), .horizontal-card:not(.no-tilt)');

    tiltElements.forEach(el => {
        el.addEventListener('mousemove', handleTilt);
        el.addEventListener('mouseleave', resetTilt);
    });

    function handleTilt(e) {
        const el = this;
        const rect = el.getBoundingClientRect();

        // Calculate mouse position relative to element center
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calculate rotation (max 15 degrees)
        const rotateX = ((y - centerY) / centerY) * -10; // Invert Y for tilt
        const rotateY = ((x - centerX) / centerX) * 10;

        // Apply transform
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }

    function resetTilt(e) {
        const el = this;
        el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }


    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Cursor Hover Effect
    const links = document.querySelectorAll('a, button, .card');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
        });
        link.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
    });

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-section');
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.card, .section-header, .contact-content');
    hiddenElements.forEach((el) => {
        el.classList.add('hidden-section');
        observer.observe(el);
    });

    // Smooth Scroll for Nav Links (Optional fallback)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });



    // Contact Form Handling
    const contactForm = document.querySelector('.contact-form');
    const successMessage = document.querySelector('.success-message');
    const sendAnotherBtn = document.querySelector('.btn-send-another');

    if (contactForm && successMessage) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // IMPORTANT: Replace 'YOUR_FORMSPREE_ID' with your actual Formspree Form ID
            // Example: 'https://formspree.io/f/xyzaqwer'
            const formspreeEndpoint = 'https://formspree.io/f/YOUR_FORMSPREE_ID';

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(formspreeEndpoint, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    contactForm.classList.add('hidden');
                    successMessage.classList.remove('hidden');
                } else {
                    // Fallback for demonstration/if ID is invalid, or show error
                    // For now, we'll alert the user if they haven't set it up
                    if (formspreeEndpoint.includes('YOUR_FORMSPREE_ID')) {
                        // SImulate success for UI demo purposes even if not set up
                        contactForm.classList.add('hidden');
                        successMessage.classList.remove('hidden');
                    } else {
                        alert("Oops! There was a problem submitting your form.");
                    }
                }
            } catch (error) {
                // Network error or other issue
                if (formspreeEndpoint.includes('YOUR_FORMSPREE_ID')) {
                    // Simulate success for UI demo
                    contactForm.classList.add('hidden');
                    successMessage.classList.remove('hidden');
                } else {
                    alert("Oops! There was a problem submitting your form.");
                }
            }
        });

        if (sendAnotherBtn) {
            sendAnotherBtn.addEventListener('click', () => {
                successMessage.classList.add('hidden');
                contactForm.classList.remove('hidden');
                contactForm.reset();
            });
        }
    }

    // Typing Effect
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const textArray = ["Web Developer", "Full Stack Developer"];
        const typingDelay = 100;
        const erasingDelay = 50;
        const newTextDelay = 2000;
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typingText.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else {
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typingText.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } else {
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, typingDelay + 1100);
            }
        }

        setTimeout(type, newTextDelay + 250);
    }
});

