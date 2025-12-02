// ==============
// Background Sound Manager (MP3)
// ==============
let isSoundPlaying = false;
const bgAudio = document.getElementById('bg-audio');
const soundToggle = document.getElementById('sound-toggle');

function initSound() {
  if (!isSoundPlaying && bgAudio) {
    bgAudio.play()
      .then(() => {
        isSoundPlaying = true;
        if (soundToggle) soundToggle.textContent = '🔊';
      })
      .catch(e => {
        console.warn('Audio autoplay blocked:', e);
      });
  }
}

document.addEventListener('click', initSound, { once: true });
document.addEventListener('touchstart', initSound, { once: true });

if (soundToggle && bgAudio) {
  soundToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isSoundPlaying) {
      bgAudio.pause();
      soundToggle.textContent = '🔇';
      isSoundPlaying = false;
    } else {
      bgAudio.play();
      soundToggle.textContent = '🔊';
      isSoundPlaying = true;
    }
  });
}

// ==============
// Mobile Navigation
// ==============
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// ==============
// Smooth Scrolling
// ==============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// ==============
// Contact Form Handling
// ==============
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message')
    };
    
    console.log('Form submitted:', data);
    
    // Show success message
    formMessage.textContent = 'Thank you! Your message has been sent.';
    formMessage.className = 'form-message success';
    formMessage.style.display = 'block';
    
    // Reset form
    contactForm.reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
      formMessage.style.display = 'none';
    }, 5000);
  });
}