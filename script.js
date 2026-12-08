'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const PROJECT_ARCHITECTURES = {
    'travel-buddy': {
      category: 'FINAL YEAR PROJECT · AI + FULL-STACK',
      title: 'Travel Buddy — RAG & Destination Recommender',
      summary:
        'A two-sided Pakistani travel marketplace combining verified tour operators with an AI itinerary planner and semantic destination discovery.',
      pipeline: [
        'User queries & preference vectors enter the REST API layer.',
        'TF-IDF recommender ranks domestic destinations by terrain, season, and budget.',
        'RAG pipeline retrieves curated route context and verified operator records from PostgreSQL.',
        'LLM synthesizes grounded, day-by-day itineraries with zero hallucinated tour listings.'
      ],
      highlights: [
        'Normalized PostgreSQL schema for tour packages, operator verification, and user itineraries.',
        'Hybrid retrieval combining keyword precision (TF-IDF) with contextual RAG generation.',
        'Designed for low-bandwidth mobile travelers across northern Pakistan routes.'
      ],
      github: 'https://github.com/harismujahid-developer'
    },
    'ats-matcher': {
      category: 'APPLIED AI · NLP & VECTOR SEARCH',
      title: 'Hybrid ATS Resume Screener (ATS-Resume-Matcher)',
      summary:
        'End-to-end applicant tracking and resume scoring engine blending dense embeddings, lexical TF-IDF, and guarded Gemini LLM reasoning.',
      pipeline: [
        'PDF/text resumes and job descriptions are parsed and sanitized for prompt-injection patterns.',
        'all-MiniLM-L6-v2 generates 384-dimensional embeddings indexed in FAISS for cosine similarity.',
        'TF-IDF computes exact skill-keyword coverage alongside semantic similarity.',
        'Google Gemini LLM produces structured gap analysis and recruiter-ready feedback.'
      ],
      highlights: [
        'Built-in prompt-injection auditing prevents hidden resume text from hijacking LLM scoring.',
        'Dual-signal ranking (FAISS semantic + TF-IDF lexical) avoids false negatives on synonyms.',
        'Interactive Streamlit interface for instant batch or single-candidate evaluation.'
      ],
      github: 'https://github.com/haris-mujahid-1830/ATS-Resume-Matcher'
    },
    'thyroid-ann': {
      category: 'DEEP LEARNING · CLINICAL ML',
      title: 'Thyroid Disease Classification (ANN)',
      summary:
        'Supervised deep learning classification pipeline built to detect thyroid conditions from clinical lab features.',
      pipeline: [
        'Raw patient records undergo missing-value imputation, encoding, and standard scaling in Scikit-Learn.',
        'Stratified train/validation/test split preserves class distribution.',
        'Multi-layer TensorFlow/Keras Artificial Neural Network trains with dropout regularization.',
        'Model evaluated via precision, recall, F1-score, and confusion matrix diagnostics.'
      ],
      highlights: [
        'Reproducible Pandas/NumPy preprocessing pipeline preventing data leakage.',
        'Tuned activation and regularization layers to stabilize convergence on imbalanced medical data.'
      ],
      github: 'https://github.com/haris-mujahid-1830'
    },
    'markhor-wears': {
      category: 'FULL-STACK WEB · E-COMMERCE',
      title: 'Markhor Wears — Apparel & Inventory Platform',
      summary:
        'Custom PHP and MySQL e-commerce storefront and administrative inventory portal for an eco-conscious apparel concept with plant-seed tin packaging.',
      pipeline: [
        'Responsive Bootstrap 5 storefront renders categorized apparel collections and sustainability specs.',
        'PHP backend handles session carts, server-side validation, and prepared SQL statements.',
        'MySQL relational tables track product SKUs, stock levels, and customer order states.',
        'Admin portal enables real-time catalog updates and order status management.'
      ],
      highlights: [
        'Zero-framework frontend assets keep storefront page loads fast on mobile networks.',
        'Parameterized MySQL queries protect checkout and admin endpoints against SQL injection.'
      ],
      github: 'https://github.com/harismujahid-developer'
    },
    'derma-glow': {
      category: 'FULL-STACK WEB · COMMERCE',
      title: 'Derma Glow — Skincare Storefront & Admin',
      summary:
        'Full-stack skincare e-commerce application engineered with custom PHP, MySQL, and Bootstrap for catalog browsing and order administration.',
      pipeline: [
        'Storefront queries MySQL product catalog by skin concern and category.',
        'PHP session controller manages cart mutations and checkout order creation.',
        'Admin dashboard authenticates staff to manage inventory, pricing, and fulfillment queues.'
      ],
      highlights: [
        'Clean separation between customer-facing storefront views and admin CRUD workflows.',
        'Structured relational schema linking orders, line items, and product inventory.'
      ],
      github: 'https://github.com/harismujahid-developer'
    }
  };

  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('is-open');
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
      });
    });
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const matches = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  const modal = document.getElementById('project-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalPipeline = document.getElementById('modal-pipeline');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalGithubLink = document.getElementById('modal-github-link');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDoneBtn = document.getElementById('modal-done-btn');

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = PROJECT_ARCHITECTURES[btn.dataset.project];
      if (!data || !modal) return;

      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalSummary.textContent = data.summary;
      modalGithubLink.href = data.github;

      modalPipeline.innerHTML = '';
      data.pipeline.forEach((step) => {
        const li = document.createElement('li');
        li.textContent = step;
        modalPipeline.appendChild(li);
      });

      modalHighlights.innerHTML = '';
      data.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalHighlights.appendChild(li);
      });

      modal.showModal();
    });
  });

  const closeModal = () => {
    if (modal && modal.open) modal.close();
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  };

  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text');

  if (copyBtn && emailText) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailText.textContent.trim());
        showToast('Email copied to clipboard.');
      } catch {
        showToast('Copy failed — please copy harismujahid786@gmail.com manually.');
      }
    });
  }

  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        showToast('Please complete all required fields with a valid email.');
        return;
      }

      const formData = new FormData(contactForm);
      if (formData.get('access_key') === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        showToast('Replace YOUR_WEB3FORMS_ACCESS_KEY in index.html to enable live form delivery.');
        return;
      }

      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });
        const result = await response.json();

        if (response.ok && result.success) {
          contactForm.reset();
          showToast('Message sent! Thank you for reaching out.');
        } else {
          showToast(result.message || 'Unable to send message right now.');
        }
      } catch {
        showToast('Network error. Please email harismujahid786@gmail.com directly.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }
});
