// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// Navbar transparency and scroll effects
const navbar = document.getElementById('navbar');
const homeSection = document.getElementById('home');

// Set initial navbar state
navbar.classList.add('transparent');

// Handle navbar transparency based on scroll position
function handleNavbarScroll() {
    const homeHeight = homeSection.offsetHeight;
    const scrollPosition = window.scrollY;
    
    if (scrollPosition < homeHeight - 100) {
        navbar.classList.remove('solid');
        navbar.classList.add('transparent');
    } else {
        navbar.classList.remove('transparent');
        navbar.classList.add('solid');
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Hamburger menu functionality
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Contact form handling
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            // Simulate form submission
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for your message! We will get back to you soon.');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// Parallax effect for gallery images - REMOVED
function initParallaxEffect() {
    // Parallax effect removed per user request
}

// Add hover effects to service cards
function initServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Add floating animation to testimonial cards
function initTestimonialAnimations() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    testimonialCards.forEach((card, index) => {
        // Add a subtle floating animation with different delays
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('floating');
    });
}

// Add CSS for floating animation
function addFloatingAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floating {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        .floating {
            animation: floating 6s ease-in-out infinite;
        }
        
        .floating:hover {
            animation-play-state: paused;
        }
    `;
    document.head.appendChild(style);
}

// Gallery Carousel Functionality
function initGalleryCarousel() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach(gallery => {
        const images = gallery.querySelectorAll('img');
        let currentIndex = 0;
        let carouselInterval;
        let isTransitioning = false;
        
        // Set up initial styles for smooth transitions
        images.forEach((img, index) => {
            img.style.position = 'absolute';
            img.style.top = '0';
            img.style.left = '0';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            img.style.transition = 'opacity 0.8s ease-in-out';
            
            if (index === 0) {
                img.style.opacity = '1';
                img.style.zIndex = '2';
            } else {
                img.style.opacity = '0';
                img.style.zIndex = '1';
            }
        });
        
        // Ensure gallery container has relative positioning
        gallery.style.position = 'relative';
        gallery.style.overflow = 'hidden';
        
        // Create smooth transition function
        function showImage(index) {
            if (isTransitioning) return;
            isTransitioning = true;
            
            // Fade out current image
            images.forEach((img, i) => {
                if (i === currentIndex) {
                    img.style.opacity = '0';
                    img.style.zIndex = '1';
                }
            });
            
            // Fade in new image
            if (images[index]) {
                images[index].style.opacity = '1';
                images[index].style.zIndex = '2';
            }
            
            // Reset transition lock after animation completes
            setTimeout(() => {
                isTransitioning = false;
            }, 800);
        }
        
        // Next image function
        function nextImage() {
            if (isTransitioning) return;
            const nextIndex = (currentIndex + 1) % images.length;
            showImage(nextIndex);
            currentIndex = nextIndex;
        }
        
        // Previous image function
        function prevImage() {
            if (isTransitioning) return;
            const prevIndex = (currentIndex - 1 + images.length) % images.length;
            showImage(prevIndex);
            currentIndex = prevIndex;
        }
        
        // Auto-advance carousel every 5 seconds (increased for better UX)
        carouselInterval = setInterval(nextImage, 5000);
        
        // Store interval reference for cleanup if needed
        gallery.carouselInterval = carouselInterval;
    });
}

// Handle window resize to reinitialize carousel if needed
function handleCarouselResize() {
    // Clear existing intervals
    document.querySelectorAll('.gallery-image').forEach(gallery => {
        if (gallery.carouselInterval) {
            clearInterval(gallery.carouselInterval);
            gallery.carouselInterval = null;
        }
    });
    
    // Reinitialize carousel
    initGalleryCarousel();
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScrolling();
    initHamburgerMenu();
    initContactForm();
    initParallaxEffect();
    initServiceCardEffects();
    initTestimonialAnimations();
    addFloatingAnimation();
    initGalleryCarousel();
    
    // Handle scroll events
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Initial call to set navbar state
    handleNavbarScroll();
});

// Handle window resize
window.addEventListener('resize', function() {
    handleNavbarScroll();
    handleCarouselResize();
    // Refresh AOS on resize
    AOS.refresh();
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add fade-in effect for the entire page
    const style = document.createElement('style');
    style.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease-in-out;
        }
        
        body.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
});

// Add intersection observer for additional animations
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate in
    const animateElements = document.querySelectorAll('.service-card, .testimonial-card, .gallery-text');
    animateElements.forEach(el => observer.observe(el));
    
    // Add CSS for animate-in class
    const style = document.createElement('style');
    style.textContent = `
        .service-card,
        .testimonial-card,
        .gallery-text {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// Initialize intersection observer when DOM is ready
document.addEventListener('DOMContentLoaded', initIntersectionObserver);