document.addEventListener("DOMContentLoaded", () => {
  const revealTargets = document.querySelectorAll(".reveal-on-scroll");

  if (!("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  const header = document.querySelector(".netflix-topbar");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const hero = document.querySelector(".hero");
  const video = document.querySelector(".hero__video");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  const audioBtn = document.getElementById("heroAudioBtn");
  const audioIcon = document.getElementById("heroAudioIcon");

  if (video) {
    video.muted = true;
  }

  if (video && audioBtn && audioIcon) {
    audioBtn.addEventListener("click", () => {
      video.muted = !video.muted;
      audioIcon.className = video.muted ? "bi bi-volume-mute" : "bi bi-volume-up";
    });
  }

  if (hero && video && !prefersReducedMotion && !isMobile && "IntersectionObserver" in window) {
    const tryPlay = async () => {
      try {
        await video.play();
        hero.classList.add("is-playing");
      } catch {}
    };

    const heroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.setTimeout(tryPlay, 900);
            return;
          }
          hero.classList.remove("is-playing");
          try {
            video.pause();
          } catch {}
        });
      },
      { threshold: 0.35 }
    );

    heroObserver.observe(hero);
  }

  const shelves = document.querySelectorAll(".shelf-wrap");

  shelves.forEach((wrap) => {
    const track = wrap.querySelector(".shelf-track");
    const left = wrap.querySelector(".shelf-arrow--left");
    const right = wrap.querySelector(".shelf-arrow--right");
    if (!track || !left || !right) return;

    const scrollByChunk = (dir) => {
      const tile = track.querySelector(".tile");
      const tileW = tile ? tile.getBoundingClientRect().width : 240;
      const gap = parseFloat(getComputedStyle(track).gap || "10");
      const step = (tileW + gap) * 5;
      track.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    left.addEventListener("click", () => scrollByChunk(-1));
    right.addEventListener("click", () => scrollByChunk(1));
  });
});