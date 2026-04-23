// Dynamic Content Management
async function loadContent() {
    try {
        let data;
        const savedData = localStorage.getItem('schoolContent');
        if (savedData) {
            data = JSON.parse(savedData);
        } else {
            const response = await fetch('data/content.json');
            data = await response.json();
        }
        
        // Load School Info
        document.getElementById('contact-address').textContent = data.schoolInfo.address + ', Pin: ' + data.schoolInfo.pinCode;
        document.getElementById('contact-mobile').textContent = data.schoolInfo.mobile;

        // Load Hero Slides
        const slider = document.getElementById('hero-slider');
        data.hero.slides.forEach((slide, index) => {
            const slideDiv = document.createElement('div');
            slideDiv.className = `slide ${index === 0 ? 'active' : ''}`;
            slideDiv.style.backgroundImage = `url(${slide.image})`;
            slider.appendChild(slideDiv);
        });

        // Initialize Hero Slider Logic
        initSlider();

        // Load Notices
        const noticeList = document.getElementById('notice-list');
        data.notices.forEach(notice => {
            const item = document.createElement('div');
            item.className = 'notice-item';
            item.innerHTML = `
                <div>
                    <p style="${notice.important ? 'font-weight: 700; color: var(--accent-gold);' : ''}">${notice.text}</p>
                    <span class="notice-date">${notice.date}</span>
                </div>
                ${notice.important ? '<i class="fas fa-exclamation-circle" style="color: var(--accent-gold);"></i>' : ''}
            `;
            noticeList.appendChild(item);
        });

        // Load Gallery
        const galleryGrid = document.getElementById('gallery-grid');
        data.gallery.forEach(item => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `
                <img src="${item.image}" alt="${item.category}">
                <div class="gallery-overlay">
                    <p>${item.category}</p>
                </div>
            `;
            galleryGrid.appendChild(div);
        });

    } catch (error) {
        console.error('Error loading content:', error);
    }
}

function initSlider() {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Sticky Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '0.5rem 5%';
        nav.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        nav.style.padding = '1rem 5%';
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Animated Counters
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const startCounter = (counter) => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                startCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// Scroll Reveal Logic
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    reveals.forEach(reveal => {
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('active');
        }
    });
}

window.addEventListener('scroll', initReveal);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadContent();
    animateCounters();
    initReveal();
});
