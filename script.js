// =========================================================
// PERSONAL PORTFOLIO - LÊ HÀ QUỐC HUY
// JavaScript thuần cho điều hướng, hiệu ứng cuộn & tương tác
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const revealElements = document.querySelectorAll('.reveal');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const avatarImage = document.getElementById('avatar-image');
  const avatarPlaceholder = document.getElementById('avatar-placeholder');
  const currentYearEl = document.getElementById('current-year');

  // 1. Cập nhật năm hiện tại ở Footer
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // 2. Xử lý dự phòng nếu ảnh đại diện không tải được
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

  // 3. Hiệu ứng Navbar khi cuộn trang
  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // 4. Đóng / mở Menu trên thiết bị di động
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

  // 5. Đánh dấu mục điều hướng tương ứng với section đang xem
  if (sections.length > 0 && navLinks.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');

          navLinks.forEach((link) => {
            const isMatch = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', isMatch);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // 6. Hiệu ứng xuất hiện mượt mà khi cuộn tới các khối nội dung
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // 7. Nút sao chép nhanh Email
  if (copyEmailBtn) {
    let resetTimer = null;

    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || '';
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Đã sao chép!';
        copyEmailBtn.classList.add('text-teal-300', 'border-teal-400/60');

        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyEmailBtn.textContent = 'Sao chép';
          copyEmailBtn.classList.remove('text-teal-300', 'border-teal-400/60');
        }, 2000);
      } catch {
        // Fallback nếu trình duyệt chặn clipboard API
        window.location.href = `mailto:${email}`;
      }
    });
  }
});
