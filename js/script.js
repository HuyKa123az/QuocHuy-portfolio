// =========================================================
// PERSONAL PORTFOLIO - LÊ HÀ QUỐC HUY
// JavaScript thuần: Menu Mobile, Dark/Light Mode, Project Filter,
// Modal chi tiết dự án, Validate Form, Typing Effect & Back-to-top
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  // Dữ liệu chi tiết cho Modal Dự án
  const PROJECTS_DATA = {
    'project-1': {
      category: 'Web & AI',
      title: 'Web quản lý tài khoản hộ kinh doanh gia đình tích hợp AI',
      image: 'images/project-1.svg',
      imageAlt: 'Minh họa Web quản lý tài khoản hộ kinh doanh gia đình tích hợp AI',
      description:
        'Hệ thống hỗ trợ quản lý thông tin tài khoản và vận hành cho hộ kinh doanh nhỏ, có tích hợp AI hỗ trợ nhằm tối ưu quy trình theo dõi và xử lý công việc hằng ngày.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Python'],
      link: 'https://github.com/HuyKa123az',
    },
    'project-2': {
      category: 'Hệ thống & Hạ tầng',
      title: 'Triển khai hạ tầng máy ảo & Giải pháp Backup dữ liệu',
      image: 'images/project-2.svg',
      imageAlt: 'Minh họa triển khai hạ tầng máy ảo và giải pháp sao lưu dữ liệu',
      description:
        'Xây dựng môi trường máy ảo (Virtual Machines) và thiết kế quy trình sao lưu, phục hồi dữ liệu an toàn cho hệ thống, đảm bảo tính sẵn sàng và khôi phục nhanh khi có sự cố.',
      technologies: ['Virtualization', 'Windows/Linux Server', 'Backup & Recovery'],
      link: 'https://github.com/HuyKa123az',
    },
  };

  // Các phần tử DOM
  const htmlEl = document.documentElement;
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const revealElements = document.querySelectorAll('.reveal');

  const themeToggleBtn = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('theme-icon-sun');
  const iconMoon = document.getElementById('theme-icon-moon');

  const avatarImage = document.getElementById('avatar-image');
  const avatarPlaceholder = document.getElementById('avatar-placeholder');
  const currentYearEl = document.getElementById('current-year');

  const typingTextEl = document.getElementById('typing-text');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalTechList = document.getElementById('modal-tech-list');
  const modalLink = document.getElementById('modal-link');
  const openModalBtns = document.querySelectorAll('.open-project-modal');

  const copyEmailBtn = document.getElementById('copy-email-btn');
  const downloadCvBtn = document.getElementById('download-cv-btn');
  const cvToast = document.getElementById('cv-toast');
  const scrollProgressEl = document.getElementById('scroll-progress');
  const techCards = document.querySelectorAll('.tech-card');
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');
  const formSuccess = document.getElementById('form-success');
  const backToTopBtn = document.getElementById('back-to-top');

  // -------------------------------------------------------
  // 1. Năm hiện tại ở Footer & Ảnh đại diện dự phòng
  // -------------------------------------------------------
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  if (avatarImage && avatarPlaceholder) {
    const showAvatarPlaceholder = () => {
      avatarImage.classList.add('hidden');
      avatarPlaceholder.classList.remove('hidden');
      avatarPlaceholder.classList.add('flex');
    };

    avatarImage.addEventListener('error', showAvatarPlaceholder);
    if (avatarImage.complete && avatarImage.naturalWidth === 0) {
      showAvatarPlaceholder();
    }
  }

  // -------------------------------------------------------
  // 2. Chuyển đổi giao diện Sáng / Tối (lưu bằng localStorage)
  // -------------------------------------------------------
  const applyTheme = (theme) => {
    const isLight = theme === 'light';
    htmlEl.setAttribute('data-theme', isLight ? 'light' : 'dark');

    if (iconSun && iconMoon) {
      iconSun.classList.toggle('hidden', !isLight);
      iconMoon.classList.toggle('hidden', isLight);
    }

    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        'aria-label',
        isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'
      );
      themeToggleBtn.setAttribute(
        'title',
        isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'
      );
    }
  };

  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme') || 'dark';
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('portfolio_theme', nextTheme);
      applyTheme(nextTheme);
    });
  }

  // -------------------------------------------------------
  // 3. Menu Mobile (Hamburger)
  // -------------------------------------------------------
  const toggleMobileMenu = (forceClose = false) => {
    if (!mobileMenu || !mobileMenuBtn || !menuIconOpen || !menuIconClose) return;
    const isHidden = mobileMenu.classList.contains('hidden');
    const shouldOpen = forceClose ? false : isHidden;

    mobileMenu.classList.toggle('hidden', !shouldOpen);
    menuIconOpen.classList.toggle('hidden', shouldOpen);
    menuIconClose.classList.toggle('hidden', !shouldOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(shouldOpen));
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  // -------------------------------------------------------
  // 4. Hiệu ứng gõ chữ tự động (Typing Effect) ở Hero
  // -------------------------------------------------------
  if (typingTextEl) {
    const phrases = [
      'Sinh viên ngành Công nghệ thông tin',
      'Phát triển ứng dụng Web & tích hợp AI',
      'Quản trị máy ảo & Hạ tầng hệ thống',
    ];
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      typingTextEl.textContent = phrases[0];
    } else {
      let phraseIndex = 0;
      let charIndex = 0;
      let isDeleting = false;

      const runTyping = () => {
        const currentPhrase = phrases[phraseIndex];
        typingTextEl.textContent = currentPhrase.slice(0, charIndex);

        let delay = isDeleting ? 40 : 75;

        if (!isDeleting && charIndex < currentPhrase.length) {
          charIndex += 1;
        } else if (!isDeleting && charIndex === currentPhrase.length) {
          isDeleting = true;
          delay = 1800;
        } else if (isDeleting && charIndex > 0) {
          charIndex -= 1;
        } else {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          delay = 400;
        }

        setTimeout(runTyping, delay);
      };

      runTyping();
    }
  }

  // -------------------------------------------------------
  // 5. Bộ lọc dự án (Project Filter: Tất cả / Web / Hệ thống)
  // -------------------------------------------------------
  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selectedFilter = btn.dataset.filter || 'all';

        filterBtns.forEach((item) => item.classList.remove('active'));
        btn.classList.add('active');

        projectCards.forEach((card) => {
          const category = card.dataset.category || '';
          const shouldShow = selectedFilter === 'all' || category === selectedFilter;
          card.classList.toggle('hidden', !shouldShow);

          if (shouldShow) {
            card.classList.remove('filter-enter');
            void card.offsetWidth;
            card.classList.add('filter-enter');
          }
        });
      });
    });
  }

  // -------------------------------------------------------
  // 6. Modal Popup xem chi tiết từng dự án
  // -------------------------------------------------------
  const openProjectModal = (projectId) => {
    const project = PROJECTS_DATA[projectId];
    if (!project || !projectModal) return;

    if (modalImage) {
      modalImage.src = project.image;
      modalImage.alt = project.imageAlt;
    }
    if (modalCategory) modalCategory.textContent = project.category;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDescription) modalDescription.textContent = project.description;
    if (modalLink) modalLink.href = project.link;

    if (modalTechList) {
      modalTechList.innerHTML = '';
      project.technologies.forEach((tech) => {
        const badge = document.createElement('span');
        badge.className = 'theme-chip px-3 py-1 rounded-lg text-xs font-mono';
        badge.textContent = tech;
        modalTechList.appendChild(badge);
      });
    }

    projectModal.classList.remove('hidden');
    projectModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.add('hidden');
    projectModal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.dataset.projectId;
      if (projectId) openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectModal && !projectModal.classList.contains('hidden')) {
      closeProjectModal();
    }
  });

  // -------------------------------------------------------
  // 7. Form liên hệ & Kiểm tra dữ liệu (Validate JS)
  // -------------------------------------------------------
  const setFieldError = (inputEl, errorEl, message) => {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.classList.add('is-invalid');
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    } else {
      inputEl.classList.remove('is-invalid');
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  };

  const validateName = () => {
    if (!nameInput) return false;
    const value = nameInput.value.trim();
    if (!value) {
      setFieldError(nameInput, errorName, 'Vui lòng nhập họ tên của bạn.');
      return false;
    }
    setFieldError(nameInput, errorName, '');
    return true;
  };

  const validateEmail = () => {
    if (!emailInput) return false;
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value) {
      setFieldError(emailInput, errorEmail, 'Vui lòng nhập địa chỉ email.');
      return false;
    }
    if (!emailPattern.test(value)) {
      setFieldError(emailInput, errorEmail, 'Địa chỉ email không đúng định dạng (ví dụ: ten@gmail.com).');
      return false;
    }
    setFieldError(emailInput, errorEmail, '');
    return true;
  };

  const validateMessage = () => {
    if (!messageInput) return false;
    const value = messageInput.value.trim();
    if (!value) {
      setFieldError(messageInput, errorMessage, 'Vui lòng nhập lời nhắn trước khi gửi.');
      return false;
    }
    setFieldError(messageInput, errorMessage, '');
    return true;
  };

  if (nameInput) nameInput.addEventListener('input', validateName);
  if (emailInput) emailInput.addEventListener('input', validateEmail);
  if (messageInput) messageInput.addEventListener('input', validateMessage);

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formSuccess) formSuccess.classList.add('hidden');

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (isNameValid && isEmailValid && isMessageValid) {
        if (formSuccess) {
          formSuccess.classList.remove('hidden');
        }
        contactForm.reset();
        setFieldError(nameInput, errorName, '');
        setFieldError(emailInput, errorEmail, '');
        setFieldError(messageInput, errorMessage, '');
      }
    });
  }

  // Nút Tải CV (hiện thông báo Toast)
  if (downloadCvBtn && cvToast) {
    let toastTimer = null;
    downloadCvBtn.addEventListener('click', () => {
      cvToast.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        cvToast.classList.remove('show');
      }, 2800);
    });
  }

  // Nút sao chép nhanh Email
  if (copyEmailBtn) {
    let resetTimer = null;
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || '';
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Đã sao chép!';
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyEmailBtn.textContent = 'Sao chép';
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // -------------------------------------------------------
  // 8. Hiệu ứng cuộn: Thanh tiến trình, Navbar, Active Nav, Reveal & Back to Top
  // -------------------------------------------------------
  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('show', scrollY > 360);
    }
    if (scrollProgressEl) {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? Math.min(scrollY / scrollableHeight, 1) : 0;
      scrollProgressEl.style.transform = `scaleX(${progress})`;
    }
  };

  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Hiệu ứng ánh sáng di chuyển theo trỏ chuột trên các thẻ .tech-card
  techCards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (sections.length > 0 && navLinks.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  if (revealElements.length > 0) {
    // Tạo độ trễ nối tiếp (stagger) cho các phần tử trong cùng một section
    sections.forEach((section) => {
      const sectionReveals = section.querySelectorAll('.reveal');
      sectionReveals.forEach((el, index) => {
        const delayMs = Math.min(index * 90, 360);
        el.style.transitionDelay = `${delayMs}ms`;
      });
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            target.classList.add('is-visible');
            target.addEventListener(
              'transitionend',
              () => {
                target.style.transitionDelay = '0ms';
              },
              { once: true }
            );
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }
});
