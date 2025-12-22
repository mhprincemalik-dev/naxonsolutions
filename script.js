// ============================================================
// 1. COUNTER ANIMATION (Number counting effect)
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter-number');
    const speed = 200; 

    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const updateCount = () => {
            const count = +counter.innerText;
            const increment = target / speed;
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    };
    counters.forEach(animateCounter);
});

// ============================================================
// 2. ANIMATED TEXT ROTATION (Hero Section words)
// ============================================================
const words = ['MERN STACK', 'zapier', 'N8N AUTOMATION', 'GHL Setup','Web Assets ','A2P Compliance ','Snapshot Deployment','IT Solution', 'Twilio', 'WordPress'];
let currentIndex = 0;
const animatedText = document.getElementById('animatedText');

function changeWord() {
    if(animatedText) {
        animatedText.classList.add('fade-out');
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % words.length;
            animatedText.textContent = words[currentIndex];
            animatedText.classList.remove('fade-out');
        }, 250);
    }
}
setInterval(changeWord, 2500);

// ============================================================
// 3. UI HOVER EFFECTS (Buttons & Navigation)
// ============================================================
const scheduleBtn = document.querySelector('.schedule-btn');
if(scheduleBtn) {
    scheduleBtn.addEventListener('mouseenter', function() { this.style.transform = 'translateY(-2px)'; });
    scheduleBtn.addEventListener('mouseleave', function() { this.style.transform = 'translateY(0)'; });
}

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        if (!this.classList.contains('active')) {
            this.style.borderBottom = '2px solid transparent';
            this.style.borderImage = 'linear-gradient(90deg, #3b82f6, transparent) 1';
        }
    });
    link.addEventListener('mouseleave', function() {
        if (!this.classList.contains('active')) { this.style.borderBottom = 'none'; }
    });
});

// ============================================================
// 4. HEADER SCROLL & MOBILE MENU LOGIC
// ============================================================
let lastScroll = 0;
const header = document.querySelector(".header");
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;
    if (header) {
        if (currentScroll > lastScroll && currentScroll > 100) { header.classList.add("hide"); }
        else { header.classList.remove("hide"); }
    }
    lastScroll = currentScroll;
});

if (hamburger && nav) {
    hamburger.addEventListener("click", () => { nav.classList.toggle("active"); });
}

// ============================================================
// 5. TESTIMONIAL SLIDER LOGIC
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
    const userInfoTrack = document.querySelector(".user-info-track");
    const sliderDots = document.querySelectorAll(".slider-controls .dot");
    if (userInfoTrack && sliderDots.length > 0) {
        let idx = 0;
        function updateSlider() {
            userInfoTrack.style.transform = `translateX(${-idx * 100}%)`;
            sliderDots.forEach((dot, i) => dot.classList.toggle("active", i === idx));
        }
        setInterval(() => {
            idx = (idx + 1) % sliderDots.length;
            updateSlider();
        }, 2000);
    }
});

// ============================================================
// 6. SWIPER & PROCESS STEPS LOGIC
// ============================================================
var serviceSwiper = new Swiper(".homeServiceSwiper", {
    slidesPerView: 3, spaceBetween: 20, loop: true,
    autoplay: { delay: 2000, disableOnInteraction: false },
    breakpoints: { 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
});

const processSteps = document.querySelectorAll('.process-step');
processSteps.forEach((step) => {
    step.addEventListener('mouseenter', function() {
        const currentNum = parseInt(this.dataset.step);
        processSteps.forEach(s => {
            s.querySelector('.step-icon-container').classList.remove('hovered');
            s.classList.remove('line-active');
        });
        for (let i = 0; i < currentNum; i++) {
            processSteps[i].querySelector('.step-icon-container').classList.add('hovered');
            if (i < currentNum - 1) processSteps[i].classList.add('line-active');
        }
    });
    step.addEventListener('mouseleave', function() {
        processSteps.forEach(s => {
            s.querySelector('.step-icon-container').classList.remove('hovered');
            s.classList.remove('line-active');
        });
    });
});

// ============================================================
// 7. START: PROJECT FILTERING (Orange Theme #E57A00)
// ============================================================
document.addEventListener("DOMContentLoaded", function() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll("#projects-container > a");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.getAttribute("data-filter");

            // Card hide/show logic
            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (filter === "all" || category === filter) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });

            // Highlight active button with Orange color #E57A00
            filterButtons.forEach(btn => {
                btn.classList.remove("bg-[#E57A00]", "text-white", "border-[#E57A00]");
            });
            button.classList.add("bg-[#E57A00]", "text-white", "border-[#E57A00]");
        });
    });
});
// ============================================================
// END: ALL JAVASCRIPT LOGIC
// ============================================================