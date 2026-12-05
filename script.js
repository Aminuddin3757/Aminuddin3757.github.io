"use strict";

/* =========================================================
   DATA — edit your content here (including 3 popup images per project)
   ========================================================= */
const projects = [
  {
    title: "EcoTap — Waste Reporting & Cleanup Platform",
    category: "Workshop 2 · AI · Full-stack",
    course: "Workshop 2 (BITU 3923) · UTeM · Team of 4",
    img: "w21.png",
    gallery: [
      "w21.png",
      "w22.png",
      "w23.png"
    ],
    icon: "♻️",
    color: "#14573a",
    year: 2026,
    summary: "Android app and agency portal with AI-powered waste categorisation, duplicate detection and task dispatch.",
    desc: "EcoTap connects citizens, verification officers and field cleanup teams on one platform, turning a photo of an environmental hazard into a tracked cleanup task.",
    highlights: [
      "Citizens submit geo-tagged photos of environmental hazards",
      "AI matching engine categorises reports and groups duplicates",
      "Officers verify reports and assign cleanup tasks",
      "Real-time progress tracking for field teams"
    ],
    flow: ["Citizen report", "AI categorise", "Officer verify", "Cleanup team"],
    tags: ["Flutter", "Spring Boot", "PHP / MySQL", "Python (scikit-learn)", "OpenStreetMap", "Firebase"]
  },
  {
    title: "SmartCampus Connect — Distributed Microservices",
    category: "Backend · Distributed systems",
    course: "Distributed Application Development (BITP 3123) · UTeM",
    img: "images/projects/smartcampus.jpg",
    icon: "🌐",
    color: "#1f6f5c",
    year: 2026,
    summary: "Five-service Spring Boot architecture integrating REST APIs, legacy SOAP web services and RabbitMQ.",
    desc: "A distributed campus platform that splits Student, Course, Library, Notification and Reporting into independent services behind one gateway.",
    highlights: [
      "Database-per-Service pattern behind a Spring Cloud API Gateway",
      "Event-driven notifications using RabbitMQ topic exchanges",
      "Fixed Java ExecutorService thread pool for concurrent work",
      "Contract-first SOAP Library Service alongside REST APIs"
    ],
    flow: ["API Gateway", "5 microservices", "RabbitMQ", "Notifications"],
    tags: ["Java Spring Boot", "REST API", "SOAP (Spring-WS)", "RabbitMQ", "MySQL", "API Gateway"]
  },
  {
    title: "Dormitory Management System (DMS)",
    category: "Workshop 1 · Desktop · Database",
    course: "Workshop 1 (BITU 2913) · UTeM",
    img: "dms.png",
    gallery: [
      "dms.png",
      "dms2.png",
      "dms3.png"
    ],
    icon: "🏢",
    color: "#2f5d3a",
    year: 2025,
    summary: "C++ and MySQL system automating student housing, appliance fees, inspections and reports.",
    desc: "A modular C++ application backed by MySQL with Student Resident, Dormitory Administrator and Reporting modules.",
    highlights: [
      "Real-time room slot assignment across Dorm Arif, Bestari and Cemerlang",
      "Calculates personal appliance surcharges and tracks key collection",
      "Assesses room inspection fines",
      "Exports occupancy reports to Excel"
    ],
    flow: ["Resident", "Administrator", "Reports"],
    tags: ["C++", "MySQL", "CRUD", "ERD & Data Dictionary", "Excel Export"]
  },
  {
    title: "Real-Time Flood Detection System Proposal",
    category: "IoT · Final Year Project",
    course: "ICT Department · PSMZA",
    img: "fyppoli.jpeg",
    gallery: [
      "fyppoli.jpeg",
      "fyppoli2.jpg",
      "fyppoli3.jpg"
    ],
    icon: "🌊",
    color: "#0f4d3a",
    year: 2024,
    summary: "IoT, edge-computing and GPS-based flood surveillance and early alert system for Kuala Terengganu.",
    desc: "A proposed real-time flood monitoring system that detects rising water and warns citizens and disaster agencies instantly.",
    highlights: [
      "Water-level and water-temperature sensors with GPS geolocation",
      "Computer-vision edge processing (NVIDIA Jetson Nano, Intel RealSense)",
      "Instant SMS, mobile app and social channel alerts",
      "Planned using the SDLC Waterfall model"
    ],
    flow: ["Sensors", "Edge AI", "Cloud", "SMS & app alerts"],
    tags: ["IoT Sensors", "Edge Computing", "GPS Tracking", "ThingSpeak", "SDLC Waterfall"]
  }
];

const skillCategories = [
  {
    title: "Languages & Frameworks",
    subtitle: "Core programming & web technologies",
    items: [
      { n: "Java", slug: "java" },
      { n: "Spring Boot", slug: "spring" },
      { n: "C++", slug: "cplusplus" },
      { n: "Python", slug: "python" },
      { n: "PHP", slug: "php" },
      { n: "JavaScript", slug: "javascript" },
      { n: "HTML5", slug: "html5" },
      { n: "CSS3", slug: "css3" }
    ]
  },
  {
    title: "Databases & Backend Services",
    subtitle: "Data storage, cloud & local server stacks",
    items: [
      { n: "MySQL", slug: "mysql" },
      { n: "Oracle", slug: "oracle" },
      { n: "Firebase", slug: "firebase" },
      { n: "XAMPP", url: "https://cdn.simpleicons.org/xampp/FB7A24" }
    ]
  },
  {
    title: "Tools & Creative Suite",
    subtitle: "Development, messaging & multimedia design",
    items: [
      { n: "Android Studio", slug: "androidstudio" },
      { n: "RabbitMQ", slug: "rabbitmq" },
      { n: "Git", slug: "git" },
      { n: "GitHub", slug: "github" },
      { n: "Adobe Photoshop", slug: "photoshop", variant: "plain" },
      { n: "Adobe Illustrator", slug: "illustrator", variant: "plain" },
      { n: "Canva", slug: "canva" },
      { n: "CapCut", url: "https://cdn.simpleicons.org/capcut/000000" }
    ]
  }
];

const soft = [
  {
    ic: "🤝",
    tag: "Leadership",
    t: "Teamwork & Leadership",
    d: "Led multimedia & technical committees (PRSP) and collaborated in 4-member engineering teams."
  },
  {
    ic: "🧩",
    tag: "Architecture",
    t: "System Architecture & Problem Solving",
    d: "Experienced breaking complex requirements into modular services, ERDs, and clean workflows."
  },
  {
    ic: "⏱️",
    tag: "Execution",
    t: "Time Management",
    d: "Delivered every milestone across diploma and degree coursework while maintaining a 3.75+ GPA."
  },
  {
    ic: "💡",
    tag: "Product & UI",
    t: "Vibe Coding & UI/UX Focus",
    d: "Combines rapid AI-assisted prototyping with manual verification and user-centered design."
  }
];

/* Put your PDF or JPG/PNG files inside sijil/, sijil2/, and poster/ */
const galleryItems = [
  {
    type: "certificate",
    title: "Introduction to Cybersecurity",
    org: "Cisco Networking Academy",
    year: 2023,
    file: "sijil/cisco.pdf",
    desc: "Completed Cisco Networking Academy certification covering cyber threats, network defense, and security fundamentals."
  },
  {
    type: "certificate",
    title: "Certificate 2025 (ZW204626)",
    org: "Organization PSMZA Certificate",
    year: 2024,
    file: "sijil2/ketuaexco.pdf",
    desc: "Head of Multimedia Exco, Peer Guidance Club (PRS), Politeknik Sultan Mizan Zainal Abidin."
  },
  {
    type: "certificate",
    title: "Certificate of Achievement (PolySkills 2023)",
    org: "Politeknik Sultan Mizan Zainal Abidin (PSMZA)",
    year: 2023,
    file: "sijil2/polyskil.pdf",
    desc: "PolySkills 2023 Skills Talent Search Program, Department of Information and Communication Technology (JTMK)."
  },
  {
    type: "certificate",
    title: "Certificate 2025",
    org: "PSMZA / Programme Certificate",
    year: 2025,
    file: "sijil2/certenglsih.pdf",
    desc: "Enhancing English Communication During Industrial Training Monitoring and Evaluation Workshop."
  },
  {
    type: "volunteer",
    title: "Flood Relief Mission Volunteer Kampung Pasir Raja",
    org: "PSMZA · PRSP",
    year: 2024,
    file: "sijil2/sukarelawan.pdf",
    desc: "Participated in post-flood cleanup, logistics, and community aid distribution at Kampung Pasir Raja."
  },
  {
    type: "volunteer",
    title: "Committee Member, Imarah Ramadhan 1444H Program",
    org: "PSMZA · PRSP",
    year: 2023,
    file: "sijil2/ajkpuasa.pdf",
    desc: "Served on the organizing committee for the campus Ramadhan outreach program in collaboration with PTPTN and the Student Representative Council (MPP)."
  },
  {
    type: "volunteer",
    title: "Food & Hospitality Committee Member, Mahabbah PSMZA 2024",
    org: "PSMZA · PRSP",
    year: 2024,
    file: "sijil2/ajkhidangan.pdf",
    desc: "Managed meal planning, food preparation logistics, and refreshment distribution for attendees during the campus-wide Mahabbah PSMZA 2024 event."
  },
  {
    type: "volunteer",
    title: "Sports & Recreation Committee Member, Student Clubs & Societies Carnival",
    org: "PSMZA · PRSP",
    year: 2024,
    file: "sijil2/jkriadah.pdf",
    desc: "Planned, coordinated, and supervised recreational games and sports activities for student clubs and associations during the campus-wide carnival at Pusat Sukan PSMZA."
  },
  {
    type: "poster",
    title: "Customer Feedback Survey 2025 Poster",
    org: "Poster Design · SUK Kelantan",
    year: 2025,
    file: "poster/1.png",
    desc: "Designed an informational campaign poster for the Kelantan State Government Administration (SUK Kelantan) to encourage public participation in the 2025 customer satisfaction survey during my internship."
  },
  {
    type: "poster",
    title: "Happy Deepavali 2023 Greeting Poster",
    org: "Poster Design · PRSP PSMZA",
    year: 2023,
    file: "poster/deepavali.jpg",
    desc: "Designed a festive social media greeting graphic for Pembimbing Rakan Siswa (PRSP) PSMZA to celebrate Deepavali 2023."
  },
  {
    type: "poster",
    title: "Salam Maal Hijrah 1445H Greeting Poster",
    org: "Poster Design · PRSP PSMZA",
    year: 2023,
    file: "poster/maal.jpg",
    desc: "Created a commemorative Islamic New Year (1 Muharram 1445H) poster for PRSP PSMZA's official social media platforms."
  }
];

const galleryTypes = {
  all:         { label: "All",           icon: "🖼️" },
  certificate: { label: "Certificates",  icon: "📜", badge: "Certificate" },
  volunteer:   { label: "Volunteering",  icon: "🤝", badge: "Volunteering" },
  poster:      { label: "Poster Design", icon: "🎨", badge: "Poster design" }
};

const roles = [
  "Software Development Student",
  "Vibe Coder",
  "Backend & Microservices Builder",
  "UI/UX Enthusiast"
];

/* =========================================================
   HELPERS
   ========================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const el = (tag, cls, html) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (html !== undefined) node.innerHTML = html;
  return node;
};

function toast(message) {
  let t = $(".toast");
  if (!t) {
    t = el("div", "toast");
    t.setAttribute("role", "status");
    document.body.append(t);
  }
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* =========================================================
   SCROLL NAVIGATION (scroll-spy + side dots)
   ========================================================= */
document.documentElement.classList.add("js");
const sections = $$(".view");

if (sections.length) {
  const dots = el("nav", "dots");
  dots.setAttribute("aria-label", "Section navigation");
  sections.forEach(s => {
    const label = s.id ? s.id[0].toUpperCase() + s.id.slice(1) : "Section";
    const a = el("a", "", `<span>${label}</span>`);
    a.href = "#" + s.id;
    a.setAttribute("aria-label", s.id);
    a.dataset.link = "";
    dots.append(a);
  });
  document.body.append(dots);
}

function setActive(id) {
  $$("[data-link]").forEach(a => {
    const on = a.getAttribute("href") === "#" + id;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}

const spy = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) setActive(e.target.id);
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach(s => spy.observe(s));

/* =========================================================
   TYPING EFFECT
   ========================================================= */
function typeRoles() {
  const target = $("#typed");
  if (!target || !roles.length) return;
  let r = 0, c = 0, deleting = false;
  (function tick() {
    const word = roles[r];
    c += deleting ? -1 : 1;
    target.textContent = word.slice(0, c);
    let delay = deleting ? 40 : 90;
    if (!deleting && c === word.length) {
      deleting = true;
      delay = 1400;
    } else if (deleting && c === 0) {
      deleting = false;
      r = (r + 1) % roles.length;
      delay = 300;
    }
    setTimeout(tick, delay);
  })();
}

/* =========================================================
   PROJECTS (FLIP Zoom-In / Zoom-Out Case-Study Modal + 3 Large Images)
   ========================================================= */
const flowPills = steps => steps.map(s => `<li>${s}</li>`).join("");

function renderProjects() {
  const grid = $("#projectGrid");
  if (!grid) return;
  grid.innerHTML = "";
  projects.forEach(p => {
    const thumbContent = p.img
      ? `<img src="${p.img}" alt="${p.title}" loading="lazy" onerror="this.replaceWith(document.createTextNode('${p.icon}'))">`
      : p.icon;

    const card = el(
      "button",
      "card project",
      `<div class="thumb" style="background:linear-gradient(135deg,${p.color},#060a08)">${thumbContent}</div>
       <div class="body">
         <span class="badge">${p.category} · ${p.year}</span>
         <h3>${p.title}</h3>
         <p class="project-sub">${p.summary}</p>
         <ol class="flow">${flowPills(p.flow)}</ol>
         <span class="cta">View case study →</span>
       </div>`
    );
    card.type = "button";
    card.addEventListener("click", () => openModal(p, card));
    grid.append(card);
  });
}

const modal = $("#modal");
const modalBox = modal ? $(".modal-box", modal) : null;
let lastFocus = null;
let activeCard = null;
let modalAnim = null;

function getCardTransform(card) {
  if (!card || !modalBox) return { transform: "scale(0.84)", opacity: 0 };
  const from = card.getBoundingClientRect();
  const to = modalBox.getBoundingClientRect();
  if (!from.width || !to.width) return { transform: "scale(0.84)", opacity: 0 };

  const dx = (from.left + from.width / 2) - (to.left + to.width / 2);
  const dy = (from.top + from.height / 2) - (to.top + to.height / 2);
  const sx = Math.max(0.25, from.width / to.width);
  const sy = Math.max(0.25, from.height / to.height);

  return {
    transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
    opacity: 0.25
  };
}

function renderModalGallery(p) {
  const galleryBox = $("#mGallery");
  if (!galleryBox) return;

  const imgs = Array.isArray(p.gallery) ? p.gallery.slice(0, 3) : [];
  if (!imgs.length) {
    galleryBox.innerHTML = "";
    galleryBox.hidden = true;
    return;
  }

  galleryBox.innerHTML = "";
  imgs.forEach((src, index) => {
    const slot = el("div", "modal-gallery-item");
    const img = el("img");
    img.src = src;
    img.alt = `${p.title} screenshot ${index + 1}`;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      slot.innerHTML = `<span class="modal-gallery-ph">Image ${index + 1}<br><small>${src}</small></span>`;
    });
    slot.append(img);
    galleryBox.append(slot);
  });
  galleryBox.hidden = false;
}

function openModal(p, cardEl) {
  if (!modal || !modalBox) return;
  if (modalAnim) {
    modalAnim.cancel();
    modalAnim = null;
  }
  lastFocus = cardEl || document.activeElement;
  activeCard = cardEl || null;

  $("#mCat").textContent = p.category;
  $("#mTitle").textContent = p.title;
  $("#mMeta").textContent = `${p.course} · ${p.year}`;
  $("#mDesc").textContent = p.desc;
  renderModalGallery(p);
  $("#mList").innerHTML = p.highlights.map(h => `<li>${h}</li>`).join("");
  $("#mFlow").innerHTML = flowPills(p.flow);
  $("#mTags").innerHTML = p.tags.map(t => `<span class="chip">${t}</span>`).join("");

  modalBox.scrollTop = 0;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  if (activeCard) activeCard.classList.add("is-open");

  const start = getCardTransform(activeCard);

  requestAnimationFrame(() => modal.classList.add("open"));

  modalAnim = modalBox.animate(
    [
      start,
      { transform: "translate(0px, 0px) scale(1, 1)", opacity: 1 }
    ],
    {
      duration: 380,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "both"
    }
  );
  modalAnim.onfinish = () => {
    modalAnim = null;
    $("#close")?.focus();
  };
}

function closeModal() {
  if (!modal || modal.hidden || !modalBox) return;
  if (modalAnim) {
    modalAnim.cancel();
    modalAnim = null;
  }

  modal.classList.remove("open");
  const end = getCardTransform(activeCard);

  modalAnim = modalBox.animate(
    [
      { transform: "translate(0px, 0px) scale(1, 1)", opacity: 1 },
      end
    ],
    {
      duration: 300,
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      fill: "both"
    }
  );

  modalAnim.onfinish = () => {
    modalAnim = null;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (activeCard) {
      activeCard.classList.remove("is-open");
      activeCard = null;
    }
    if (lastFocus) lastFocus.focus();
  };
}

if (modal) {
  $("#close")?.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* =========================================================
   GALLERY (supports both PDF certificates & JPG/PNG images)
   ========================================================= */
let galleryFilter = "all";
let galleryList = galleryItems;
let lbIndex = 0;
let lbLastFocus = null;

const isPdf = path => /\.pdf(\?.*)?$/i.test(path || "");

function mediaFor(item, alt, inLightbox = false) {
  const src = item.file || item.img || "";
  const wrap = el("div", "g-media");

  if (isPdf(src)) {
    const viewParams = inLightbox
      ? "#view=FitH"
      : "#toolbar=0&navpanes=0&scrollbar=0&view=FitH";
    if (inLightbox) {
      wrap.innerHTML = `<iframe src="${src}${viewParams}" title="${item.title}"></iframe>`;
    } else {
      wrap.innerHTML = `
        <div class="g-pdf">
          <iframe src="${src}${viewParams}" title="${item.title}" loading="lazy"></iframe>
          <span class="pdf-tag">PDF</span>
        </div>`;
    }
    return wrap;
  }

  const img = el("img");
  img.src = src;
  img.alt = alt || "";
  img.loading = "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => {
    wrap.innerHTML = `<div class="g-ph" role="img" aria-label="${item.title}"><span>${galleryTypes[item.type].icon}</span><small>Add file: ${src}</small></div>`;
  });
  wrap.append(img);
  return wrap;
}

function renderGalleryTabs() {
  const box = $("#galleryTabs");
  if (!box) return;
  box.innerHTML = "";
  Object.entries(galleryTypes).forEach(([key, t]) => {
    const count = key === "all"
      ? galleryItems.length
      : galleryItems.filter(i => i.type === key).length;
    const b = el(
      "button",
      "tab" + (key === galleryFilter ? " active" : ""),
      `${t.label} <small>${count}</small>`
    );
    b.type = "button";
    b.setAttribute("aria-pressed", String(key === galleryFilter));
    b.addEventListener("click", () => {
      galleryFilter = key;
      renderGalleryTabs();
      renderGallery();
    });
    box.append(b);
  });
}

function renderGallery() {
  const grid = $("#galleryGrid");
  if (!grid) return;
  galleryList = galleryFilter === "all"
    ? galleryItems
    : galleryItems.filter(i => i.type === galleryFilter);
  grid.innerHTML = "";
  galleryList.forEach((item, i) => {
    const card = el("button", "card g-item");
    card.type = "button";
    card.dataset.type = item.type;
    card.setAttribute("aria-label", `Open ${item.title}`);
    card.append(
      mediaFor(item, item.title, false),
      el(
        "div",
        "g-body",
        `<span class="badge">${galleryTypes[item.type].badge} · ${item.year}</span><h3>${item.title}</h3><p>${item.org}</p>`
      )
    );
    card.addEventListener("click", () => openLightbox(i));
    grid.append(card);
  });
}

const lightbox = $("#lightbox");

function showLightbox() {
  const item = galleryList[lbIndex];
  if (!item) return;
  const src = item.file || item.img || "";
  const media = mediaFor(item, item.title, true);
  $("#lbMedia").replaceChildren(...media.childNodes);
  $("#lbType").textContent = galleryTypes[item.type].badge;
  $("#lbTitle").textContent = item.title;
  $("#lbMeta").textContent = `${item.org} · ${item.year}`;
  $("#lbDesc").textContent = item.desc;
  $("#lbCount").textContent = `${lbIndex + 1} / ${galleryList.length}`;

  const openLink = $("#lbOpen");
  if (openLink) {
    if (src) {
      openLink.href = src;
      openLink.hidden = false;
    } else {
      openLink.hidden = true;
    }
  }
}

function openLightbox(i) {
  if (!lightbox) return;
  lbLastFocus = document.activeElement;
  lbIndex = i;
  showLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  $("#lbClose")?.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lbLastFocus) lbLastFocus.focus();
}

function stepLightbox(dir) {
  if (!galleryList.length) return;
  lbIndex = (lbIndex + dir + galleryList.length) % galleryList.length;
  showLightbox();
}

if (lightbox) {
  $("#lbClose")?.addEventListener("click", closeLightbox);
  $("#lbPrev")?.addEventListener("click", () => stepLightbox(-1));
  $("#lbNext")?.addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

/* =========================================================
   SKILLS & SOFT SKILLS
   ========================================================= */
const iconUrl = s =>
  s.url ||
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${s.slug}/${s.slug}-${s.variant || "original"}.svg`;

const skillsContainer = $("#skills");
if (skillsContainer) {
  skillsContainer.append(
    ...skillCategories.map(cat => {
      const group = el(
        "div",
        "skill-group",
        `<div class="skill-group-head">
           <h4>${cat.title}</h4>
           <span>${cat.subtitle}</span>
         </div>`
      );
      const grid = el("div", "skills-grid");
      grid.append(
        ...cat.items.map(s => {
          const tile = el(
            "div",
            "skill",
            `<span class="skill-ic"><img src="${iconUrl(s)}" alt="" loading="lazy"></span><span>${s.n}</span>`
          );
          $("img", tile).addEventListener("error", e => {
            e.target.parentElement.textContent = s.n.slice(0, 2).toUpperCase();
          });
          return tile;
        })
      );
      group.append(grid);
      return group;
    })
  );
}

const softContainer = $("#soft");
if (softContainer) {
  softContainer.append(
    ...soft.map(s =>
      el(
        "li",
        "",
        `<span class="ic">${s.ic}</span><div class="qual-body"><div class="qual-top"><strong>${s.t}</strong><span class="qual-tag">${s.tag}</span></div><small>${s.d}</small></div>`
      )
    )
  );
}

/* =========================================================
   AMBIENT MUSIC (Web Audio)
   ========================================================= */
const playBtn = $("#playBtn");
const bars = $("#bars");
let audio = null;

function startAudio() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);
  master.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 1.5);

  const chords = [
    [220, 277.2, 329.6],
    [196, 246.9, 293.7],
    [174.6, 220, 261.6],
    [196, 246.9, 329.6]
  ];
  const oscs = [0, 1, 2].map(() => {
    const o = ctx.createOscillator();
    o.type = "sine";
    o.connect(master);
    o.start();
    return o;
  });
  let i = 0;
  const step = () => {
    oscs.forEach((o, n) => o.frequency.setTargetAtTime(chords[i][n], ctx.currentTime, 0.8));
    i = (i + 1) % chords.length;
  };
  step();
  return { ctx, timer: setInterval(step, 3500) };
}

if (playBtn) {
  playBtn.addEventListener("click", () => {
    const playing = playBtn.getAttribute("aria-pressed") === "true";
    if (playing) {
      clearInterval(audio.timer);
      audio.ctx.close();
      audio = null;
    } else {
      audio = startAudio();
    }
    playBtn.setAttribute("aria-pressed", String(!playing));
    playBtn.setAttribute("aria-label", playing ? "Play ambient music" : "Pause ambient music");
    playBtn.textContent = playing ? "▶" : "❚❚";
    bars?.classList.toggle("on", !playing);
  });
}

/* =========================================================
   LOGO
   ========================================================= */
(function buildLogo() {
  const svg = $("#logo");
  const loop = $("#loop");
  const group = $("#keys");
  if (!svg || !loop || !group) return;

  const total = loop.getTotalLength();
  const LAP = 7, TAIL = 0.22;
  const symbols = ["⌂", "⇧", "▶", "\\", ".", "]", "⌥", "↖", "", "·", "↖", "⌘", "", "."];

  symbols.forEach((sym, i) => {
    const f = i / symbols.length;
    const pt = loop.getPointAtLength(f * total);
    const delay = (((f - TAIL) % 1 + 1) % 1) * LAP;
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "key");
    g.setAttribute("transform", `translate(${pt.x - 19},${pt.y - 19})`);
    g.innerHTML = `<rect width="38" height="38" rx="9" style="animation-delay:${delay.toFixed(2)}s"/>
      <text x="19" y="25" text-anchor="middle">${sym}</text>`;
    group.append(g);
  });

  new IntersectionObserver(([e]) => svg.classList.toggle("paused", !e.isIntersecting)).observe(svg);
})();

/* =========================================================
   CONTACT
   ========================================================= */
$("#copyMail")?.addEventListener("click", async () => {
  const mailLink = $(".link-main[href^='mailto:']");
  if (!mailLink) return;
  const email = mailLink.getAttribute("href").replace("mailto:", "");
  try {
    await navigator.clipboard.writeText(email);
    toast("Email copied to clipboard");
  } catch {
    toast("Press Ctrl+C to copy: " + email);
  }
});

$("#form")?.addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const fields = $$("input, textarea", form);
  let ok = true;
  fields.forEach(f => {
    const valid = f.value.trim() && f.checkValidity();
    f.classList.toggle("bad", !valid);
    if (!valid) ok = false;
  });
  const status = $("#status");
  if (!ok) {
    if (status) status.textContent = "Please complete all fields with valid information.";
    return;
  }

  const { name, email, msg } = Object.fromEntries(new FormData(form));
  const mailLink = $(".link-main[href^='mailto:']");
  const to = mailLink ? mailLink.getAttribute("href") : "mailto:";
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
  if (status) status.textContent = "Thank you! Opening your email app to send the message…";
  toast("Message ready to send");
  form.reset();
  setTimeout(() => {
    location.href = `${to}?subject=${subject}&body=${body}`;
  }, 700);
});

/* =========================================================
   STATIC AURORA + METEOR SKY
   ========================================================= */
(function buildSky() {
  const sky = el("div", "sky");
  sky.setAttribute("aria-hidden", "true");

  // Static Northern Lights Aurora & Stars (remains visible when motion is closed)
  sky.append(
    el("div", "aurora-glow"),
    el("div", "aurora-curtain"),
    el("div", "aurora-ribbon"),
    el("div", "stars")
  );

  // Animated Meteors
  const rand = (min, max) => min + Math.random() * (max - min);
  for (let i = 0; i < 10; i++) {
    const m = el("span", "meteor");
    m.style.left = rand(40, 120) + "%";
    m.style.top = rand(-15, 35) + "%";
    m.style.setProperty("--len", rand(110, 190).toFixed(0) + "px");
    m.style.setProperty("--dur", rand(6, 12).toFixed(1) + "s");
    m.style.setProperty("--delay", (-rand(0, 12)).toFixed(1) + "s");
    sky.append(m);
  }
  document.body.prepend(sky);

  const btn = $("#motionBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      const off = document.documentElement.classList.toggle("no-motion");
      btn.setAttribute("aria-pressed", String(!off));
      btn.setAttribute("aria-label", off ? "Turn background motion on" : "Turn background motion off");
      btn.textContent = off ? "✦ Motion: Off" : "✦ Motion: On";
    });
  }
})();

/* =========================================================
   EDUCATION ACCORDION (exclusive: opening one closes others)
   ========================================================= */
const eduCards = $$(".edu-card");
eduCards.forEach(card => {
  const toggle = () => {
    const willOpen = card.getAttribute("aria-expanded") !== "true";
    eduCards.forEach(other => {
      other.setAttribute("aria-expanded", "false");
      const body = $(".edu-body", other);
      if (body) body.hidden = true;
    });
    if (willOpen) {
      card.setAttribute("aria-expanded", "true");
      const body = $(".edu-body", card);
      if (body) body.hidden = false;
    }
  };

  card.addEventListener("click", toggle);
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
});

/* =========================================================
   CUSTOM THEME CURSOR WITH AFFORDANCE STATES
   ========================================================= */
(function initCustomCursor() {
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!isFinePointer) return;

  const dot = el("div", "custom-cursor-dot");
  const ring = el("div", "custom-cursor-ring", `<span class="custom-cursor-label"></span>`);
  const label = $(".custom-cursor-label", ring);

  dot.setAttribute("aria-hidden", "true");
  ring.setAttribute("aria-hidden", "true");
  document.body.append(dot, ring);
  document.body.classList.add("has-custom-cursor");

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  window.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

    if (!document.body.classList.contains("cursor-visible")) {
      ringX = mouseX;
      ringY = mouseY;
      document.body.classList.add("cursor-visible");
    }

    const target = e.target;
    const isTextInput = target.closest("input, textarea, [contenteditable='true']");
    const actionEl = target.closest(".project, .g-item, .edu-card");
    const interactiveEl = target.closest("a, button, [role='button'], .skill, .ach-item, .qual li, .link-card");

    document.body.classList.toggle("cursor-text", Boolean(isTextInput));

    if (!isTextInput && actionEl) {
      document.body.classList.add("cursor-action");
      document.body.classList.remove("cursor-hover");
      if (label) {
        if (actionEl.classList.contains("project")) label.textContent = "Case";
        else if (actionEl.classList.contains("g-item")) label.textContent = "View";
        else label.textContent = actionEl.getAttribute("aria-expanded") === "true" ? "Close" : "Read";
      }
    } else if (!isTextInput && interactiveEl) {
      document.body.classList.add("cursor-hover");
      document.body.classList.remove("cursor-action");
    } else {
      document.body.classList.remove("cursor-hover", "cursor-action");
    }
  }, { passive: true });

  window.addEventListener("mousedown", () => document.body.classList.add("cursor-down"));
  window.addEventListener("mouseup", () => document.body.classList.remove("cursor-down"));
  document.addEventListener("mouseleave", () => document.body.classList.remove("cursor-visible"));
  document.addEventListener("mouseenter", () => document.body.classList.add("cursor-visible"));

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
    requestAnimationFrame(animateRing);
  })();
})();

/* =========================================================
   INIT
   ========================================================= */
renderProjects();
renderGalleryTabs();
renderGallery();
typeRoles();
setActive("home");