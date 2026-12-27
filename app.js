(function () {
  const cfg = window.CLINIC_CONFIG || {};

  document.querySelectorAll("[data-brand]").forEach((el) => {
    el.textContent = cfg.brandName || "ДентаЛюкс";
  });
  document.querySelectorAll("[data-phone]").forEach((el) => {
    el.textContent = cfg.phoneDisplay || "+7 (495) 000-45-67";
    if (el.tagName === "A") el.href = cfg.phoneHref || "tel:+74950004567";
  });
  document.querySelectorAll("[data-address]").forEach((el) => {
    el.textContent = cfg.address || "";
  });
  document.querySelectorAll("[data-license]").forEach((el) => {
    el.textContent = cfg.licenseNumber || "";
  });
  document.querySelectorAll("[data-legal]").forEach((el) => {
    el.textContent = cfg.legalEntity || "";
  });

  // Scroll progress & header
  const progressBar = document.getElementById("scrollProgress");
  const header = document.getElementById("header");
  const headerWrap = document.getElementById("headerWrap");
  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (header) header.classList.toggle("is-scrolled", scrollTop > 20);
    if (headerWrap) headerWrap.classList.toggle("is-scrolled", scrollTop > 20);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Spotlight glow on dark cards
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".spotlight").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // Scroll reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Number(entry.target.dataset.delay || 0)}ms`;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Active nav link highlight
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav a[href^='#']");
  if (sections.length && navLinks.length) {
    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => secObs.observe(s));
  }

  // Animated counters
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const decimals = Number(el.dataset.decimals || 0);
        if (reduceMotion) {
          el.textContent =
            (decimals ? target.toFixed(decimals) : new Intl.NumberFormat("ru-RU").format(Math.round(target))) + suffix;
          counterObserver.unobserve(el);
          return;
        }
        const start = performance.now();
        function step(now) {
          const t = Math.min(1, (now - start) / 900);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = target * eased;
          el.textContent =
            (decimals ? val.toFixed(decimals) : new Intl.NumberFormat("ru-RU").format(Math.round(val))) + suffix;
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

  // Interactive Prices by category
  const priceData = {
    therapy: [
      { title: "Консультация + 3D-томография и план лечения", sub: "45 мин · полная диагностика всех зубов", price: "0 ₽" },
      { title: "Лечение кариеса под микроскопом Zeiss", sub: "60 мин · эстетическая реставрация Enamel", price: "от 8 900 ₽" },
      { title: "Лечение пульпита (эндодонтия под микроскопом)", sub: "90 мин · герметичная пломбировка каналов", price: "от 16 500 ₽" },
      { title: "Лечение во сне (седация Севоран / Пропофол)", sub: "Под контролем штатного анестезиолога", price: "от 12 000 ₽" }
    ],
    implants: [
      { title: "Имплантация Osstem (Южная Корея) «под ключ»", sub: "Имплант + работа хирурга + осмотры", price: "39 900 ₽" },
      { title: "Имплантация Straumann (Швейцария) «под ключ»", sub: "Пожизненная гарантия производителя", price: "68 000 ₽" },
      { title: "Коронка из диоксида циркония на имплант", sub: "Цифровое 3D-сканирование без слепков", price: "34 000 ₽" },
      { title: "Восстановление всех зубов All-on-4 за 1 день", sub: "Несъемный протез сразу в день операции", price: "от 215 000 ₽" }
    ],
    esthetics: [
      { title: "Керамические виниры E-max (1 зуб)", sub: "Толщина 0.3 мм · естественная прозрачность", price: "38 500 ₽" },
      { title: "Исправление прикуса элайнерами (прозрачные капы)", sub: "3D-прогноз улыбки до начала лечения", price: "от 145 000 ₽" },
      { title: "Керамическая вкладка / коронка E-max", sub: "Точное прилегание по цифровому скану", price: "32 000 ₽" }
    ],
    hygiene: [
      { title: "Профессиональная гигиена по протоколу GBT (AirFlow)", sub: "60 мин · швейцарский аппарат EMS, без боли", price: "7 500 ₽" },
      { title: "Отбеливание ZOOM 4 (до 8 тонов за 1 визит)", sub: "С реминерализацией эмали для снятия чувствительности", price: "29 900 ₽" },
      { title: "Детская гигиена + фторирование", sub: "40 мин · бережная адаптация без страха", price: "4 900 ₽" }
    ]
  };

  const priceList = document.getElementById("priceList");
  const serviceInput = document.getElementById("serviceInput");

  function selectService(title) {
    if (serviceInput) serviceInput.value = title;
    const orderEl = document.getElementById("order");
    if (orderEl) orderEl.scrollIntoView({ behavior: "smooth" });
  }

  function renderPrices(cat) {
    if (!priceList) return;
    const items = priceData[cat] || priceData.therapy;
    priceList.innerHTML = items
      .map(
        (item, i) => `
      <div class="price-row" style="animation-delay:${i * 55}ms">
        <div class="price-row__info">
          <strong>${item.title}</strong>
          <span>${item.sub}</span>
        </div>
        <div class="price-row__right">
          <span class="price-tag">${item.price}</span>
          <button type="button" class="btn btn--gold btn--sm" data-pick="${item.title.replace(/"/g, "&quot;")}">Записаться</button>
        </div>
      </div>`
      )
      .join("");

    priceList.querySelectorAll("[data-pick]").forEach((btn) => {
      btn.addEventListener("click", () => selectService(btn.dataset.pick));
    });
  }

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderPrices(btn.dataset.tab);
    });
  });
  renderPrices("therapy");

  document.querySelectorAll("[data-doc]").forEach((btn) => {
    btn.addEventListener("click", () => selectService(`Запись к врачу: ${btn.dataset.doc}`));
  });

  // FAQ accordion
  document.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach((i) => {
        i.classList.remove("is-open");
        const t = i.querySelector(".faq-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Toast & Form
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 5000);
  }

  const form = document.getElementById("orderForm");
  if (form) {
    const nameErr = document.getElementById("nameError");
    const phoneErr = document.getElementById("phoneError");

    function clearFieldError(input, errEl) {
      input.classList.remove("is-invalid");
      if (errEl) errEl.textContent = "";
    }

    form.name.addEventListener("input", () => clearFieldError(form.name, nameErr));
    form.phone.addEventListener("input", () => clearFieldError(form.phone, phoneErr));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const service = form.service.value.trim();
      const digits = phone.replace(/\D/g, "");

      let valid = true;
      if (name.length < 2) {
        form.name.classList.add("is-invalid");
        if (nameErr) nameErr.textContent = "Укажите имя (минимум 2 буквы).";
        valid = false;
      }
      if (digits.length < 10) {
        form.phone.classList.add("is-invalid");
        if (phoneErr) phoneErr.textContent = "Введите корректный номер, например +7 (999) 123-45-67.";
        valid = false;
      }
      if (!valid) {
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) {
          const targetEl = firstInvalid.closest(".field") || firstInvalid;
          const offset = (headerWrap ? headerWrap.offsetHeight : 76) + 24;
          const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
          firstInvalid.focus({ preventScroll: true });
        }
        return;
      }

      const text = [
        `Новая запись (${cfg.brandName || "ДентаЛюкс"})`,
        `Пациент: ${name || "Не указано"}`,
        `Телефон: ${phone}`,
        `Услуга: ${service || "Консультация + 3D-диагностика"}`
      ].join("\n");

      const btn = form.querySelector("button[type='submit']");
      const oldText = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Отправляем...";

      try {
        if (cfg.telegramBotToken && cfg.telegramChatId) {
          const res = await fetch(`https://api.telegram.org/bot${cfg.telegramBotToken}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: cfg.telegramChatId, text })
          });
          if (!res.ok) throw new Error("Telegram error");
          showToast("Запись получена! Администратор свяжется в течение 10 минут.");
        } else {
          showToast("Демо-режим: так срабатывает форма записи. На вашем сайте заявки будут приходить в Telegram или на почту.");
        }
        form.reset();
      } catch (err) {
        showToast("Ошибка отправки. Позвоните в клинику по номеру в шапке.");
      } finally {
        btn.disabled = false;
        btn.textContent = oldText;
      }
    });
  }
})();
