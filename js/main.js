const CONTACT_ICONS = {
  linkedin: "in",
  github: "GH",
  email: "✉",
  phone: "☎",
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
    const a = el("a", null, `${CONTACT_ICONS[contact.type] || ""} ${contact.label}`);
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
  } catch (error) {
    console.error(error);
    document.querySelector(".cv-container").innerHTML =
      '<p style="padding:30px;color:#b91c1c;">No se pudo cargar el CV. Verifica que data/cv.json exista y que estés sirviendo el sitio desde un servidor local (no file://).</p>';
  }
}

document.addEventListener("DOMContentLoaded", loadCV);
