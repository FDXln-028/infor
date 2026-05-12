// Loading screen
window.addEventListener('load', () => {
  const loader = document.getElementById('loadingScreen');
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = 'none';
    }, 1000);
  }, 1300);
});

// Typing Animation
const roles = ["Code Alchemist", "UI/UX Visionary", "Fullstack Enthusiast", "Future Tech Builder"];
let index = 0, charIndex = 0;
const typedSpan = document.getElementById('typed-text');
function typeEffect() {
  if (charIndex < roles[index].length) {
    typedSpan.textContent += roles[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 110);
  } else {
    setTimeout(eraseEffect, 2000);
  }
}
function eraseEffect() {
  if (charIndex > 0) {
    typedSpan.textContent = roles[index].substring(0, charIndex-1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index + 1) % roles.length;
    setTimeout(typeEffect, 300);
  }
}
typeEffect();

// Smooth scrolling for navbar + reveal effect with Intersection Observer
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const target = document.getElementById(targetId);
    if(target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
// manual buttons smooth
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if(href && href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Scroll reveal using Intersection Observer
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.15, rootMargin: "0px 0px -20px 0px" });
reveals.forEach(el => observer.observe(el));

// Progress bar fill when skills section appear
const skillSection = document.getElementById('skills');
let progressAnimated = false;
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !progressAnimated) {
      progressAnimated = true;
      document.querySelectorAll('.progress-fill').forEach(fill => {
        let widthVal = fill.getAttribute('data-width');
        fill.style.width = widthVal + '%';
      });
    }
  });
}, { threshold: 0.3 });
if(skillSection) progressObserver.observe(skillSection);

// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
document.addEventListener('mousemove', (e) => {
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
  cursorOutline.style.left = e.clientX + 'px';
  cursorOutline.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, button, .btn-primary, .btn-secondary, .project-card, .skill-card, .contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOutline.style.width = '48px';
    cursorOutline.style.height = '48px';
    cursorOutline.style.borderColor = '#0affff';
    cursorOutline.style.background = 'rgba(10,255,255,0.1)';
  });
  el.addEventListener('mouseleave', () => {
    cursorOutline.style.width = '32px';
    cursorOutline.style.height = '32px';
    cursorOutline.style.borderColor = '#b000ff';
    cursorOutline.style.background = 'rgba(176, 0, 255, 0.08)';
  });
});
// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  cursorDot.style.opacity = '0';
  cursorOutline.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursorDot.style.opacity = '1';
  cursorOutline.style.opacity = '1';
});

console.log("Futuristic Portfolio — Muhammad Fadlan 2026 Ready");