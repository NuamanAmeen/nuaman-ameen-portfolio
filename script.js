document.addEventListener("DOMContentLoaded", () => {
  // Update footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Scroll progress bar & active navigation highlight
  const progressBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav a"));
  const sections = navLinks
    .map((link) => {
      const targetId = link.getAttribute("href");
      return targetId ? document.querySelector(targetId) : null;
    })
    .filter(Boolean);

  const updateScrollUI = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
    }

    const offset = window.scrollY + 140;
    let activeIndex = 0;
    sections.forEach((sec, idx) => {
      if (sec.offsetTop <= offset) {
        activeIndex = idx;
      }
    });

    navLinks.forEach((link, idx) => {
      link.classList.toggle("active", idx === activeIndex);
    });
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Mobile drawer toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((anchor) => {
      anchor.addEventListener("click", closeDrawer);
    });
  }

  // Certificate provider filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const certCards = document.querySelectorAll(".cert-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-selected", String(isCurrent));
      });

      certCards.forEach((card) => {
        const provider = card.dataset.provider;
        card.hidden = filter !== "all" && provider !== filter;
      });
    });
  });

  // Share & Copy Link Actions (for LinkedIn & College Sharing)
  const toastEl = document.getElementById("toast");
  let toastTimeout;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  };

  const handleShareOrCopy = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: "Nuaman Ameen — Cardiac Care & MBA Portfolio",
      text: "View Nuaman Ameen's portfolio: cardiac care internship experience & MBA profile.",
      url: shareUrl,
    };

    if (navigator.share && shareUrl.startsWith("http")) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fall back to clipboard copy if dismissed or unsupported
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Portfolio link copied! Ready to paste on LinkedIn.");
        return;
      } catch {
        // Fallback below
      }
    }

    showToast("Publish this folder online to share a live URL on LinkedIn.");
  };

  const shareBtn = document.getElementById("shareBtn");
  const copyBtn = document.getElementById("copyPortfolioBtn");

  if (shareBtn) shareBtn.addEventListener("click", handleShareOrCopy);
  if (copyBtn) copyBtn.addEventListener("click", handleShareOrCopy);

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
});
