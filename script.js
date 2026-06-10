// Menú hamburguesa + smooth scroll y slider + validación formulario
(function() {
  // ----- MENÚ MÓVIL -----
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav__link');

  function toggleMenu() {
    nav.classList.toggle('active');
    const expanded = nav.classList.contains('active');
    menuToggle.setAttribute('aria-expanded', expanded);
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMenu);
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('active')) toggleMenu();
      });
    });
  }

  // ----- SLIDER (galería) -----
  const slider = document.querySelector('.slider');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  const dotsContainer = document.querySelector('.slider-dots');

  let currentIndex = 0;
  let totalSlides = slides.length;
  let autoInterval;

  if (slider && totalSlides > 0) {
    // crear dots
    function createDots() {
      dotsContainer.innerHTML = '';
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === currentIndex) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }

    function updateSlider() {
      slider.style.transform = `translateX(-${currentIndex * 100}%)`;
      document.querySelectorAll('.dot').forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }

    function goToSlide(index) {
      currentIndex = (index + totalSlides) % totalSlides;
      updateSlider();
      resetAutoSlide();
    }

    function nextSlide() { goToSlide(currentIndex + 1); }
    function prevSlide() { goToSlide(currentIndex - 1); }

    function resetAutoSlide() {
      if (autoInterval) clearInterval(autoInterval);
      autoInterval = setInterval(() => nextSlide(), 5500);
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    createDots();
    resetAutoSlide();
    // pausar auto cuando interactúa
    slider.addEventListener('mouseenter', () => clearInterval(autoInterval));
    slider.addEventListener('mouseleave', resetAutoSlide);
  }

  // ----- VALIDACIÓN FORMULARIO EN TIEMPO REAL + ENVÍO SIMULADO-----
  const form = document.getElementById('contactForm');
  if (form) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const statusDiv = document.getElementById('formStatus');

    function showError(input, message) {
      const group = input.closest('.form-group');
      const errorDiv = group.querySelector('.error-msg');
      if (errorDiv) errorDiv.textContent = message;
      input.style.borderColor = '#e26d6d';
    }

    function clearError(input) {
      const group = input.closest('.form-group');
      const errorDiv = group.querySelector('.error-msg');
      if (errorDiv) errorDiv.textContent = '';
      input.style.borderColor = '';
    }

    function validateName() {
      const value = nameInput.value.trim();
      if (value === '') {
        showError(nameInput, 'El nombre es obligatorio');
        return false;
      }
      clearError(nameInput);
      return true;
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
      if (value === '') {
        showError(emailInput, 'El correo electrónico es obligatorio');
        return false;
      }
      if (!emailRegex.test(value)) {
        showError(emailInput, 'Introduce un correo válido (ej: nombre@dominio.com)');
        return false;
      }
      clearError(emailInput);
      return true;
    }

    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const isNameValid = validateName();
      const isEmailValid = validateEmail();

      if (isNameValid && isEmailValid) {
        statusDiv.innerHTML = '<span style="color: #2b8c4a;">✅ ¡Consulta enviada! En breve la profesora se comunicará contigo.</span>';
        form.reset();
        setTimeout(() => { statusDiv.innerHTML = ''; }, 5000);
      } else {
        statusDiv.innerHTML = '<span style="color: #e26d6d;">⚠️ Por favor completa los campos requeridos correctamente.</span>';
      }
    });
  }

  // Smooth scroll para los enlaces (prevenir comportamiento por defecto)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();