// Smooth scrolling behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.project-card, .skill-item, .testimonial, .advantage-card, .journey-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'all 0.6s ease';
  observer.observe(el);
});

// Smooth scroll to active nav link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.site-nav a');

function changeActiveLink() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 80;
    const sectionId = current.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(sectionId) || link.getAttribute('href') === '#' && sectionId) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', changeActiveLink);

// Add active link styling
const style = document.createElement('style');
style.textContent = `
  .site-nav a.active {
    color: var(--accent-2);
    border-bottom: 2px solid var(--accent-2);
    padding-bottom: 4px;
  }

  .site-nav a {
    transition: all 0.3s ease;
  }

  .site-nav a:hover {
    color: var(--accent-2);
  }
`;
document.head.appendChild(style);

// Button hover effect
document.querySelectorAll('.button').forEach(button => {
  button.addEventListener('mouseenter', (e) => {
    e.target.style.transform = 'translateY(-2px)';
  });
  button.addEventListener('mouseleave', (e) => {
    e.target.style.transform = 'translateY(0)';
  });
});

// Add transition to buttons
document.querySelectorAll('.button').forEach(button => {
  button.style.transition = 'all 0.3s ease';
});

// Animate counter numbers
function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// Observe stat cards for animation
const statOptions = {
  threshold: 0.5
};

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumber = entry.target.querySelector('.stat-number');
      if (statNumber && !statNumber.dataset.animated) {
        const text = statNumber.textContent.split(/[^0-9]/)[0];
        animateCounter(statNumber, parseInt(text));
        statNumber.dataset.animated = 'true';
      }
      statObserver.unobserve(entry.target);
    }
  });
}, statOptions);

document.querySelectorAll('.stat-card').forEach(card => {
  statObserver.observe(card);
});

// Add escape key to close any modals or dropdowns
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Close any open modals here if needed
  }
});

// Track page interactions for analytics
let interactionCount = 0;
document.addEventListener('click', () => {
  interactionCount++;
});

// Log page performance
window.addEventListener('load', () => {
  if (window.performance && window.performance.timing) {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Page loaded in ' + pageLoadTime + 'ms');
  }
});
