/**
 * PUNTFY DIGITAL SOLUTIONS
 * Premium SaaS-Style Company Website Interactions & Animations
 * Author: Antigravity AI Coding Assistant
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. DARK / LIGHT THEME TOGGLE (TASK 5) ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // SVG markup definitions for moon and sun
  const moonIconPath = `M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z`;
  const sunIconPath = `M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 7a5 5 0 100 10 5 5 0 000-10z`;

  // Get current cache or browser settings
  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    let targetTheme = 'dark';
    if (document.documentElement.getAttribute('data-theme') === 'dark') {
      targetTheme = 'light';
    }
    
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
    updateThemeIcon(targetTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      themeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${sunIconPath}" />`;
    } else {
      themeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${moonIconPath}" />`;
    }
  }


  // --- 2. MOBILE RESPONSIVE HAMBURGER DRAW ER (TASK 2) ---
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close mobile drawer on link selection
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });


  // --- 3. STICKY GLASSMORPHIC NAVBAR SCROLL SENSATION (TASK 2) ---
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // --- 4. INTERSECTION OBSERVER ACTIVE LINK HIGHLIGHTER (TASK 2) ---
  const sections = document.querySelectorAll('section');
  const navLinksList = document.querySelectorAll('.nav-link');

  const navObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.35 // 35% visible sections will trigger active highlighters
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksList.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => {
    navObserver.observe(section);
  });


  // --- 5. PORTFOLIO SHOWCASE CATEGORY FILTERING (TASK 6) ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        // Hide/Show with elegant fade animation
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 350);
        }
      });
    });
  });


  // --- 6. BONUS SaaS DASHBOARD INTERACTION ENGINE (TASK 10) ---
  
  // Real-time Climbing KPI Numbers
  const kpis = {
    traffic: { element: document.getElementById('db-val-traffic'), current: 42100, target: 43250, increment: 5 },
    conversion: { element: document.getElementById('db-val-conversion'), current: 2.4, target: 2.9, increment: 0.01, isPercentage: true },
    sales: { element: document.getElementById('db-val-sales'), current: 12450, target: 12900, increment: 15, isCurrency: true }
  };

  // Run dynamic climbing counters on intervals
  const counterInterval = setInterval(() => {
    // Traffic Increment
    if (kpis.traffic.current < kpis.traffic.target) {
      kpis.traffic.current += kpis.traffic.increment;
      kpis.traffic.element.textContent = kpis.traffic.current.toLocaleString();
    } else {
      kpis.traffic.current = 42100; // Reset loop
    }

    // Conversion Increment
    if (kpis.conversion.current < kpis.conversion.target) {
      kpis.conversion.current += kpis.conversion.increment;
      kpis.conversion.element.textContent = kpis.conversion.current.toFixed(1) + '%';
    } else {
      kpis.conversion.current = 2.4;
    }

    // Sales Increment
    if (kpis.sales.current < kpis.sales.target) {
      kpis.sales.current += kpis.sales.increment;
      kpis.sales.element.textContent = '$' + kpis.sales.current.toLocaleString();
    } else {
      kpis.sales.current = 12450;
    }
  }, 300);

  // Dynamic Live Log Stream Appender
  const activityList = document.getElementById('db-activity-list');
  const mockLogPool = [
    "POS Checkout completed via Retail Cashier node #2",
    "New Lead captured via 'POS Systems Request' contact funnel",
    "Render engine finalized draft export file: Hyperion Campaign 4K",
    "Web Performance report optimized to 98% Lighthouse Score",
    "Database security firewall updated. 0 vulnerability blocks",
    "Digital Marketing conversion goals exceeded: +12% target acquisition",
    "Stripe payments verified: Checkout session #7493 ($2,400.00)"
  ];

  setInterval(() => {
    const randomLog = mockLogPool[Math.floor(Math.random() * mockLogPool.length)];
    const logItem = document.createElement('div');
    logItem.className = 'db-activity-item';
    logItem.innerHTML = `
      <div class="db-act-left">
        <span class="db-act-dot"></span>
        <span class="db-act-text">${randomLog}</span>
      </div>
      <span class="db-act-time">Just Now</span>
    `;

    // Insert at front
    activityList.insertBefore(logItem, activityList.firstChild);

    // Prune logs if list exceeds 4 items to keep UI clean
    if (activityList.children.length > 4) {
      activityList.removeChild(activityList.lastChild);
    }
  }, 6000);


  // --- 7. ROBUST FORM VALIDATION & POP-UP CONFIRMATION (TASK 7) ---
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const phoneInput = document.getElementById('form-phone');
  const serviceInput = document.getElementById('form-service');
  const messageInput = document.getElementById('form-message');
  
  const successOverlay = document.getElementById('success-overlay');
  const successModalClose = document.getElementById('success-modal-close');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    if (nameInput.value.trim() === '') {
      setErrorFor(nameInput);
      isValid = false;
    } else {
      setSuccessFor(nameInput);
    }

    // Validate Email
    if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value.trim())) {
      setErrorFor(emailInput);
      isValid = false;
    } else {
      setSuccessFor(emailInput);
    }

    // Validate Phone
    if (phoneInput.value.trim() === '') {
      setErrorFor(phoneInput);
      isValid = false;
    } else {
      setSuccessFor(phoneInput);
    }

    // Validate Service Option Selector
    if (serviceInput.value === '') {
      setErrorFor(serviceInput);
      isValid = false;
    } else {
      setSuccessFor(serviceInput);
    }

    // Validate Message Details Textarea
    if (messageInput.value.trim() === '') {
      setErrorFor(messageInput);
      isValid = false;
    } else {
      setSuccessFor(messageInput);
    }

    // Trigger confirmation modal if fields check out
    if (isValid) {
      successOverlay.classList.add('active');
    }
  });

  // Modal Closing resets parameters
  successModalClose.addEventListener('click', () => {
    successOverlay.classList.remove('active');
    contactForm.reset();
    
    // Clear validation borders
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach(group => {
      group.classList.remove('success', 'error');
    });
  });

  // Form input validation UI markers
  function setErrorFor(input) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.remove('success');
    formGroup.classList.add('error');
  }

  function setSuccessFor(input) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.remove('error');
    formGroup.classList.add('success');
  }

  function isValidEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  // Real-time checks while typing
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() !== '') setSuccessFor(nameInput);
    else setErrorFor(nameInput);
  });

  emailInput.addEventListener('input', () => {
    if (isValidEmail(emailInput.value.trim())) setSuccessFor(emailInput);
    else setErrorFor(emailInput);
  });

  phoneInput.addEventListener('input', () => {
    if (phoneInput.value.trim() !== '') setSuccessFor(phoneInput);
    else setErrorFor(phoneInput);
  });

  serviceInput.addEventListener('change', () => {
    if (serviceInput.value !== '') setSuccessFor(serviceInput);
    else setErrorFor(serviceInput);
  });

  messageInput.addEventListener('input', () => {
    if (messageInput.value.trim() !== '') setSuccessFor(messageInput);
    else setErrorFor(messageInput);
  });


  // --- 8. SMOOTH PREMIUM ANIMATION SCROLL REVEAL (TASK 9) ---
  const scrollRevealTargets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const revealOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1 // Triggers reveal as soon as 10% enters viewport
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        // Unobserve to keep rendering fast and prevent repeating animation
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  scrollRevealTargets.forEach(target => {
    revealObserver.observe(target);
  });

});
