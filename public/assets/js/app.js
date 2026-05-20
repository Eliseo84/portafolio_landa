const STORAGE_KEY = "secfolio-profile-v1";
let baseProfile = null;
let profile = null;

const fallbackProfile = {
  name: "Eliseo Landa",
  role: "Cybersecurity Specialist / Red Team Lead",
  location: "Mexico City / Remote LATAM",
  email: "eliseo.landa@secfolio.dev",
  bio: "9 anos operando en el frente de la ciberseguridad ofensiva y defensiva. Especialista en threat hunting, arquitecturas Zero Trust y respuesta a incidentes en LATAM.",
  stats: { projects: 34, certifications: 12, evidence: 18 },
  certifications: ["OSCP", "CEH", "CISSP", "ISO 27001", "NIST CSF"],
  experience: "Red Team Lead en simulaciones de adversario, hardening de infraestructura cloud y respuesta a incidentes.",
  academic: "Ingenieria en Sistemas Computacionales. Formacion continua en cloud security, respuesta a incidentes y gobierno de seguridad.",
  hardSkills: "Pentesting web, SIEM, threat hunting, Python, Linux, Burp Suite, Metasploit, Splunk, Wireshark.",
  softSkills: "Comunicacion ejecutiva, liderazgo tecnico, documentacion clara, pensamiento critico y priorizacion de riesgos.",
  companies: "Fintech LATAM, HealthSec Group, CloudBank, RetailShield, GovSec Lab.",
  courses: "Advanced Web Hacking, Cloud Security Operations, Malware Analysis Fundamentals, Incident Response Playbook.",
  categories: [
    { name: "Pentesting & Red Team", value: 11, color: "#00FFB4" },
    { name: "Threat Intelligence", value: 8, color: "#FF2D78" },
    { name: "Zero Trust Architecture", value: 7, color: "#7B2FFF" },
    { name: "Forensics & IR", value: 5, color: "#FF6B35" },
    { name: "Compliance ISO/NIST", value: 3, color: "#00CFFF" }
  ],
  technologies: [
    { name: "Kali Linux", value: 14, color: "#00FFB4" },
    { name: "Burp Suite", value: 12, color: "#9B6FFF" },
    { name: "Splunk", value: 10, color: "#FF6B35" },
    { name: "Python", value: 9, color: "#00CFFF" },
    { name: "AWS Security", value: 7, color: "#FF2D78" }
  ],
  skills: [
    { name: "Threat Hunting", level: 94 },
    { name: "Incident Response", level: 88 },
    { name: "Pentesting Web", level: 91 },
    { name: "Cloud Security", level: 82 },
    { name: "GRC", level: 76 },
    { name: "Executive Reporting", level: 84 }
  ],
  portfolio: [
    { title: "Red Team Simulation", category: "Pentesting", summary: "Reporte visual con cadena de ataque, evidencias, matriz MITRE ATT&CK y recomendaciones priorizadas.", status: "Verified" },
    { title: "SOC Threat Hunting Board", category: "Blue Team", summary: "Dashboard de detecciones, consultas SIEM, alertas y trazabilidad de incidentes.", status: "Live demo" },
    { title: "Zero Trust Migration", category: "Architecture", summary: "Roadmap de segmentacion, MFA, control de identidades y medicion de madurez.", status: "Case study" },
    { title: "Incident Response Playbook", category: "Forensics", summary: "Flujo operativo para contencion, erradicacion, recuperacion y lecciones aprendidas.", status: "Evidence pack" }
  ],
  news: [
    { category: "CRITICO - CVE-2026-2891", title: "Zero-day en OpenSSL afecta millones de servidores en produccion", source: "Threat Wire", time: "09:42 UTC", severity: "critical" },
    { category: "ALERTA GOV", title: "CISA emite directiva de hardening para infraestructura critica", source: "CISA.gov", time: "08:10 UTC", severity: "high" },
    { category: "THREAT INTEL", title: "APT41 despliega nueva tecnica de evasion en ataques a LATAM", source: "CrowdStrike", time: "Ayer", severity: "medium" }
  ]
};

async function loadProfile() {
  try {
    const response = await fetch("assets/data/profile.json");
    baseProfile = await response.json();
  } catch (error) {
    baseProfile = fallbackProfile;
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  profile = saved ? { ...baseProfile, ...JSON.parse(saved) } : baseProfile;
  renderApp();
}

function renderApp() {
  setText("[data-profile='name']", profile.name);
  setText("[data-profile='role']", profile.role);
  setText("[data-profile='bio']", profile.bio);
  setText("[data-stat='projects']", profile.stats.projects);
  setText("[data-stat='certifications']", profile.stats.certifications);
  setText("[data-stat='evidence']", profile.stats.evidence);
  setText("[data-total-projects]", `${profile.stats.projects} total`);

  renderCertifications();
  renderBars("[data-category-bars]", profile.categories);
  renderBars("[data-tech-bars]", profile.technologies);
  renderNews();
  renderPortfolio();
  renderSkills();
  hydrateEditor();
  bindSearch();
  bindEditor();
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
}

function renderCertifications() {
  document.querySelectorAll("[data-certifications]").forEach((container) => {
    container.innerHTML = profile.certifications.map((cert) => `<span>${escapeHtml(cert)}</span>`).join("");
  });
}

function renderBars(selector, items) {
  const max = Math.max(...items.map((item) => item.value), 1);
  document.querySelectorAll(selector).forEach((container) => {
    container.innerHTML = items.map((item) => {
      const width = Math.round((item.value / max) * 100);
      return `
        <div class="bar-row" data-search-item>
          <div class="bar-labels">
            <span>${escapeHtml(item.name)}</span>
            <b>${item.value}</b>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="--value:${width}%;--bar-color:${item.color};"></div>
          </div>
        </div>
      `;
    }).join("");
  });
}

function renderNews() {
  document.querySelectorAll("[data-news-feed]").forEach((container) => {
    container.innerHTML = profile.news.map((item) => `
      <article class="news-item" data-search-item>
        <div class="news-cat">${escapeHtml(item.category)}</div>
        <div>
          <div class="news-title">${escapeHtml(item.title)}</div>
          <div class="news-date">${escapeHtml(item.source)} Â· ${escapeHtml(item.time)}</div>
        </div>
        <span class="tag">${escapeHtml(item.severity)}</span>
      </article>
    `).join("");
  });
}

function renderPortfolio() {
  document.querySelectorAll("[data-portfolio]").forEach((container) => {
    container.innerHTML = profile.portfolio.map((item, index) => `
      <article class="portfolio-card" data-search-item>
        <div class="evidence-screen">0${index + 1}</div>
        <span class="tag">${escapeHtml(item.category)}</span>
        <h2>${escapeHtml(item.title)}</h2>
        <p>${escapeHtml(item.summary)}</p>
        <span class="tag">${escapeHtml(item.status)}</span>
      </article>
    `).join("");
  });
}

function renderSkills() {
  document.querySelectorAll("[data-skill-matrix]").forEach((container) => {
    container.innerHTML = profile.skills.map((skill) => `
      <article class="skill-card" data-search-item>
        <strong>${escapeHtml(skill.name)}</strong>
        <div class="bar-track">
          <div class="bar-fill" style="--value:${skill.level}%;--bar-color:var(--green);"></div>
        </div>
        <div class="bar-labels"><span>Level</span><b>${skill.level}%</b></div>
      </article>
    `).join("");
  });
}

function hydrateEditor() {
  const form = document.querySelector("[data-editor-form]");
  if (!form || form.dataset.ready === "true") return;

  const fields = ["name", "role", "location", "email", "bio", "experience", "academic", "hardSkills", "softSkills", "companies", "courses"];
  fields.forEach((field) => {
    if (form.elements[field]) {
      form.elements[field].value = profile[field] || "";
    }
  });

  if (form.elements.certifications) {
    form.elements.certifications.value = profile.certifications.join(", ");
  }

  form.dataset.ready = "true";
}

function bindEditor() {
  const form = document.querySelector("[data-editor-form]");
  if (!form || form.dataset.bound === "true") return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const nextProfile = {
      ...profile,
      name: data.get("name"),
      role: data.get("role"),
      location: data.get("location"),
      email: data.get("email"),
      bio: data.get("bio"),
      experience: data.get("experience"),
      academic: data.get("academic"),
      hardSkills: data.get("hardSkills"),
      softSkills: data.get("softSkills"),
      companies: data.get("companies"),
      courses: data.get("courses"),
      certifications: String(data.get("certifications") || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProfile));
    profile = nextProfile;
    const status = document.querySelector("[data-save-status]");
    if (status) status.textContent = `Cambios guardados localmente Â· ${new Date().toLocaleTimeString()}`;
    renderApp();
  });

  const reset = document.querySelector("[data-reset-profile]");
  if (reset) {
    reset.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      profile = baseProfile;
      form.dataset.ready = "false";
      hydrateEditor();
      const status = document.querySelector("[data-save-status]");
      if (status) status.textContent = "Datos demo restaurados.";
    });
  }

  form.dataset.bound = "true";
}

function bindSearch() {
  document.querySelectorAll("[data-smart-search]").forEach((input) => {
    if (input.dataset.bound === "true") return;
    input.addEventListener("input", () => {
      const query = input.value.trim().toLowerCase();
      document.querySelectorAll("[data-search-item], .quick-grid a, .editor-section").forEach((item) => {
        const matches = !query || item.textContent.toLowerCase().includes(query);
        item.classList.toggle("is-filtered-out", !matches);
      });
    });
    input.dataset.bound = "true";
  });
}

function simulateLiveNews() {
  const variants = [
    "Nueva regla YARA detecta variante de infostealer en endpoints corporativos",
    "Equipo SOC reduce falsos positivos con correlacion de identidad y red",
    "Hardening recomendado para buckets cloud expuestos publicamente"
  ];

  window.setInterval(() => {
    if (!profile || !document.querySelector("[data-news-feed]")) return;
    const next = {
      category: "LIVE INTEL",
      title: variants[Math.floor(Math.random() * variants.length)],
      source: "Secfolio Sensor",
      time: new Date().toLocaleTimeString(),
      severity: "info"
    };
    profile.news = [next, ...profile.news].slice(0, 5);
    renderNews();
  }, 12000);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

loadProfile();
simulateLiveNews();

