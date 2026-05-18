// ================================================
// SCRIPT.JS - Saari interactivity yahan hogi
// ================================================


// ================================================
// 1. SCROLL REVEAL ANIMATION
// Jab element screen pe aaye, usse fade-in karo
// ================================================

// Sabhi elements jo .reveal class rakhte hain unhe select karo
const revealElements = document.querySelectorAll('.reveal');

// IntersectionObserver - browser batata hai ki element
// viewport mein aaya ya nahi
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Element screen pe aa gaya - visible class add karo
        entry.target.classList.add('visible');

        // Ek baar animate ho gaya to observe band karo
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15, // 15% element dikhne pe trigger karo
    rootMargin: '0px 0px -40px 0px', // Thoda pehle trigger karo
  }
);

// Har reveal element ko observe karo
revealElements.forEach((el) => revealObserver.observe(el));


// ================================================
// 2. NAVBAR ACTIVE LINK HIGHLIGHT
// Jo section visible ho, uska nav link highlight hoga
// ================================================

const sections  = document.querySelectorAll('section[id]'); // Saare sections
const navLinks  = document.querySelectorAll('.nav-links a'); // Nav ke links

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Pehle sab links se active class hatao
        navLinks.forEach((link) => link.classList.remove('active'));

        // Jo section visible hai uska link active karo
        const activeLink = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  {
    threshold: 0.4, // 40% section dikhne pe trigger
  }
);

sections.forEach((section) => navObserver.observe(section));


// ================================================
// 3. NAVBAR SCROLL EFFECT
// Scroll karo to navbar pe shadow aayega
// ================================================

const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    // 50px se zyada scroll hua - shadow add karo
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});


// ================================================
// 4. TYPING EFFECT - Hero subtitle ke liye
// "Frontend Dev" ek ek letter karke type hoga
// ================================================

const typingTarget = document.querySelector('.hero-sub');
const words        = ['Frontend Dev', 'UI Developer', 'Web Creator', 'Problem Solver'];
let wordIndex      = 0;   // Abhi kaun sa word chal raha hai
let charIndex      = 0;   // Abhi kaun sa character type ho raha hai
let isDeleting     = false; // Delete ho raha hai ya type

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    // Type karo - ek character add karo
    typingTarget.textContent = currentWord.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      // Pura word type ho gaya - 1.5 second ruko phir delete karo
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    // Delete karo - ek character hatao
    typingTarget.textContent = currentWord.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      // Sab delete ho gaya - next word pe jao
      isDeleting = false;
      wordIndex  = (wordIndex + 1) % words.length; // Cycle mein raho
    }
  }

  // Typing speed: type karte waqt fast, delete karte waqt thoda fast
  const speed = isDeleting ? 60 : 100;
  setTimeout(typeEffect, speed);
}

// Page load ke 1 second baad typing start karo
setTimeout(typeEffect, 1000);


// ================================================
// 5. MOBILE HAMBURGER MENU (optional - agar chahiye)
// Mobile mein nav links toggle karo
// ================================================

// Agar tum hamburger button add karna chahte ho HTML mein:
// <button class="hamburger" id="hamburger">☰</button>
// To yeh code uncomment karo:

/*
const hamburger = document.getElementById('hamburger');
const navMenu   = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open'); // open class toggle karega
});

// Kisi link pe click karo to menu band ho jae
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});
*/


// ================================================
// 6. CURRENT YEAR - Footer mein auto year
// ================================================

// Agar footer mein id="year" rakho to yeh auto fill kar dega
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


// ================================================
// 7. SMOOTH HOVER TILT on Project Cards (bonus!)
// Mouse move karo, card thoda tilt hoga
// ================================================

const cards = document.querySelectorAll('.project-card');

cards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left; // Mouse ka X position card ke andar
    const y      = e.clientY - rect.top;  // Mouse ka Y position card ke andar
    const centerX = rect.width  / 2;
    const centerY = rect.height / 2;

    // Tilt angle calculate karo (max ±8 degrees)
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) *  8;

    card.style.transform =
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  // Mouse bahar jae to reset karo
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
});