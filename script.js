// ========================================
// LOADER
// ========================================
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 500);
    }

    // Initialize counters
    animateCounters();
    
    // Trigger video autoplay with sound AFTER loader hides
    setTimeout(() => {
        triggerVideoAutoplay();
    }, 500);
});

// ========================================
// TYPING EFFECT - FIXED
// ========================================
const typingElement = document.getElementById('typingTitle');
if (typingElement) {
    const texts = ['Aspiring Data Analyst', 'Data Storyteller', 'SQL Enthusiast', 'Power BI Developer'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
        const currentText = texts[textIndex];
        
        if (!isDeleting) {
            // Typing
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentText.length) {
                // Full text typed - pause before deleting
                isDeleting = true;
                setTimeout(typeEffect, 2500);
                return;
            }
            setTimeout(typeEffect, typeSpeed);
        } else {
            // Deleting
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                // Fully deleted - move to next text
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(typeEffect, 500);
                return;
            }
            setTimeout(typeEffect, typeSpeed / 2);
        }
    }
    
    // Start the typing effect
    typeEffect();
}

// ========================================
// NAV TOGGLE
// ========================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });
}

// ========================================
// DARK MODE
// ========================================
const darkToggle = document.getElementById('darkModeToggle');
const body = document.body;
if (darkToggle) {
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    darkToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        darkToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
    });
}

// ========================================
// BACK TO TOP
// ========================================
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (backBtn) {
        if (window.scrollY > 400) {
            backBtn.classList.add('visible');
        } else {
            backBtn.classList.remove('visible');
        }
    }
});
if (backBtn) {
    backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================================
// ACTIVE NAV LINK
// ========================================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a:not([href*=".html"])');
function highlightNav() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navAnchors.forEach(anchor => {
        anchor.classList.remove('active');
        if (anchor.getAttribute('href') === `#${current}`) {
            anchor.classList.add('active');
        }
    });
}
window.addEventListener('scroll', highlightNav);

// ========================================
// IMAGE SLIDER
// ========================================
const sliderTrack = document.getElementById('sliderTrack');
const prevBtn = document.getElementById('sliderPrev');
const nextBtn = document.getElementById('sliderNext');
const dotsContainer = document.getElementById('galleryDots');
if (sliderTrack && prevBtn && nextBtn && dotsContainer) {
    let slideIndex = 0;
    const slides = sliderTrack.querySelectorAll('.slide');
    const totalSlides = slides.length;

    slides.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.dataset.index = i;
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });
    const dots = dotsContainer.querySelectorAll('.dot');

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        slideIndex = index;
        sliderTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === slideIndex));
    }

    prevBtn.addEventListener('click', () => goToSlide(slideIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(slideIndex + 1));

    let autoSlide = setInterval(() => goToSlide(slideIndex + 1), 5000);
    
    const sliderContainer = sliderTrack.closest('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlide));
        sliderContainer.addEventListener('mouseleave', () => {
            autoSlide = setInterval(() => goToSlide(slideIndex + 1), 5000);
        });
    }
}

// ========================================
// COUNTERS
// ========================================
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target, 10);
        const increment = Math.ceil(target / 40);
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = current;
            }
        }, 30);
    });
}

// ========================================
// VIDEO AUTOPLAY WITH SOUND - PLAYS ONCE AUTOMATICALLY
// ========================================
let videoPlayed = false;

function triggerVideoAutoplay() {
    const video = document.getElementById('introVideo');
    const videoContainer = document.getElementById('videoContainer');
    const videoOverlay = document.getElementById('videoOverlay');
    const soundIndicator = document.getElementById('soundIndicator');
    
    if (!video || !videoContainer) return;
    
    // Check if video already played in this session
    if (sessionStorage.getItem('videoPlayed') === 'true') {
        console.log('Video already played this session');
        videoContainer.classList.add('playing');
        if (soundIndicator) soundIndicator.classList.add('hidden');
        return;
    }
    
    console.log('Attempting to autoplay video with sound...');
    
    // Step 1: Unmute the video
    video.muted = false;
    video.volume = 1.0;
    
    // Step 2: Try to play with sound
    const playPromise = video.play();
    
    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                // Success! Video playing with sound
                videoContainer.classList.add('playing');
                if (soundIndicator) soundIndicator.classList.add('hidden');
                videoPlayed = true;
                sessionStorage.setItem('videoPlayed', 'true');
                console.log('✅ Video playing with sound automatically!');
            })
            .catch((error) => {
                console.log('🔇 Autoplay with sound blocked by browser');
                
                // Try alternate approach - use hidden click trigger
                const trigger = document.getElementById('autoPlayTrigger');
                if (trigger) {
                    // Simulate a click on the hidden button
                    trigger.click();
                    
                    // Then try playing again
                    setTimeout(() => {
                        video.muted = false;
                        video.play()
                            .then(() => {
                                videoContainer.classList.add('playing');
                                if (soundIndicator) soundIndicator.classList.add('hidden');
                                videoPlayed = true;
                                sessionStorage.setItem('videoPlayed', 'true');
                                console.log('✅ Video playing after hidden trigger!');
                            })
                            .catch(() => {
                                console.log('Still blocked, showing click prompt');
                                // Show overlay with click instruction
                                if (videoOverlay) {
                                    videoOverlay.innerHTML = '<i class="fas fa-play-circle"></i><span>Click anywhere to play</span>';
                                }
                                videoContainer.style.cursor = 'pointer';
                                
                                // Play on any click on the page
                                document.addEventListener('click', function playOnClick() {
                                    video.muted = false;
                                    video.play()
                                        .then(() => {
                                            videoContainer.classList.add('playing');
                                            if (soundIndicator) soundIndicator.classList.add('hidden');
                                            videoPlayed = true;
                                            sessionStorage.setItem('videoPlayed', 'true');
                                            document.removeEventListener('click', playOnClick);
                                            console.log('✅ Video started after user click');
                                        })
                                        .catch(() => {});
                                }, { once: true });
                            });
                    }, 100);
                }
            });
    }
}

// ========================================
// SMOOTH SCROLL for internal links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========================================
// RIPPLE EFFECT
// ========================================
document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            border-radius: 50%;
            background: rgba(255,255,255,0.35);
            transform: scale(0);
            animation: rippleAnim 0.6s ease-out;
            pointer-events: none;
        `;
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation if not exists
if (!document.querySelector('#rippleStyle')) {
    const style = document.createElement('style');
    style.id = 'rippleStyle';
    style.textContent = `
        @keyframes rippleAnim {
            to { transform: scale(4); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}