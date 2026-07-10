document.addEventListener('DOMContentLoaded', () => {
  // 1. Header Scroll Effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // 3. Class Filter
  const toggleButtons = document.querySelectorAll('.toggle-btn');
  const classCards = document.querySelectorAll('.class-card');

  toggleButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      toggleButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      classCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          // Trigger slight fade-in animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. FAQ Accordion
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.parentElement;
      const isActive = parent.classList.contains('active');

      // Close all other FAQs
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      // Toggle current FAQ
      if (!isActive) {
        parent.classList.add('active');
      }
    });
  });

  // 5. Booking / Contact Form Simulation
  const contactForm = document.getElementById('booking-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get values
      const name = document.getElementById('form-name').value.trim();
      const level = document.getElementById('form-level').value;
      const message = document.getElementById('form-message').value.trim();

      if (!name) {
        alert('Please enter your name.');
        return;
      }

      // Pre-fill message for Instagram
      const baseMessage = `Salaam, I am ${name}. I am interested in booking a trial class for Tajweed (${level}). ${message}`;
      const encodedText = encodeURIComponent(baseMessage);

      // Create overlay / toast alert
      const toast = document.createElement('div');
      toast.style.position = 'fixed';
      toast.style.top = '50%';
      toast.style.left = '50%';
      toast.style.transform = 'translate(-50%, -50%)';
      toast.style.background = 'hsl(165, 20%, 12%)';
      toast.style.border = '1px solid hsl(158, 65%, 45%)';
      toast.style.boxShadow = '0 0 30px rgba(40, 200, 140, 0.3)';
      toast.style.padding = '2.5rem';
      toast.style.borderRadius = '16px';
      toast.style.zIndex = '9999';
      toast.style.textAlign = 'center';
      toast.style.maxWidth = '450px';
      toast.style.width = '90%';
      toast.style.fontFamily = "'Outfit', sans-serif";

      toast.innerHTML = `
        <h3 style="color: hsl(42, 65%, 60%); margin-bottom: 1rem; font-size: 1.5rem;">Inquiry Form Prepared!</h3>
        <p style="color: hsl(0, 0%, 98%); margin-bottom: 1.5rem; font-size: 0.95rem; line-height: 1.5;">
          Your inquiry has been compiled. You will now be redirected to Instagram to message <strong>@tilawath.yusuff</strong> directly.
        </p>
        <div style="background: rgba(255,255,255,0.05); padding: 1rem; border-radius: 8px; font-size: 0.85rem; color: hsl(165, 15%, 82%); margin-bottom: 1.5rem; text-align: left; border: 1px solid rgba(255,255,255,0.06); font-family: monospace;">
          "${baseMessage}"
        </div>
        <button id="toast-redirect-btn" style="background: hsl(158, 65%, 45%); color: white; border: none; padding: 0.8rem 1.8rem; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 0.95rem;">
          Open Instagram Chat
        </button>
      `;

      document.body.appendChild(toast);

      // Disable scrolling
      document.body.style.overflow = 'hidden';

      // Redirect handler
      const redirectBtn = document.getElementById('toast-redirect-btn');
      const performRedirect = () => {
        document.body.removeChild(toast);
        document.body.style.overflow = '';
        // Redirect to instagram
        window.open(`https://www.instagram.com/tilawath.yusuff/`, '_blank');
      };

      redirectBtn.addEventListener('click', performRedirect);

      // Reset form
      contactForm.reset();
    });
  }

  // 6. Scroll Reveal Animation
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (elementTop < windowHeight - 100) {
        el.classList.add('active');
      }
    });
  };

  // Run on load and scroll
  window.addEventListener('scroll', revealOnScroll);
  setTimeout(revealOnScroll, 100); // Initial check
});
