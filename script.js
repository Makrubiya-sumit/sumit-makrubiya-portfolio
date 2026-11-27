// Interactivity for Sumit Makrubiya Portfolio (Benzatine Theme)

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    const icon = mobileMenuBtn.querySelector('i');
    const toggleMenu = (forceClose = false) => {
      const isHidden = forceClose ? true : !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', isHidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
      if (icon) {
        icon.classList.toggle('fa-bars', isHidden);
        icon.classList.toggle('fa-xmark', !isHidden);
      }
    };

    mobileMenuBtn.addEventListener('click', () => toggleMenu(false));

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => toggleMenu(true));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        toggleMenu(true);
      }
    });
  }

  // 2. Navbar Scrolled State (switches from Pine header to Cream header)
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // 3. Project Filtering Logic
  const filterButtons = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          card.classList.remove('hidden');
        } else {
          card.style.display = 'none';
          card.classList.add('hidden');
        }
      });
    });
  });

  // 4. Contact Form Handling
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;

      const mailtoLink = `mailto:prajapatisumit21543@gmail.com?subject=${encodeURIComponent(
        `Portfolio Inquiry: ${subject} (from ${name})`
      )}&body=${encodeURIComponent(
        `Sender: ${name} (${email})\n\nMessage:\n${message}`
      )}`;

      if (formStatus) {
        formStatus.classList.remove('hidden');
      }

      window.location.href = mailtoLink;
    });
  }
});
