#!/usr/bin/env node
// Generates assets/CV_Victor_Cortes.docx from data/cv.json.
// Usage: npm install --no-save docx@8.5.0 && node scripts/build-docx.js
const fs = require("fs");
const path = require("path");
const { Document, Packer, Paragraph, TextRun, HeadingLevel, BorderStyle } = require("docx");

const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT, "data", "cv.json");
const OUTPUT_PATH = path.join(ROOT, "assets", "CV_Victor_Cortes.docx");

const COLOR_DARK = "333F48";
const COLOR_MUTED = "6B7280";
const COLOR_ACCENT = "831843";

// Converts text with optional <strong>…</strong> markup into TextRuns.
function richRuns(text, opts = {}) {
  return text
    .split(/(<strong>.*?<\/strong>)/)
    .filter(Boolean)
    .map((part) => {
      const match = part.match(/^<strong>(.*)<\/strong>$/);
      return new TextRun({ text: match ? match[1] : part, bold: Boolean(match) || opts.bold, ...opts });
    });
}

const heading = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: COLOR_DARK } },
    children: [new TextRun({ text, bold: true, color: COLOR_DARK })],
  });

const bodyText = (text, opts = {}) =>
  new Paragraph({ spacing: { after: 100 }, children: richRuns(text, opts) });

const bullet = (text) =>
  new Paragraph({ bullet: { level: 0 }, spacing: { after: 60 }, children: richRuns(text) });

const entryTitle = (title, company) =>
  new Paragraph({
    spacing: { before: 160, after: 20 },
    children: [
      new TextRun({ text: `${title} — `, bold: true }),
      new TextRun({ text: company, bold: true, color: COLOR_MUTED }),
    ],
  });

const entryMeta = (parts) =>
  new Paragraph({
    spacing: { after: 60 },
    children: [
      new TextRun({ text: parts.filter(Boolean).join("  •  "), italics: true, size: 20, color: COLOR_MUTED }),
    ],
  });

const technologiesLine = (technologies) =>
  technologies && technologies.length
    ? [bodyText(`Technologies: ${technologies.join(", ")}`, { size: 20, color: COLOR_MUTED })]
    : [];

function buildHeader(profile) {
  return [
    new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: profile.name, bold: true, size: 36 })] }),
    new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: profile.title, size: 24, color: COLOR_MUTED })] }),
    ...(profile.location ? [bodyText(profile.location, { size: 20, color: COLOR_MUTED })] : []),
    ...(profile.availability ? [bodyText(profile.availability, { size: 20, italics: true, color: COLOR_ACCENT })] : []),
    bodyText(profile.contacts.map((c) => c.label).join("   |   "), { size: 20 }),
  ];
}

function buildSection(section) {
  return [
    new Paragraph({
      spacing: { before: 80, after: 20 },
      children: [new TextRun({ text: section.title, bold: true, italics: true })],
    }),
    ...(section.paragraphs || []).map((p) => bodyText(p)),
    ...(section.items || []).map((i) => bullet(i)),
  ];
}

function buildExperience(experience) {
  return experience.flatMap((job) => [
    entryTitle(job.role, job.company),
    entryMeta([job.tag, job.subtag, job.dates]),
    ...(job.description ? [bodyText(job.description)] : []),
    ...(job.achievements || []).map((a) => bullet(a)),
    ...(job.sections || []).flatMap(buildSection),
    ...technologiesLine(job.technologies),
  ]);
}

function buildEarlyCareer(entries) {
  return entries.flatMap((entry) => [
    entryTitle(entry.title, entry.company),
    entryMeta([entry.subtitle, entry.dates]),
    bodyText(entry.description),
    ...technologiesLine(entry.technologies),
  ]);
}

function buildCVDocx(data) {
  const children = [
    ...buildHeader(data.profile),
    heading("Career Summary"),
    bodyText(data.summary),
    heading("Work Experience"),
    ...buildExperience(data.experience),
  ];

  if (data.earlyCareer && data.earlyCareer.length) {
    children.push(heading("Early Career"), ...buildEarlyCareer(data.earlyCareer));
  }

  children.push(
    heading("Skills & Tools"),
    ...data.skills.map((s) => bodyText(`<strong>${s.group}:</strong> ${s.items.join(", ")}`, { size: 20 }))
  );

  if (data.certifications && data.certifications.length) {
    children.push(
      heading("Certifications"),
      ...data.certifications.map((c) => bullet(c.status ? `${c.name} (${c.status.toLowerCase()})` : c.name))
    );
  }

  children.push(
    heading("Education"),
    ...data.education.flatMap((entry) => [
      new Paragraph({ spacing: { before: 100, after: 20 }, children: [new TextRun({ text: entry.degree, bold: true })] }),
      bodyText(`${entry.school}  •  ${entry.dates}`, { size: 20, color: COLOR_MUTED }),
      ...(entry.note ? [bodyText(entry.note, { size: 20, italics: true })] : []),
    ]),
    heading("Languages"),
    ...data.languages.map((lang) => bullet(`${lang.name} — ${lang.level}`)),
    heading("Interests"),
    bodyText(data.interests.join(" · ")),
    heading("Toy Projects"),
    bodyText(data.toyProjects.join(" · "))
  );

  return new Document({ sections: [{ properties: {}, children }] });
}

async function main() {
  const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
  const buffer = await Packer.toBuffer(buildCVDocx(data));
  fs.writeFileSync(OUTPUT_PATH, buffer);
  console.log(`Wrote ${path.relative(ROOT, OUTPUT_PATH)} (${buffer.length} bytes)`);
}

main().catch((error) => {
  console.error("Failed to build DOCX:", error);
  process.exit(1);
});
