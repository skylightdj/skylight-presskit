// Generate floating particles in hero
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 25;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

createParticles();

// Fade in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.flexDirection = 'column';
    navLinks.style.background = 'var(--bg-primary)';
    navLinks.style.padding = '2rem';
    navLinks.style.gap = '1.5rem';
    navLinks.style.borderBottom = '1px solid var(--border)';
});

// Parallax effect for light beam on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const lightBeam = document.querySelector('.light-beam');
    const hero = document.querySelector('.hero');
    
    if (scrolled < window.innerHeight && lightBeam) {
        const parallax = scrolled * 0.4;
        lightBeam.style.transform = `translateX(-50%) translateY(${parallax}px)`;
        
        // Fade out hero content on scroll
        const heroContent = document.querySelector('.hero-content');
        const opacity = 1 - (scrolled / (window.innerHeight * 0.5));
        heroContent.style.opacity = Math.max(0, opacity);
    }
});

// Add subtle mouse movement effect to light beam
document.addEventListener('mousemove', (e) => {
    const lightBeam = document.querySelector('.light-beam');
    if (lightBeam) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        lightBeam.style.marginLeft = x + 'px';
    }
});
const bioSection = document.querySelector("#bio")

window.addEventListener("scroll", function() {

const nav = document.querySelector("nav")
const bioTop = bioSection.offsetTop

if (window.scrollY >= bioTop - 100) {
nav.classList.add("scrolled")
} else {
nav.classList.remove("scrolled")
}

})
document.addEventListener("DOMContentLoaded", () => {

  // SCROLL NAV
  const bioSection = document.querySelector("#bio");

  if (bioSection) {
    window.addEventListener("scroll", function () {
      const nav = document.querySelector("nav");
      const bioTop = bioSection.offsetTop;

      if (window.scrollY >= bioTop - 100) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });
  }

  // AUDIO PLAYER
  const btn = document.getElementById("playBtn");
  const audio = document.getElementById("audio");

  if (btn && audio) {
    btn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play();
        btn.querySelector(".icon").textContent = "⏸";
        btn.querySelector(".text").textContent = "PAUSE";
        btn.classList.add("playing");
      } else {
        audio.pause();
        btn.innerHTML = "▶ PLAY SET";
        btn.classList.remove("playing");
      }
    });
  }

});