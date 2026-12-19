#!/usr/bin/env python3
"""Genera un CV en Word (.docx) y PDF a partir de un archivo Markdown simple.

Uso: python3 cv/build_cv.py cv/versiones/base/CV_Victor_Cortes_base.md
Crea el .docx junto al .md y, si LibreOffice está instalado, también el .pdf.

Formato pensado para filtros automáticos (ATS): una sola columna, sin tablas,
sin imágenes, encabezados estándar y texto plano.

Markdown soportado:
  # Nombre                (las 2 líneas siguientes: título y contacto)
  ## Sección
  ### Puesto | Empresa
  *fechas · lugar*
  - viñeta
  **Etiqueta:** texto     (negritas en línea)
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Cm

FONT = "Arial"
BODY = Pt(9.5)
DARK = RGBColor(0x1F, 0x29, 0x37)
MUTED = RGBColor(0x4B, 0x55, 0x63)


def add_runs(par, text, size=BODY, color=DARK, italic=False, bold=False):
    for part in re.split(r"(\*\*.+?\*\*)", text):
        if not part:
            continue
        is_bold = part.startswith("**") and part.endswith("**")
        run = par.add_run(part[2:-2] if is_bold else part)
        run.font.name = FONT
        run.font.size = size
        run.font.color.rgb = color
        run.bold = bold or is_bold
        run.italic = italic


def spacing(par, before=0, after=0):
    fmt = par.paragraph_format
    fmt.space_before = Pt(before)
    fmt.space_after = Pt(after)
    fmt.line_spacing = 1.0


def bottom_border(par):
    p_pr = par._p.get_or_add_pPr()
    borders = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    for key, val in (("val", "single"), ("sz", "6"), ("space", "1"), ("color", "1F2937")):
        bottom.set(qn(f"w:{key}"), val)
    borders.append(bottom)
    p_pr.append(borders)


def build(md_path: Path) -> Path:
    lines = [l.rstrip() for l in md_path.read_text(encoding="utf-8").splitlines()]
    doc = Document()
    for section in doc.sections:
        section.top_margin = section.bottom_margin = Cm(1.3)
        section.left_margin = section.right_margin = Cm(1.6)
    normal = doc.styles["Normal"]
    normal.font.name = FONT
    normal.font.size = BODY

    header_left = 0
    for line in lines:
        if not line.strip():
            continue
        if line.startswith("# "):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            spacing(p, after=1)
            add_runs(p, line[2:], size=Pt(17), bold=True)
            header_left = 2
        elif header_left:
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            spacing(p, after=1 if header_left == 2 else 2)
            if header_left == 2:
                add_runs(p, line, size=Pt(11), bold=True)
            else:
                add_runs(p, line, size=Pt(8.5), color=MUTED)
            header_left -= 1
        elif line.startswith("## "):
            p = doc.add_paragraph()
            spacing(p, before=6, after=2)
            add_runs(p, line[3:].upper(), size=Pt(10.5), bold=True)
            bottom_border(p)
        elif line.startswith("### "):
            p = doc.add_paragraph()
            spacing(p, before=3, after=0)
            add_runs(p, line[4:], bold=True)
        elif line.startswith("*") and line.endswith("*") and not line.startswith("**"):
            p = doc.add_paragraph()
            spacing(p, after=1)
            add_runs(p, line[1:-1], size=Pt(8.5), color=MUTED, italic=True)
        elif line.startswith("- "):
            p = doc.add_paragraph(style="List Bullet")
            spacing(p, after=1)
            p.paragraph_format.left_indent = Cm(0.5)
            add_runs(p, line[2:])
        else:
            p = doc.add_paragraph()
            spacing(p, after=1)
            add_runs(p, line)

    out = md_path.with_suffix(".docx")
    doc.core_properties.title = "CV Víctor Cortés"
    doc.core_properties.author = "Víctor Cortés"
    doc.save(out)
    return out


def to_pdf(docx_path: Path):
    soffice = shutil.which("soffice") or shutil.which("libreoffice")
    if not soffice:
        print("LibreOffice no está instalado: se omitió el PDF.")
        return None
    subprocess.run(
        [soffice, "--headless", "--convert-to", "pdf", "--outdir", str(docx_path.parent), str(docx_path)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    return docx_path.with_suffix(".pdf")


if __name__ == "__main__":
    for arg in sys.argv[1:]:
        docx_file = build(Path(arg))
        print("Word:", docx_file)
        pdf_file = to_pdf(docx_file)
        if pdf_file:
            print("PDF:", pdf_file)
