
// ==========================================
// 1. HELPER FUNCTIONS
// ==========================================

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

function safeLink(url) {
    const value = String(url || "").trim();

    if (/^https?:\/\//i.test(value)) {
        return value;
    }

    return "";
}

// ==========================================
// 2. HERO SECTION
// ==========================================

function renderHero(personalInfo) {
    const heroContent = document.getElementById("hero-content");

    heroContent.innerHTML = `
        <div class="hero-text">
            <p class="hero-greeting">Hello, I'm</p>
            <h1>${escapeHTML(personalInfo.name)}</h1>
            <h2>${escapeHTML(personalInfo.title)}</h2>
            <p>${escapeHTML(personalInfo.tagline)}</p>

            <div class="hero-buttons">
                <a href="#projects" class="hero-button">
                    View My Projects
                </a>
                <a href="#contact" class="hero-link">
                    Contact Me
                </a>
            </div>
        </div>

        <div class="hero-image">
            <img src="${escapeHTML(personalInfo.profileImage)}"
                 alt="Portrait of ${escapeHTML(personalInfo.name)}">
        </div>
    `;
}

// ==========================================
// 3. ABOUT SECTION
// ==========================================

function renderAbout(personalInfo) {
    const aboutContent = document.getElementById("about-content");

    aboutContent.innerHTML = `
        <h2>About Me</h2>
        <p>${escapeHTML(personalInfo.about)}</p>
    `;
}

// ==========================================
// 4. SKILLS SECTION
// ==========================================

function renderSkills(skills) {
    const skillsContent = document.getElementById("skills-content");

    skillsContent.innerHTML = `
        <h2>My Skills</h2>

        <div class="skills-grid">
            ${skills.map(category => `
                <article class="skill-card">
                    <h3>${escapeHTML(category.category)}</h3>

                    <ul>
                        ${category.items.map(skill => `
                            <li>${escapeHTML(skill)}</li>
                        `).join("")}
                    </ul>
                </article>
            `).join("")}
        </div>
    `;
}

// ==========================================
// 5. PROJECTS SECTION
// ==========================================

function renderProjects(projects) {
    const projectsContent = document.getElementById("projects-content");

    projectsContent.innerHTML = `
        <h2>My Projects</h2>

        <input
            type="search"
            id="project-search"
            placeholder="Search projects..."
            aria-label="Search projects by title or technology"
        >

        <p id="project-count" aria-live="polite"></p>

        <div id="projects-grid" class="projects-grid"></div>
    `;

    const searchInput = document.getElementById("project-search");

    function displayProjects(searchTerm = "") {
        const filteredProjects = projects.filter(project => {
            const searchableText = [
                project.title,
                project.description,
                ...(project.technologies || [])
            ].join(" ").toLowerCase();

            return searchableText.includes(searchTerm.toLowerCase());
        });

        const projectsGrid = document.getElementById("projects-grid");
        const projectCount = document.getElementById("project-count");

        projectCount.textContent =
            `Showing ${filteredProjects.length} of ${projects.length} projects`;

        if (filteredProjects.length === 0) {
            projectsGrid.innerHTML = `
                <p class="no-results">No matching projects found.</p>
            `;
            return;
        }

        projectsGrid.innerHTML = filteredProjects.map(project => {
            const projectLink = safeLink(project.link);

            return `
                <article class="project-card">
                    <img
                        src="${escapeHTML(project.image)}"
                        alt="${escapeHTML(project.title)} project preview"
                        loading="lazy"
                    >

                    <div class="project-info">
                        <h3>${escapeHTML(project.title)}</h3>

                        <p>${escapeHTML(project.description)}</p>

                        <div class="project-technologies">
                            ${(project.technologies || []).map(technology => `
                                <span>${escapeHTML(technology)}</span>
                            `).join("")}
                        </div>

                        ${projectLink
                            ? `<a href="${escapeHTML(projectLink)}"
                                  target="_blank"
                                  rel="noopener noreferrer">
                                  View Project
                               </a>`
                            : `<span class="project-pending">
                                  Project link coming soon
                               </span>`
                        }
                    </div>
                </article>
            `;
        }).join("");
    }

    searchInput.addEventListener("input", () => {
        displayProjects(searchInput.value);
    });

    displayProjects();
}

// ==========================================
// 6. EDUCATION SECTION
// ==========================================

function renderEducation(education) {
    const educationContent = document.getElementById("education-content");

    educationContent.innerHTML = `
        <h2>Education</h2>

        <div class="education-list">
            ${education.map(record => `
                <article class="education-card">
                    <h3>${escapeHTML(record.institution)}</h3>
                    <p>${escapeHTML(record.campus)}</p>
                    <p>${escapeHTML(record.location)}</p>
                    <h4>${escapeHTML(record.degree)}</h4>
                    <p>${escapeHTML(record.yearLevel)}</p>
                    <p>${escapeHTML(record.status)}</p>
                </article>
            `).join("")}
        </div>
    `;
}

// ==========================================
// 7. CONTACT SECTION
// ==========================================

function renderContact(personalInfo, socialLinks) {
    const contactContent = document.getElementById("contact-content");

    contactContent.innerHTML = `
        <h2>Get In Touch</h2>

        <p>Feel free to connect with me!</p>

        <p>
            Email:
            <a href="mailto:${escapeHTML(personalInfo.email)}">
                ${escapeHTML(personalInfo.email)}
            </a>
        </p>

        <div class="social-links">
            ${socialLinks.map(social => {
                const url = safeLink(social.url);

                return url ? `
                    <a href="${escapeHTML(url)}"
                       target="_blank"
                       rel="noopener noreferrer">
                        ${escapeHTML(social.platform)}
                    </a>
                ` : "";
            }).join("")}
        </div>
    `;
}

// ==========================================
// 8. FOOTER
// ==========================================

function renderFooter(personalInfo) {
    const footerContent = document.getElementById("footer-content");

    footerContent.innerHTML = `
        <p>
            &copy; ${new Date().getFullYear()}
            ${escapeHTML(personalInfo.name)}.
            All rights reserved.
        </p>
    `;
}

// ==========================================
// 9. IMAGE ERROR HANDLING
// ==========================================

function handleImageErrors() {
    document.querySelectorAll("img").forEach(image => {
        image.addEventListener("error", () => {
            image.hidden = true;
        });
    });
}

// ==========================================
// 10. MOBILE NAVIGATION
// ==========================================

function setupMobileNavigation() {
    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("nav-open");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("nav-open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// ==========================================
// 11. BACK TO TOP BUTTON
// ==========================================

function setupBackToTop() {
    const button = document.createElement("button");

    button.id = "back-to-top";
    button.type = "button";
    button.textContent = "↑";
    button.setAttribute("aria-label", "Back to top");

    document.body.appendChild(button);

    window.addEventListener("scroll", () => {
        button.hidden = window.scrollY < 300;
    });

    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ==========================================
// 12. LOAD PORTFOLIO DATA
// ==========================================

async function loadPortfolio() {
    const loadingMessage = document.getElementById("loading-message");
    const errorMessage = document.getElementById("error-message");
    const portfolioContent = document.getElementById("portfolio-content");

    try {
        const response = await fetch("data/portfolio.json");

        if (!response.ok) {
            throw new Error("Failed to load portfolio data.");
        }

        const data = await response.json();

        // Render all portfolio sections
        renderHero(data.personalInfo);
        renderAbout(data.personalInfo);
        renderSkills(data.skills);
        renderProjects(data.projects);
        renderEducation(data.education);
        renderContact(data.personalInfo, data.socialLinks);
        renderFooter(data.personalInfo);

        // Set up additional features
        setupMobileNavigation();
        setupBackToTop();
        handleImageErrors();

        // Show the completed portfolio
        loadingMessage.hidden = true;
        portfolioContent.hidden = false;

    } catch (error) {
        console.error("Error loading portfolio:", error);

        loadingMessage.hidden = true;
        errorMessage.hidden = false;
    }
}

// Start the application
loadPortfolio();
