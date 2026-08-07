const CONTACT_ICONS = {
  linkedin:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.559V9h3.555v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  github:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.754-1.333-1.754-1.09-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.997.108-.775.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.955-.266 1.98-.399 3-.405 1.02.006 2.045.14 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.225.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  email:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M1.5 4.5A2 2 0 0 1 3.5 2.5h17a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2v-15zm2.2.2 8.3 6.4 8.3-6.4H3.7zm17.3 1.6-8.6 6.63a1.5 1.5 0 0 1-1.8 0L3.5 6.3v12.7h17V6.3z"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.09 15.09 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>',
};

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

function renderProfile(profile) {
  document.getElementById("profile-photo").src = profile.photo;
  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById("profile-title").textContent = profile.title;

  if (profile.availability) {
    document.getElementById("profile-availability").textContent = profile.availability;
  }
  if (profile.location) {
    document.getElementById("profile-location").textContent = profile.location;
  }

  const list = document.getElementById("profile-contacts");
  profile.contacts.forEach((contact) => {
    const li = el("li");
    const icon = CONTACT_ICONS[contact.type] || "";
    const a = el("a", "contact-link", `<span class="contact-icon">${icon}</span><span>${contact.label}</span>`);
    a.href = contact.href;
    li.appendChild(a);
    list.appendChild(li);
  });
}

function renderSummary(summary) {
  document.getElementById("summary-text").textContent = summary;
}

function renderTechPills(container, technologies) {
  const wrap = el("div", "experience-tech");
  technologies.forEach((tech) => {
    wrap.appendChild(el("span", "tech-pill", tech));
  });
  container.appendChild(wrap);
}

function renderExperience(experience) {
  const list = document.getElementById("experience-list");

  experience.forEach((job) => {
    const item = el("div", "experience-item");

    const head = el("div", "experience-head");
    head.appendChild(el("span", "experience-role", job.role));
    head.appendChild(el("span", "experience-company", job.company));
    item.appendChild(head);

    const meta = el("div", "experience-meta");
    if (job.tag) {
      const isFreelance = job.tag.toUpperCase() === "FREELANCE";
      meta.appendChild(el("span", isFreelance ? "tag" : "tag tag-alt", job.tag));
    }
    if (job.subtag) {
      meta.appendChild(el("span", "experience-subtag", job.subtag));
    }
    meta.appendChild(el("span", "experience-dates", job.dates));
    item.appendChild(meta);

    if (job.description) {
      item.appendChild(el("p", "experience-description", job.description));
    }

    if (job.achievements && job.achievements.length) {
      const ul = el("ul", "experience-achievements");
      job.achievements.forEach((achievement) => {
        ul.appendChild(el("li", null, achievement));
      });
      item.appendChild(ul);
    }

    if (job.technologies && job.technologies.length) {
      renderTechPills(item, job.technologies);
    }

    if (job.subproject) {
      const sub = el("div", "subproject");
      sub.appendChild(el("p", "subproject-title", job.subproject.title));
      sub.appendChild(el("p", "subproject-description", job.subproject.description));
      item.appendChild(sub);
    }

    list.appendChild(item);
  });
}

function renderOtherProjects(projects) {
  const grid = document.getElementById("other-projects-list");

  projects.forEach((project) => {
    const block = el("div", "project-block");

    const head = el("div", "experience-head");
    head.appendChild(el("span", "experience-role", project.title));
    head.appendChild(el("span", "experience-company", project.company));
    block.appendChild(head);

    const meta = el("div", "experience-meta");
    if (project.tag) {
      meta.appendChild(el("span", "tag", project.tag));
    }
    meta.appendChild(el("span", "experience-subtag", project.subtitle));
    block.appendChild(meta);
    block.appendChild(el("span", "experience-dates", project.dates));

    block.appendChild(el("p", "experience-description", project.description));

    if (project.technologies && project.technologies.length) {
      renderTechPills(block, project.technologies);
    }

    grid.appendChild(block);
  });
}

function renderSkillGroup(container, title, skills) {
  const group = el("div", "skill-group");
  group.appendChild(el("p", "skill-group-title", title));

  skills.forEach((skill) => {
    const item = el("div", "skill-item");
    item.appendChild(el("div", "skill-name", skill.name));
    const bar = el("div", "skill-bar-bg");
    const fill = el("div", "skill-bar-fill");
    fill.style.width = `${skill.level}%`;
    bar.appendChild(fill);
    item.appendChild(bar);
    group.appendChild(item);
  });

  container.appendChild(group);
}

function renderTagGroup(container, title, tags) {
  const group = el("div", "skill-group");
  group.appendChild(el("p", "skill-group-title", title));
  const row = el("div", "tag-row");
  tags.forEach((tag) => {
    row.appendChild(el("span", "tag tag-alt", tag));
  });
  group.appendChild(row);
  container.appendChild(group);
}

function renderSkills(skills) {
  const container = document.getElementById("skills-list");
  renderSkillGroup(container, "Core Stack", skills.core);
  renderTagGroup(container, "Databases", skills.databases);
  renderTagGroup(container, "DevOps & Tools", skills.devopsTools);
  renderTagGroup(container, "Web Basics", skills.webBasics);
  renderTagGroup(container, "Others", skills.others);
  if (skills.remoteTools && skills.remoteTools.length) {
    renderTagGroup(container, "Remote Collaboration Tools", skills.remoteTools);
  }
  renderTagGroup(container, "Learning", skills.learning);
}

function renderEducation(education) {
  const list = document.getElementById("education-list");
  education.forEach((entry) => {
    const item = el("div", "education-item");
    item.appendChild(el("p", "education-degree", entry.degree));
    item.appendChild(el("p", "education-school", entry.school));
    item.appendChild(el("p", "education-dates", entry.dates));
    if (entry.note) {
      item.appendChild(el("p", "education-note", entry.note));
    }
    list.appendChild(item);
  });
}

function renderLanguages(languages) {
  const list = document.getElementById("languages-list");
  languages.forEach((lang) => {
    const item = el("div", "language-item");
    item.appendChild(el("span", null, lang.name));
    item.appendChild(el("span", "language-level", lang.level));
    list.appendChild(item);
  });
}

function renderInterests(interests) {
  const list = document.getElementById("interests-list");
  interests.forEach((interest) => {
    list.appendChild(el("span", "tag tag-alt", interest));
  });
}

function renderToyProjects(projects) {
  const list = document.getElementById("toy-projects-list");
  projects.forEach((project) => {
    list.appendChild(el("li", null, project));
  });
}

function setupPrintLink() {
  document.getElementById("print-link").addEventListener("click", (event) => {
    event.preventDefault();
    window.print();
  });
}

async function loadCV() {
  try {
    const response = await fetch("data/cv.json");
    if (!response.ok) throw new Error(`Failed to load cv.json: ${response.status}`);
    const data = await response.json();

    renderProfile(data.profile);
    renderSummary(data.summary);
    renderExperience(data.experience);
    renderOtherProjects(data.otherProjects);
    renderSkills(data.skills);
    renderEducation(data.education);
    renderLanguages(data.languages);
    renderInterests(data.interests);
    renderToyProjects(data.toyProjects);
    setupPrintLink();
    setupDocxLink(data);
  } catch (error) {
    console.error(error);
    document.querySelector(".cv-container").innerHTML =
      '<p style="padding:30px;color:#b91c1c;">Could not load the CV. Make sure data/cv.json exists and that you are serving the site from a local server (not file://).</p>';
  }
}

document.addEventListener("DOMContentLoaded", loadCV);
