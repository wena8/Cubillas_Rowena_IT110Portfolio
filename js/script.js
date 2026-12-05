
"use strict";

/* ===== 1. HELPERS ===== */
const get = id => document.getElementById(id);

// Makes text safe to display in HTML
function clean(value = "") {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// Creates a link that opens in a new tab
function externalLink(url, content, className = "") {
    return `<a href="${clean(url)}" class="${className}" target="_blank" rel="noopener noreferrer">${content}</a>`;
}

function icon(shapes) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`;
}

const CAP_ICON = icon('<path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3.5 2.5 8.5 2.5 12 0v-5"/><path d="M22 10v6"/>');
const EMAIL_ICON = icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>');
const LINK_ICON = icon('<path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>');

/* ===== 2. RENDER FUNCTIONS ===== */

function renderHero(info) {
    document.title = `${info.name} | Portfolio`;
    get("logo").textContent = info.name;
    document.querySelector('meta[name="description"]').content = `${info.name} - ${info.title} Portfolio`;

    get("hero-text").innerHTML = `
        <p class="hero-greeting">Hello, I'm</p>
        <h1>${clean(info.name)}</h1>
        <p class="hero-title">${clean(info.title)}</p>
        <p>${clean(info.tagline)}</p>
        <div class="hero-buttons">
            <a href="#projects" class="btn">View Projects</a>
            <a href="#contact" class="btn">Contact Me</a>
        </div>
    `;
}

function renderEducation(education) {
    const row = (label, value) =>
        `<div class="hero-card-row"><span>${label}</span><strong>${clean(value)}</strong></div>`;

    get("education").innerHTML = education.map(school => `
        <article class="hero-card">
            <div class="hero-card-heading">
                <div class="hero-card-icon" aria-hidden="true">${CAP_ICON}</div>
                <h2>Education</h2>
            </div>
            <div class="hero-card-status">
                <span class="status-dot"></span> ${clean(school.status)}
            </div>
            ${row("Institution", `${school.institution} - ${school.campus}`)}
            ${row("Program", school.degree)}
            ${row("Year Level", school.yearLevel)}
            ${row("Academic Period", school.period)}
            ${row("Location", school.location)}
            <p class="education-description">${clean(school.description)}</p>
        </article>
    `).join("");
}

function renderAbout(info) {
    get("about-content").innerHTML = `
        <div class="about-image">
            <img class="profile-photo" src="${clean(info.profileImage)}" alt="Portrait of ${clean(info.name)}">
        </div>
        <div class="about-details">
            <h2>About Me</h2>
            <div class="about-card"><p>${clean(info.about)}</p></div>
        </div>
    `;
}

function renderProjectButtons(project) {
    let buttons = "";

    if (project.liveDemo) {
        buttons += externalLink(project.liveDemo, "Live Demo", "project-link");
    }
    if (project.sourceCode) {
        buttons += externalLink(project.sourceCode, "Source Code", "project-link");
    }

    // Shows the project link if it is different from the other links
    if (project.link !== project.liveDemo && project.link !== project.sourceCode) {
        buttons += externalLink(project.link, "View Project", "project-link");
    }

    return buttons;
}

function renderProjects(projects) {
    get("projects-content").innerHTML = `
        <h2>Projects</h2>
        <input type="search" id="project-search" placeholder="Search projects..." aria-label="Search projects">
        <p id="project-count" aria-live="polite"></p>
        <div class="projects-grid">
            ${projects.map(project => `
                <article class="project-card"
                    data-search="${clean(`${project.title} ${project.description} ${project.technologies.join(" ")}`)}">
                    <img class="project-image" src="${clean(project.image)}"
                        alt="${clean(project.title)} project screenshot">
                    <div class="project-info">
                        <h3>${clean(project.title)}</h3>
                        <p>${clean(project.description)}</p>
                        <div class="tech-tags">
                            ${project.technologies.map(tech => `<span>${clean(tech)}</span>`).join("")}
                        </div>
                        <div class="project-buttons">${renderProjectButtons(project)}</div>
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}

function renderSkills(skills) {
    get("skills-content").innerHTML = `
        <h2>Skills</h2>
        <div class="skills-grid">
            ${skills.map(skill => `
                <article class="skill-card">
                    <h3>${clean(skill.category)}</h3>
                    <ul>${skill.items.map(item => `<li>${clean(item)}</li>`).join("")}</ul>
                </article>
            `).join("")}
        </div>
    `;
}

function renderContact(info, socialLinks) {
    const label = (svg, text) =>
        `<span class="contact-icon" aria-hidden="true">${svg}</span><span>${clean(text)}</span>`;

    get("contact-content").innerHTML = `
        <h2>Get in Touch</h2>
        <div class="social-links">
            <a href="mailto:${clean(info.email)}">${label(EMAIL_ICON, info.email)}</a>
            ${socialLinks.map(link => externalLink(link.url, label(LINK_ICON, link.platform))).join("")}
        </div>
    `;
}

function renderFooter(info) {
    get("footer-content").innerHTML =
        `<p>&copy; ${new Date().getFullYear()} ${clean(info.name)}. All rights reserved.</p>`;
}

/* ===== 3. INTERACTIVE FEATURES ===== */

// 1. Project search
function setupSearch() {
    const search = get("project-search");
    const cards = document.querySelectorAll(".project-card");

    function filterProjects() {
        const term = search.value.toLowerCase().trim();
        let count = 0;

        cards.forEach(card => {
            const matches = card.dataset.search.toLowerCase().includes(term);
            card.hidden = !matches;
            if (matches) count++;
        });

        get("project-count").textContent = `${count} project${count === 1 ? "" : "s"} found`;
    }

    search.addEventListener("input", filterProjects);
    filterProjects();
}

// 2. Mobile menu
function setupMobileMenu() {
    const button = get("menu-toggle");
    const links = get("nav-links");

    button.addEventListener("click", () => {
        const isOpen = links.classList.toggle("active");
        button.setAttribute("aria-expanded", isOpen);
    });

    links.addEventListener("click", () => {
        links.classList.remove("active");
        button.setAttribute("aria-expanded", false);
    });
}

// 3. Dark / light mode
function setupThemeToggle() {
    const button = get("theme-toggle");

    button.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("light-mode");
        button.textContent = isLight ? "☾" : "☀";
        button.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    });
}

// 4. Back to top
function setupBackToTop() {
    const button = get("back-to-top");

    window.addEventListener("scroll", () => {
        button.hidden = window.scrollY < 300;
    });

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ===== 4. LOAD THE JSON ===== */

async function loadPortfolio() {
    try {
        const response = await fetch("data/portfolio.json");

        if (!response.ok) {
            throw new Error("Unable to retrieve portfolio data.");
        }

        const data = await response.json();

        renderHero(data.personalInfo);
        renderEducation(data.education);
        renderAbout(data.personalInfo);
        renderProjects(data.projects);
        renderSkills(data.skills);
        renderContact(data.personalInfo, data.socialLinks);
        renderFooter(data.personalInfo);
        setupSearch();

        get("portfolio-content").hidden = false;
    } catch (error) {
        console.error("Portfolio loading error:", error);
        get("error-message").hidden = false;
    }

    get("loading-message").hidden = true;
}

setupMobileMenu();
setupThemeToggle();
setupBackToTop();
loadPortfolio();
