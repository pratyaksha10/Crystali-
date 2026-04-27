document.addEventListener('DOMContentLoaded', () => {
    // Force scroll to top on reload
    if (history.scrollRestoration) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const header = document.getElementById('main-header');
    const scrollIndicator = document.querySelector('.scroll-indicator');

    // Scroll indicator click
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const collections = document.getElementById('collections');
            if (collections) {
                window.scrollTo({
                    top: collections.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Hide scroll indicator on scroll
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });

    // Intersection Observer for AOS (Animate on Scroll)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                // Once animated, no need to observe again
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Generic Modal Logic
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close-modal');

    // Open Customize Modal
    const customizeModal = document.getElementById('customize-modal');
    document.querySelectorAll('.btn-customize').forEach(btn => {
        btn.addEventListener('click', () => {
            customizeModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Open Join Modal
    const joinModal = document.getElementById('join-modal');
    const openJoinBtn = document.getElementById('open-join-modal');
    if (openJoinBtn) {
        openJoinBtn.addEventListener('click', () => {
            joinModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    }

    // Close Modals
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modals.forEach(m => m.style.display = 'none');
            document.body.style.overflow = 'auto';
        });
    });

    window.addEventListener('click', (e) => {
        modals.forEach(m => {
            if (e.target == m) {
                m.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });

    // Handle All Form Submissions with Fetch
    const handleFormSubmit = async (form) => {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'SENDING...';
        submitBtn.disabled = true;

        const formData = new FormData(form);
        
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                alert('Thank you! Your request has been sent successfully.');
                form.reset();
                modals.forEach(m => m.style.display = 'none');
                document.body.style.overflow = 'auto';
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            console.error('Submission Error:', error);
            alert('There was an error sending your request. Please try again.');
        } finally {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }
    };

    const forms = document.querySelectorAll('form[action^="https://formspree.io"]');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Email validation check (@ and .com)
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput) {
                const emailValue = emailInput.value.toLowerCase();
                if (!emailValue.includes('@') || !emailValue.endsWith('.com')) {
                    alert('Please enter a valid email address containing "@" and ending with ".com"');
                    emailInput.focus();
                    return;
                }
            }
            
            handleFormSubmit(form);
        });
    });


    // Subtle parallax for hero image (updated for 1.8 zoom)
    const heroImg = document.querySelector('.hero-bg img');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            heroImg.style.transform = `scale(1.8) translateY(${scrolled * 0.15}px)`;
        }
    });
});
