function buildCVDocx(data) {
  const { Document, Packer, Paragraph, TextRun, HeadingLevel, BorderStyle } = docx;

  const heading = (text) =>
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 240, after: 120 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "333F48" } },
      children: [new TextRun({ text, bold: true, color: "333F48" })],
    });

  const bodyText = (text, opts = {}) =>
    new Paragraph({
      spacing: { after: 100 },
      children: [new TextRun({ text, ...opts })],
    });

  const bullet = (text) =>
    new Paragraph({
      bullet: { level: 0 },
      spacing: { after: 60 },
      children: [new TextRun({ text })],
    });

  const children = [];

  children.push(
    new Paragraph({
      spacing: { after: 40 },
      children: [new TextRun({ text: data.profile.name, bold: true, size: 36 })],
    }),
    new Paragraph({
      spacing: { after: 40 },
      children: [new TextRun({ text: data.profile.title, size: 24, color: "6B7280" })],
    })
  );

  if (data.profile.location) {
    children.push(bodyText(data.profile.location, { size: 20, color: "6B7280" }));
  }
  if (data.profile.availability) {
    children.push(bodyText(data.profile.availability, { size: 20, italics: true, color: "831843" }));
  }

  const contactLine = data.profile.contacts.map((c) => `${c.label}`).join("   |   ");
  children.push(bodyText(contactLine, { size: 20 }));

  children.push(heading("Career Summary"));
  children.push(bodyText(data.summary));

  children.push(heading("Work Experience"));
  data.experience.forEach((job) => {
    children.push(
      new Paragraph({
        spacing: { before: 160, after: 20 },
        children: [
          new TextRun({ text: `${job.role} — `, bold: true }),
          new TextRun({ text: job.company, bold: true, color: "6B7280" }),
        ],
      }),
      new Paragraph({
        spacing: { after: 60 },
        children: [
          new TextRun({ text: [job.tag, job.subtag, job.dates].filter(Boolean).join("  •  "), italics: true, size: 20, color: "6B7280" }),
        ],
      })
    );

    if (job.description) children.push(bodyText(job.description));
    (job.achievements || []).forEach((a) => children.push(bullet(a)));
    if (job.technologies && job.technologies.length) {
      children.push(bodyText(`Technologies: ${job.technologies.join(", ")}`, { size: 20, color: "6B7280" }));
    }
    if (job.subproject) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 20 },
          children: [new TextRun({ text: job.subproject.title, bold: true, italics: true })],
        }),
        bodyText(job.subproject.description, { size: 20 })
      );
    }
  });

  children.push(heading("Other Projects"));
  data.otherProjects.forEach((project) => {
    children.push(
      new Paragraph({
        spacing: { before: 160, after: 20 },
        children: [
          new TextRun({ text: `${project.title} — `, bold: true }),
          new TextRun({ text: project.company, bold: true, color: "6B7280" }),
        ],
      }),
      new Paragraph({
        spacing: { after: 60 },
        children: [
          new TextRun({
            text: [project.tag, project.subtitle, project.dates].filter(Boolean).join("  •  "),
            italics: true,
            size: 20,
            color: "6B7280",
          }),
        ],
      }),
      bodyText(project.description)
    );
    if (project.technologies && project.technologies.length) {
      children.push(bodyText(`Technologies: ${project.technologies.join(", ")}`, { size: 20, color: "6B7280" }));
    }
  });

  children.push(heading("Skills & Tools"));
  (data.skills.core || []).forEach((skill) => children.push(bullet(`${skill.name} — ${skill.level}%`)));
  const tagGroups = [
    ["Databases", data.skills.databases],
    ["DevOps & Tools", data.skills.devopsTools],
    ["Web Basics", data.skills.webBasics],
    ["Others", data.skills.others],
    ["Remote Collaboration Tools", data.skills.remoteTools],
    ["Learning", data.skills.learning],
  ];
  tagGroups.forEach(([label, tags]) => {
    if (tags && tags.length) {
      children.push(bodyText(`${label}: ${tags.join(", ")}`, { size: 20 }));
    }
  });

  children.push(heading("Education"));
  data.education.forEach((entry) => {
    children.push(
      new Paragraph({
        spacing: { before: 100, after: 20 },
        children: [new TextRun({ text: entry.degree, bold: true })],
      }),
      bodyText(`${entry.school}  •  ${entry.dates}`, { size: 20, color: "6B7280" })
    );
    if (entry.note) children.push(bodyText(entry.note, { size: 20, italics: true }));
  });

  children.push(heading("Languages"));
  data.languages.forEach((lang) => children.push(bullet(`${lang.name} — ${lang.level}`)));

  children.push(heading("Interests"));
  children.push(bodyText(data.interests.join(", ")));

  children.push(heading("Toy Projects"));
  data.toyProjects.forEach((p) => children.push(bullet(p)));

  return new Document({
    sections: [{ properties: {}, children }],
  });
}

function setupDocxLink(data) {
  const link = document.getElementById("docx-link");
  if (!link) return;

  link.addEventListener("click", async (event) => {
    event.preventDefault();
    try {
      const doc = buildCVDocx(data);
      const blob = await docx.Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "CV_Victor_Cortes.docx";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to generate DOCX", error);
    }
  });
}
