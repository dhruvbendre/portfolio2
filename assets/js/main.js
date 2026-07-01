(function () {
  "use strict";

  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const certificates = [
    {
      title: "Machine Learning Certificate",
      issuer: "",
      date: "",
      image: "assets/certificates/machine-learning.jpg",
      credential: "",
      verifyLink: ""
    },
    {
      title: "Power BI Certificate",
      issuer: "",
      date: "",
      image: "assets/certificates/power-bi.jpg",
      credential: "",
      verifyLink: ""
    },
    {
      title: "Data Analytics Certificate",
      issuer: "",
      date: "",
      image: "assets/certificates/data-analytics.jpg",
      credential: "",
      verifyLink: ""
    },
    {
      title: "SQL Certificate",
      issuer: "",
      date: "",
      image: "assets/certificates/sql.jpg",
      credential: "",
      verifyLink: ""
    },
    {
      title: "Python Certificate",
      issuer: "",
      date: "",
      image: "assets/certificates/python.jpg",
      credential: "",
      verifyLink: ""
    }
  ];

  body.classList.add("loading");

  const loader = document.querySelector(".loader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader?.classList.add("is-hidden");
      body.classList.remove("loading");
    }, 650);
  });

  let lenis;
  if (!reduceMotion && window.Lenis) {
    lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 0.88,
      touchMultiplier: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    gsap.to(".progress", {
      width: "100%",
      ease: "none",
      scrollTrigger: { scrub: 0.2, start: 0, end: "max" }
    });

    gsap.utils.toArray(".reveal").forEach((item, index) => {
      gsap.to(item, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: Math.min(index * 0.025, 0.18),
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 88%",
          once: true
        }
      });
    });

    gsap.to(".ambient__orb--one", {
      xPercent: 16,
      yPercent: 12,
      scrollTrigger: { scrub: 1.2 }
    });

    gsap.to(".ambient__orb--two", {
      xPercent: -12,
      yPercent: -14,
      scrollTrigger: { scrub: 1.2 }
    });

    gsap.to(".code-chip--one", { y: -26, x: 18, scrollTrigger: { trigger: ".hero", scrub: 1 } });
    gsap.to(".code-chip--two", { y: 24, x: -18, scrollTrigger: { trigger: ".hero", scrub: 1 } });
    gsap.to(".code-chip--three", { y: -18, x: 12, scrollTrigger: { trigger: ".hero", scrub: 1 } });
  } else {
    if (lenis) {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
    document.querySelectorAll(".reveal").forEach((item) => {
      item.style.opacity = "1";
      item.style.transform = "none";
    });
  }

  if (window.Typed) {
    new Typed("#typed-role", {
      strings: [
        "AI Engineer",
        "Data Scientist",
        "Data Analyst",
        "Machine Learning Engineer",
        "Power BI Developer",
        "Computer Vision Developer",
        "NLP Engineer",
        "Business Intelligence Developer"
      ],
      typeSpeed: 48,
      backSpeed: 28,
      backDelay: 1200,
      loop: true,
      smartBackspace: true
    });
  }

  if (!reduceMotion && window.VanillaTilt && window.innerWidth > 760) {
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
      max: 7,
      speed: 700,
      glare: true,
      "max-glare": 0.14,
      gyroscope: false
    });
  }

  function initCertificateShowcase() {
    const track = document.querySelector("[data-cert-track]");
    const lightbox = document.querySelector(".cert-lightbox");
    const panel = document.querySelector(".cert-lightbox__panel");
    if (!track || !lightbox || !panel) return;

    const image = lightbox.querySelector("img");
    const title = lightbox.querySelector("h3");
    const issuer = lightbox.querySelector("[data-cert-issuer]");
    const date = lightbox.querySelector("[data-cert-date]");
    const credential = lightbox.querySelector("[data-cert-credential]");
    const verify = lightbox.querySelector("[data-cert-verify]");
    const close = lightbox.querySelector(".cert-lightbox__close");

    const openCertificate = (certificate) => {
      image.src = certificate.image;
      image.alt = certificate.title;
      title.textContent = certificate.title;
      issuer.textContent = certificate.issuer;
      date.textContent = certificate.date;
      credential.textContent = certificate.credential ? `Credential ID: ${certificate.credential}` : "";
      verify.href = certificate.verifyLink || "#";
      verify.hidden = !certificate.verifyLink;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      body.style.overflow = "hidden";
    };

    const closeCertificate = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      body.style.overflow = "";
    };

    certificates.forEach((certificate, index) => {
      const card = document.createElement("article");
      card.className = "cert-card glass";
      card.dataset.tilt = "";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open ${certificate.title}`);
      card.innerHTML = `
        <img src="${certificate.image}" alt="${certificate.title}" loading="lazy" decoding="async">
        <div class="cert-card__meta">
          <h3>${certificate.title}</h3>
          ${certificate.issuer ? `<span>${certificate.issuer}</span>` : ""}
          ${certificate.date ? `<span>${certificate.date}</span>` : ""}
        </div>
      `;

      const img = card.querySelector("img");
      img.addEventListener("error", () => {
        card.remove();
      }, { once: true });

      card.addEventListener("click", () => openCertificate(certificate));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openCertificate(certificate);
        }
      });

      track.appendChild(card);

      if (window.gsap) {
        gsap.from(card, {
          opacity: 0,
          y: 28,
          scale: 0.96,
          duration: 0.7,
          delay: index * 0.06,
          ease: "power3.out",
          scrollTrigger: window.ScrollTrigger ? {
            trigger: track,
            start: "top 86%",
            once: true
          } : undefined
        });
      }
    });

    if (!reduceMotion && window.VanillaTilt && window.innerWidth > 760) {
      VanillaTilt.init(track.querySelectorAll(".cert-card"), {
        max: 6,
        speed: 700,
        glare: true,
        "max-glare": 0.12,
        gyroscope: false
      });
    }

    track.addEventListener("wheel", (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      track.scrollLeft += event.deltaY;
    }, { passive: false });

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    track.addEventListener("pointerdown", (event) => {
      isDown = true;
      startX = event.clientX;
      scrollLeft = track.scrollLeft;
      track.classList.add("is-dragging");
      track.setPointerCapture(event.pointerId);
    });

    track.addEventListener("pointermove", (event) => {
      if (!isDown) return;
      const walk = event.clientX - startX;
      track.scrollLeft = scrollLeft - walk;
    });

    const stopDrag = (event) => {
      isDown = false;
      track.classList.remove("is-dragging");
      if (track.hasPointerCapture?.(event.pointerId)) track.releasePointerCapture(event.pointerId);
    };

    track.addEventListener("pointerup", stopDrag);
    track.addEventListener("pointercancel", stopDrag);
    track.addEventListener("pointerleave", () => {
      isDown = false;
      track.classList.remove("is-dragging");
    });

    close?.addEventListener("click", closeCertificate);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeCertificate();
    });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) closeCertificate();
    });
  }

  initCertificateShowcase();

  const dot = document.querySelector(".cursor-dot");
  const glow = document.querySelector(".cursor-glow");
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let gx = mx;
  let gy = my;

  if (!reduceMotion && dot && glow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      mx = event.clientX;
      my = event.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      root.style.setProperty("--mouse-x", `${mx}px`);
      root.style.setProperty("--mouse-y", `${my}px`);
    }, { passive: true });

    const cursorLoop = () => {
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(cursorLoop);
    };
    cursorLoop();
  }

  document.querySelectorAll(".magnetic").forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      if (reduceMotion || window.innerWidth < 760) return;
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      item.style.transform = `translate3d(${x * 0.18}px, ${y * 0.18}px, 0)`;
    });
    item.addEventListener("pointerleave", () => {
      item.style.transform = "";
    });
  });

  const counters = document.querySelectorAll("[data-counter]");
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.counter || "0");
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const duration = 1200;

      const tick = (time) => {
        const progress = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => counterObserver.observe(counter));

  const rocket = document.querySelector(".rocket");
  window.addEventListener("scroll", () => {
    rocket?.classList.toggle("is-visible", window.scrollY > 700);
  }, { passive: true });

  rocket?.addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  const command = document.querySelector(".command");
  const commandInput = document.querySelector(".command input");
  const openCommand = () => {
    command?.classList.add("is-open");
    command?.setAttribute("aria-hidden", "false");
    setTimeout(() => commandInput?.focus(), 50);
  };
  const closeCommand = () => {
    command?.classList.remove("is-open");
    command?.setAttribute("aria-hidden", "true");
  };

  document.querySelector("[data-command-open]")?.addEventListener("click", openCommand);
  command?.addEventListener("click", (event) => {
    if (event.target === command) closeCommand();
  });
  command?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeCommand));

  window.addEventListener("keydown", (event) => {
    const isCommand = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
    if (isCommand) {
      event.preventDefault();
      openCommand();
    }
    if (event.key === "Escape") closeCommand();
  });

  const form = document.querySelector("form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    const original = button.textContent;
    button.textContent = "Message Queued";
    setTimeout(() => {
      button.textContent = original;
      form.reset();
    }, 1400);
  });

  function neuralCanvas() {
    const canvas = document.getElementById("neural-canvas");
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let nodes = [];

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * DPR;
      canvas.height = height * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const count = Math.min(90, Math.max(36, Math.floor(width / 18)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.8 + 0.7
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.strokeStyle = `rgba(239, 68, 68, ${0.12 * (1 - dist / 140)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = "rgba(248, 113, 113, 0.55)";
      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize, { passive: true });
  }

  neuralCanvas();
})();
