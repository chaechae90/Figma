// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const paginationDots = document.querySelectorAll('.pagination-dot');
const totalSlides = slides.length;
let autoSlideInterval;

// Function to show specific slide
function showSlide(index) {
    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    paginationDots.forEach(dot => dot.classList.remove('active'));
    
    // Add active class to current slide and dot
    slides[index].classList.add('active');
    paginationDots[index].classList.add('active');
    
    currentSlide = index;
}

// Next slide function
function nextSlide() {
    let next = (currentSlide + 1) % totalSlides;
    showSlide(next);
}

// Previous slide function
function prevSlide() {
    let prev = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(prev);
}

// Auto slide every 5 seconds
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Event listeners for navigation buttons
document.querySelector('.hero-next').addEventListener('click', () => {
    nextSlide();
    stopAutoSlide();
    startAutoSlide(); // Restart auto-slide after manual navigation
});

document.querySelector('.hero-prev').addEventListener('click', () => {
    prevSlide();
    stopAutoSlide();
    startAutoSlide();
});

// Event listeners for pagination dots
paginationDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        stopAutoSlide();
        startAutoSlide();
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
        stopAutoSlide();
        startAutoSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
        stopAutoSlide();
        startAutoSlide();
    }
});

// Pause auto-slide on hover
document.querySelector('.hero-section').addEventListener('mouseenter', stopAutoSlide);
document.querySelector('.hero-section').addEventListener('mouseleave', startAutoSlide);

// Start auto-slide on page load
startAutoSlide();

// Smooth scroll for navigation links
document.querySelectorAll('.nav-item a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const inputs = this.querySelectorAll('.form-input');
        const textarea = this.querySelector('.form-textarea');
        
        // Simple validation
        let isValid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.border = '2px solid red';
            } else {
                input.style.border = 'none';
            }
        });
        
        if (!textarea.value.trim()) {
            isValid = false;
            textarea.style.border = '2px solid red';
        } else {
            textarea.style.border = 'none';
        }
        
        if (isValid) {
            alert('폼이 성공적으로 제출되었습니다!');
            this.reset();
        } else {
            alert('모든 필드를 입력해주세요.');
        }
    });
}



// Add scroll effect to header
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        header.style.padding = '20px';
        header.style.borderRadius = '10px';
        header.style.transition = 'all 0.3s ease';
    } else {
        header.style.backgroundColor = 'transparent';
        header.style.padding = '0';
    }
    
    lastScroll = currentScroll;
});

// Image lazy loading fallback
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.backgroundColor = '#e0e0e0';
        this.alt = '이미지를 불러올 수 없습니다';
    });
});
