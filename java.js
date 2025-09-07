document.addEventListener('DOMContentLoaded', function () {

// ===== جعل شريط التنقل ثابتًا =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', function() {
navbar.style.top = '0';
});

// ===== حركة الشعار =====
const logo = document.querySelector('.logo');
logo.addEventListener('mouseenter', () => {
logo.style.transform = 'translateY(-4px)';
logo.style.textShadow = '0 4px 15px rgba(249,245,235,0.5)';
});
logo.addEventListener('mouseleave', () => {
logo.style.transform = 'translateY(0)';
logo.style.textShadow = 'none';
});


// ===== حركة الأرقام =====
const statsSection = document.querySelector('.stats');
const stats = document.querySelectorAll('.stat h3');
let statsAnimated = false;

function isInViewport(element) {
const rect = element.getBoundingClientRect();
return rect.top < window.innerHeight && rect.bottom >= 0;
}

function animateStats() {
stats.forEach(stat => {
const target = parseInt(stat.getAttribute('data-target'));
let counter = 0;
const duration = 2000;
const increment = target / (duration / 8);

const timer = setInterval(() => {
    counter += increment;
    if (counter >= target) {
        counter = target;
        clearInterval(timer);
    }
    stat.textContent = Math.floor(counter);
}, 20);
});
}

window.addEventListener('scroll', function () {
if (!statsAnimated && isInViewport(statsSection)) {
animateStats();
statsAnimated = true;
}
});

if (isInViewport(statsSection)) {
animateStats();
statsAnimated = true;
}



});


// <!-- جافاسكريبت لتبديل الصور تلقائيًا -->

const slides = document.querySelectorAll('.slide');
let current = 0;
setInterval(() => {
slides[current].style.display = 'none';
current = (current + 1) % slides.length;
slides[current].style.display = 'block';
}, 2000);




const questions = document.querySelectorAll(".faq-question");
questions.forEach(q => {
q.addEventListener("click", () => {
const answer = q.nextElementSibling;
const icon = q.querySelector(".icon");
answer.classList.toggle("open");
icon.classList.toggle("rotate");
});
});


