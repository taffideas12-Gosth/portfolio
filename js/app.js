(() => {
  const P = window.PROFILE;
  const SKILLS = window.SKILLS;
  const S = window.UISound;
  const $ = (s, el = document) => el.querySelector(s);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const esc = (str = "") => String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const imgPath = (name) => {
    if (name.startsWith("media/")) return name;
    const folder = /^(ipc|fineo|mwiza-(collection|polaroid|promo|septembre)|bhetegnoa-(panel|info))/.test(name) ? "cm" : "design";
    return `media/${folder}/${name}.webp`;
  };

  const WA_SVG = '<svg class="wa" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.37 9.37 0 0 1 9.42 9.44c0 5.2-4.23 9.43-9.43 9.43m8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.8.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.3l5.72-1.5a11.3 11.3 0 0 0 5.72 1.46h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02"/></svg>';

  const ICONS = {
    community: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/><circle cx="12" cy="12" r="2.5"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 7.6 7.6"/><circle cx="11" cy="11" r="2"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/><path d="M9.5 15l1.5-6h2l1.5 6M10 13h4"/></svg>',
  };

  /* ---------- Contenu fixe ---------- */
  $("#firstName").textContent = P.first;
  $("#lastName").textContent = P.last;
  $("#pitch").textContent = P.pitch;
  $("#heroPhoto").src = P.photo;
  $("#year").textContent = new Date().getFullYear();
  $("#location").textContent = "📍 " + P.location;

  const roles = P.roles.map((r) => `<span>${esc(r)}</span>`).join("");
  $("#marquee").innerHTML = roles + roles;

  $("#stats").innerHTML = P.stats
    .map((s) => `<div class="stat reveal"><b data-count="${s.value}" data-suffix="${esc(s.suffix)}">0${esc(s.suffix)}</b><span>${esc(s.label)}</span></div>`)
    .join("");


  const wa = P.phones[0].tel.replace("+", "");
  $("#contactActions").innerHTML = `
    <a class="btn" href="mailto:${P.email}" data-sound>✉️ ${esc(P.email)}</a>
    <button class="btn btn--ghost" id="copyMail" data-sound>Copier l'e-mail</button>
    <a class="btn btn--ghost" href="https://wa.me/${wa}" target="_blank" rel="noopener" data-sound>${WA_SVG} WhatsApp</a>
    ${P.phones.map((p) => `<a class="btn btn--ghost" href="tel:${p.tel}" data-sound>📞 ${esc(p.label)}</a>`).join("")}`;
  $("#copyMail").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(P.email);
      toast("Adresse e-mail copiée");
    } catch {
      window.location.href = `mailto:${P.email}`;
    }
  });

  function toast(msg) {
    let t = $(".copy-toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "copy-toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("is-on"), 1800);
  }

  /* ---------- Boutons compétences ---------- */
  const countOf = (sk) => sk.blocks.reduce((n, b) => n + (b.type === "clients" ? b.items.reduce((m, c) => m + c.images.length, 0) : b.items.length), 0);
  const unitOf = (sk) => {
    const types = new Set(sk.blocks.map((b) => b.type));
    if (types.size > 1) return "créations";
    return types.has("projects") ? "projets" : types.has("videos") ? "vidéos" : "créations";
  };

  $("#skills").innerHTML = SKILLS.map(
    (sk, i) => `
    <button class="skill reveal" data-skill="${sk.id}" style="transition-delay:${(i % 3) * 80}ms">
      <div class="skill__top">
        <span><span class="skill__num">0${i + 1}</span><span class="skill__count">${countOf(sk)} ${unitOf(sk)}</span></span>
        <span class="skill__icon">${ICONS[sk.icon]}</span>
      </div>
      <div>
        <h3 class="skill__title">${esc(sk.title)}</h3>
        <p class="skill__tag">${esc(sk.tagline)}</p>
        <span class="skill__go">Voir mes créations <i>→</i></span>
      </div>
    </button>`
  ).join("");

  document.querySelectorAll(".skill").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      btn.style.setProperty("--mx", `${x}px`);
      btn.style.setProperty("--my", `${y}px`);
      if (finePointer && !reduced) {
        btn.style.setProperty("--ry", `${((x / r.width) - 0.5) * 8}deg`);
        btn.style.setProperty("--rx", `${(0.5 - y / r.height) * 8}deg`);
      }
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.setProperty("--rx", "0deg");
      btn.style.setProperty("--ry", "0deg");
    });
    btn.addEventListener("mouseenter", () => S.hover());
    btn.addEventListener("click", (e) => openPanel(btn.dataset.skill, e));
  });

  /* ---------- Panneau ---------- */
  const panel = $("#panel");
  const panelContent = $("#panelContent");
  let currentSkill = null;
  let lastFocus = null;
  let viewerList = [];

  function renderBlock(b) {
    let html = `<div class="p-block stagger"><h3 class="p-block__title">${esc(b.title)}</h3>`;
    if (b.type === "gallery") {
      html += `<div class="gallery${b.compact ? " gallery--compact" : ""}">${b.items
        .map((it) => `<button class="tile" data-view="${viewerList.push({ kind: "img", src: imgPath(it.src), title: it.title }) - 1}"><img src="${imgPath(it.src)}" alt="${esc(it.title)}" loading="lazy" /><span class="tile__cap">${esc(it.title)}</span></button>`)
        .join("")}</div>`;
    }
    if (b.type === "clients") {
      html += `<div class="clients">${b.items
        .map(
          (c) => `<article class="client"><div class="client__head"><h4>${esc(c.name)}</h4><p>${esc(c.desc)}</p></div><div class="strip">${c.images
            .map((n) => `<button class="tile" data-view="${viewerList.push({ kind: "img", src: imgPath(n), title: c.name }) - 1}"><img src="${imgPath(n)}" alt="${esc(c.name)}" loading="lazy" /></button>`)
            .join("")}</div></article>`
        )
        .join("")}</div>`;
    }
    if (b.type === "videos") {
      const allVertical = b.items.every((v) => v.vertical);
      html += `<div class="videos ${allVertical ? "videos--vertical" : ""}">${b.items
        .map((v) => {
          const idx = viewerList.push({ kind: v.embed ? "embed" : "video", src: v.embed || v.src, title: v.title, client: v.client, vertical: v.vertical }) - 1;
          const cover = v.poster || v.thumb;
          return `<button class="vcard ${v.vertical && allVertical ? "vcard--vertical" : ""}" data-view="${idx}">
            <span class="vcard__ph"></span>
            ${cover ? `<img src="${cover}" alt="" loading="lazy" onerror="this.remove()" />` : ""}
            ${v.src && !v.embed ? `<video src="${v.src}" muted loop playsinline preload="none" data-preview></video>` : ""}
            <span class="vcard__shade"></span><span class="vcard__play"></span>
            <span class="vcard__meta"><small>${esc(v.client || "")}</small><strong>${esc(v.title)}</strong></span>
          </button>`;
        })
        .join("")}</div>`;
    }
    if (b.type === "projects") {
      html += `<div class="projects">${b.items
        .map(
          (p) => `<article class="project">
            <div class="project__screen${p.image ? " project__screen--shot" : ""}${p.light ? " project__screen--light" : ""}">${p.image ? `<img src="${p.image}" alt="${esc(p.name)}" loading="lazy" />` : p.logo ? `<img src="${p.logo}" alt="${esc(p.name)}" />` : `<span>${esc(p.screen || p.name.split(" ")[0])}</span>`}</div>
            <div class="project__body">
              <small>${esc(p.kind)}</small><h4>${esc(p.name)}</h4><p>${esc(p.desc)}</p>
              <ul class="project__tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
              ${p.url ? `<a class="btn btn--small project__link" href="${p.url}" target="_blank" rel="noopener" data-sound>Voir le site <span class="arrow">↗</span></a>` : ""}
            </div></article>`
        )
        .join("")}</div>`;
    }
    return html + "</div>";
  }

  function renderPanel(sk) {
    viewerList = [];
    const i = SKILLS.indexOf(sk);
    const prev = SKILLS[(i - 1 + SKILLS.length) % SKILLS.length];
    const next = SKILLS[(i + 1) % SKILLS.length];
    panelContent.innerHTML = `
      <div class="p-head stagger">
        <span class="skill__icon">${ICONS[sk.icon]}</span>
        <div><p class="eyebrow">Compétence 0${i + 1} / 0${SKILLS.length}</p><h2 class="p-title" id="panelTitle">${esc(sk.title)}</h2><p class="p-tag">${esc(sk.tagline)}</p></div>
      </div>
      <p class="p-intro stagger">${esc(sk.intro)}</p>
      <ul class="p-points stagger">${sk.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      ${sk.blocks.map(renderBlock).join("")}
      <div class="p-cta stagger"><h3>Besoin d'un ${esc(sk.title.toLowerCase())}&nbsp;?</h3><a class="btn" href="#contact" data-close data-sound>Me contacter <span class="arrow">→</span></a></div>
      <div class="p-nav stagger">
        <button class="btn btn--ghost" data-goto="${prev.id}" data-sound>← ${esc(prev.title)}</button>
        <button class="btn btn--ghost" data-goto="${next.id}" data-sound>${esc(next.title)} →</button>
      </div>`;
    panelContent.querySelectorAll(".stagger").forEach((el, k) => (el.style.transitionDelay = `${0.25 + Math.min(k, 6) * 0.08}s`));
    $("#panelScroll").scrollTop = 0;

    // Aperçu muet des vidéos au survol
    panelContent.querySelectorAll(".vcard video[data-preview]").forEach((v) => {
      const card = v.closest(".vcard");
      card.addEventListener("mouseenter", () => { v.play().catch(() => {}); });
      card.addEventListener("mouseleave", () => { v.pause(); });
    });
    bindSounds(panelContent);
  }

  function renderCV() {
    viewerList = [];
    const wa = P.phones[0].tel.replace("+", "");
    panelContent.innerHTML = `
      <div class="cv">
        <header class="cv-head stagger">
          <img class="cv-photo" src="${P.photoFull}" alt="Yannick-Messayèm Salamy" />
          <div>
            <p class="eyebrow">Curriculum vitæ</p>
            <h2 class="p-title" id="panelTitle">${esc(P.first)}<br /><span class="blue">${esc(P.last)}</span></h2>
            <p class="p-tag">${P.roles.map(esc).join(" · ")}</p>
            <ul class="cv-contact">
              <li><a href="mailto:${P.email}">✉️ ${esc(P.email)}</a></li>
              ${P.phones.map((p) => `<li><a href="tel:${p.tel}">📞 ${esc(p.label)}</a></li>`).join("")}
              <li>📍 ${esc(P.location)}</li>
            </ul>
            <div class="cv-actions">
              <button class="btn" data-print data-sound>⬇️ Télécharger / imprimer</button>
              <a class="btn btn--ghost" href="https://wa.me/${wa}" target="_blank" rel="noopener" data-sound>${WA_SVG} WhatsApp</a>
            </div>
          </div>
        </header>

        <section class="cv-sec stagger">
          <h3 class="p-block__title">Profil</h3>
          <p class="p-intro cv-intro">${esc(P.pitch)}</p>
        </section>

        <div class="cv-grid">
          <section class="cv-sec stagger">
            <h3 class="p-block__title">Expérience</h3>
            <ol class="timeline">${window.TIMELINE.map((t) => `<li><span class="period">${esc(t.period)}</span><h3>${esc(t.role)} <span class="org">· ${esc(t.org)}</span></h3><p>${esc(t.text)}</p></li>`).join("")}</ol>
          </section>
          <aside class="career__side stagger">
            <div class="card"><h3>Formation</h3><ul class="edu">${window.EDUCATION.map((e) => `<li><b>${esc(e.year)}</b><span>${esc(e.title)}</span><em>${esc(e.org)}</em></li>`).join("")}</ul></div>
            <div class="card"><h3>Outils</h3><ul class="chips">${window.TOOLS.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
            <div class="card"><h3>Langues</h3>${window.LANGUAGES.map((l) => `<div class="lang"><span>${esc(l.name)}</span><span class="lang__bar"><i style="width:${l.value}%"></i></span><em>${esc(l.level)}</em></div>`).join("")}</div>
          </aside>
        </div>

        <section class="cv-sec stagger">
          <h3 class="p-block__title">Compétences</h3>
          <div class="cv-skills">${SKILLS.map((sk) => `<button class="cv-skill" data-goto="${sk.id}" data-sound><span class="skill__icon">${ICONS[sk.icon]}</span><strong>${esc(sk.title)}</strong><small>${sk.points.slice(0, 4).map(esc).join(" · ")}</small></button>`).join("")}</div>
        </section>
      </div>`;
    panelContent.querySelectorAll(".stagger").forEach((el, k) => (el.style.transitionDelay = `${0.25 + Math.min(k, 6) * 0.08}s`));
    $("#panelScroll").scrollTop = 0;
    bindSounds(panelContent);
  }

  function openPanel(id, evt) {
    const sk = id === "cv" ? "cv" : SKILLS.find((s) => s.id === id);
    if (!sk) return;
    currentSkill = sk;
    lastFocus = document.activeElement;
    const x = evt && evt.clientX ? evt.clientX : window.innerWidth / 2;
    const y = evt && evt.clientY ? evt.clientY : window.innerHeight / 2;
    panel.style.setProperty("--ox", `${x}px`);
    panel.style.setProperty("--oy", `${y}px`);
    if (sk === "cv") renderCV(); else renderPanel(sk);
    panel.hidden = false;
    document.body.classList.add("is-locked");
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add("is-open")));
    S.open();
    history.replaceState(null, "", `#${id}`);
    setTimeout(() => $("#panelClose").focus({ preventScroll: true }), 300);
  }

  function closePanel(silent) {
    if (panel.hidden) return;
    panel.classList.remove("is-open");
    if (!silent) S.close();
    document.body.classList.remove("is-locked");
    history.replaceState(null, "", "#competences");
    setTimeout(() => {
      panel.hidden = true;
      panelContent.innerHTML = "";
    }, reduced ? 0 : 800);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  $("#panelClose").addEventListener("click", () => closePanel());
  panelContent.addEventListener("click", (e) => {
    const view = e.target.closest("[data-view]");
    if (view) return openViewer(+view.dataset.view);
    const go = e.target.closest("[data-goto]");
    if (go) {
      S.open();
      currentSkill = SKILLS.find((s) => s.id === go.dataset.goto);
      panel.classList.remove("is-open");
      setTimeout(() => {
        renderPanel(currentSkill);
        history.replaceState(null, "", `#${currentSkill.id}`);
        panel.classList.add("is-open");
      }, reduced ? 0 : 350);
      return;
    }
    if (e.target.closest("[data-print]")) { window.print(); return; }
    if (e.target.closest("[data-close]")) {
      e.preventDefault();
      closePanel(true);
      setTimeout(() => $("#contact").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }), 400);
    }
  });

  document.querySelectorAll("[data-open-cv]").forEach((a) =>
    a.addEventListener("click", (e) => { e.preventDefault(); openPanel("cv", e); })
  );

  /* ---------- Visionneuse ---------- */
  const viewer = $("#viewer");
  const vMedia = $("#viewerMedia");
  let vIndex = 0;

  function showViewer() {
    const it = viewerList[vIndex];
    vMedia.innerHTML = "";
    if (it.kind === "img") {
      vMedia.innerHTML = `<img src="${it.src}" alt="${esc(it.title)}" />`;
    } else if (it.kind === "video") {
      vMedia.innerHTML = `<video src="${it.src}" controls autoplay playsinline></video>`;
    } else {
      vMedia.innerHTML = `<iframe src="${it.src}" allow="autoplay; fullscreen" allowfullscreen title="${esc(it.title)}"></iframe>`;
    }
    $("#viewerCaption").innerHTML = `<strong>${esc(it.title)}</strong>${it.client ? esc(it.client) : ""}`;
    const multi = viewerList.length > 1;
    $("#viewerPrev").hidden = !multi;
    $("#viewerNext").hidden = !multi;
  }
  function openViewer(i) {
    vIndex = i;
    showViewer();
    viewer.hidden = false;
    requestAnimationFrame(() => viewer.classList.add("is-open"));
    S.click();
    $("#viewerClose").focus({ preventScroll: true });
  }
  function closeViewer() {
    viewer.classList.remove("is-open");
    vMedia.innerHTML = "";
    setTimeout(() => (viewer.hidden = true), 300);
  }
  const step = (d) => {
    vIndex = (vIndex + d + viewerList.length) % viewerList.length;
    showViewer();
  };
  $("#viewerClose").addEventListener("click", closeViewer);
  $("#viewerPrev").addEventListener("click", () => step(-1));
  $("#viewerNext").addEventListener("click", () => step(1));
  viewer.addEventListener("click", (e) => { if (e.target === viewer || e.target === vMedia) closeViewer(); });

  document.addEventListener("keydown", (e) => {
    if (viewer.classList.contains("is-open")) {
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      return;
    }
    if (!panel.hidden && e.key === "Escape") closePanel();
  });

  /* ---------- Sons ---------- */
  function bindSounds(root) {
    root.querySelectorAll("[data-sound], .tile, .vcard").forEach((el) => {
      if (el._snd) return;
      el._snd = true;
      el.addEventListener("mouseenter", () => S.hover());
      el.addEventListener("click", () => { if (!el.matches(".skill, [data-goto], [data-view]")) S.click(); });
    });
  }
  bindSounds(document);

  const soundBtn = $("#soundToggle");
  const syncSound = () => soundBtn.setAttribute("aria-pressed", String(S.enabled));
  syncSound();
  soundBtn.addEventListener("click", () => { S.toggle(); syncSound(); });
  window.addEventListener("pointerdown", () => S.unlock(), { once: true });
  window.addEventListener("keydown", () => S.unlock(), { once: true });

  /* ---------- Curseur ---------- */
  const cursor = $("#cursor");
  if (finePointer && !reduced) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.toggle("is-active", !!e.target.closest("a, button"));
    });
    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    };
    loop();
  } else {
    cursor.remove();
  }

  /* ---------- Portrait 3D ---------- */
  const portrait = $("#portrait");
  if (finePointer && !reduced) {
    window.addEventListener("pointermove", (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      portrait.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });
  }

  /* ---------- Rôles tapés ---------- */
  const roleEl = $("#roleText");
  let ri = 0;
  function typeRole() {
    const word = P.roles[ri % P.roles.length];
    if (reduced) { roleEl.textContent = P.roles.join(" · "); return; }
    let i = 0;
    const typing = setInterval(() => {
      roleEl.textContent = word.slice(0, ++i);
      if (i === word.length) {
        clearInterval(typing);
        setTimeout(() => {
          const erasing = setInterval(() => {
            roleEl.textContent = word.slice(0, --i);
            if (i === 0) { clearInterval(erasing); ri++; typeRole(); }
          }, 35);
        }, 1600);
      }
    }, 70);
  }

  /* ---------- Apparitions et compteurs ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      en.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(en.target);
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  function countUp(el) {
    const end = +el.dataset.count;
    const suf = el.dataset.suffix;
    const t0 = performance.now();
    const dur = reduced ? 0 : 1400;
    const tick = (t) => {
      const p = dur ? Math.min(1, (t - t0) / dur) : 1;
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Navigation ---------- */
  const nav = $("#nav");
  window.addEventListener("scroll", () => nav.classList.toggle("is-scrolled", window.scrollY > 40), { passive: true });

  /* ---------- Intro ---------- */
  const loader = $("#loader");
  function finishIntro() {
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    setTimeout(() => loader.remove(), 1000);
    typeRole();
    const hash = location.hash.slice(1);
    if (hash === "cv" || SKILLS.some((s) => s.id === hash)) setTimeout(() => openPanel(hash), 500);
  }
  if (reduced) {
    finishIntro();
  } else {
    const t0 = performance.now();
    const dur = 1300;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const v = Math.round(100 * (1 - Math.pow(1 - p, 2)));
      $("#loaderCount").textContent = v;
      $("#loaderBar").style.width = v + "%";
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finishIntro, 150);
    };
    requestAnimationFrame(tick);
  }
})();
