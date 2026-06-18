/**
 * Portfolio Application Scripts
 * Author: Meghashri C
 * Features: Interactive gradients, Responsive Mobile Navigation, Scrollspy, Dynamic Modals, Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. RANDOM PROFESSIONAL HERO GRADIENTS
    // ==========================================
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const gradients = [
            'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #111827 100%)',   // Deep Blue / Indigo
            'linear-gradient(135deg, #064e3b 0%, #022c22 50%, #0f172a 100%)',   // Emerald Shadow
            'linear-gradient(135deg, #3b0764 0%, #1e1b4b 50%, #09090b 100%)',   // Nebula Purple
            'linear-gradient(135deg, #450a0a 0%, #1a0505 50%, #0f172a 100%)',   // Midnight Crimson
            'linear-gradient(135deg, #3f2b96 0%, #a8c0ff 100%)'                 // Lavender Horizon
        ];
        
        const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
        heroSection.style.background = randomGradient;
    }

    // ==========================================
    // 2. MOBILE NAVIGATION HAMBURGER MENU
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });

        // Close mobile menu when clicking any nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });
    }

    // ==========================================
    // 3. NAVBAR SCROLL EFFECT & SCROLLSPY
    // ==========================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky/Shrink Navbar
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // ScrollSpy: Update active nav links
        let currentSectionId = '';
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial run to capture state on reload
    handleScroll();

    // ==========================================
    // 4. DYNAMIC MODAL INJECTION SYSTEM
    // ==========================================
    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalText = document.getElementById('modal-text');
    const modalTech = document.getElementById('modal-tech-stack');
    const modalRepo = document.getElementById('modal-repo-link');
    const modalClose = document.getElementById('modal-close');
    const openModalButtons = document.querySelectorAll('.open-project-modal');

    // Data-store containing project information
    const projectsData = {
        attendance: {
            title: "Face Recognition Attendance System",
            description: "This project presents an automated attendance management application developed utilizing Python and OpenCV. By employing Haar Cascade classifiers or Deep Learning-based face detection (SSD), the program registers human faces, generates unique feature embeddings, and matches them in real-time against a local database. Attendance logs are instantaneously synchronized into an SQLite database and can be exported as structured Excel report sheets. This system replaces outdated paper sign-in procedures, minimizes record tampering, and saves administrative overhead.",
            tech: "Python, OpenCV, SQLite, Tkinter GUI, NumPy, Pandas",
            repo: "https://github.com/meghashrichandrasekaren-svg"
        },
        women: {
            title: "Women's Safety Application",
            description: "A comprehensive personal security mobile application engineered natively for Android. The application works as an emergency SOS launcher. When triggered by the user via a quick double-tap, a physical shake sensor threshold, or a widget button, the app aggregates exact GPS coordinates using Google Location Services API. It immediately broadcasts text alerts containing maps links to pre-configured emergency contacts. Simultaneously, the application uploads location coordinates to a Firebase Realtime Database node, allowing authorized guardians to track the user's trajectory dynamically.",
            tech: "Android SDK, Java, Firebase Database, GPS API, SQLite",
            repo: "https://github.com/meghashrichandrasekaren-svg"
        }
    };

    const openModal = (projectId) => {
        const data = projectsData[projectId];
        if (!data) return;

        // Inject data into modal DOM
        modalTitle.textContent = data.title;
        modalText.textContent = data.description;
        modalTech.textContent = data.tech;
        modalRepo.setAttribute('href', data.repo);

        // Open modal with transitions
        modal.style.display = 'flex';
        // Minor timeout to allow transition to register
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
        
        // Prevent body scrolling while modal is open
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 400); // match transition speed of CSS
        
        // Re-enable body scroll
        document.body.style.overflow = 'auto';
    };

    // Attach listeners to trigger buttons
    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const projectKey = button.getAttribute('data-project');
            openModal(projectKey);
        });
    });

    // Close button click
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Clicking outside the modal container close
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Escape key press close
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ==========================================
    // 5. CONTACT FORM VALIDATION & INTERACTIVES
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            // Simple validation check
            const nameField = document.getElementById('form-name');
            const emailField = document.getElementById('form-email');
            const messageField = document.getElementById('form-message');
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            if (!nameField.value.trim() || !emailField.value.trim() || !messageField.value.trim()) {
                alert('Please fill out all fields before submitting.');
                return;
            }

            // Simulate message submission
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

            setTimeout(() => {
                // Success State animation
                submitBtn.innerHTML = 'Message Sent! <i class="fa-solid fa-circle-check"></i>';
                submitBtn.style.backgroundColor = '#10b981'; // emerald green
                
                // Clear Form Fields
                contactForm.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.style.backgroundColor = ''; // restore CSS custom property style
                }, 3000);

            }, 1500);
        });
    }
});
