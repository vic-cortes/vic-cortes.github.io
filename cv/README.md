# Versiones del CV

CV de una página, en español, pensado para pasar filtros automáticos (ATS):
una sola columna, sin tablas ni imágenes, encabezados estándar y palabras clave en texto plano.

Esta carpeta vive en la rama `cv-versiones`, así que no cambia la página publicada en GitHub Pages.

- `versiones/base/`: versión base. De aquí salen las versiones por vacante.
- `versiones/base-en/`: versión base en inglés, para vacantes o entrevistas en inglés.
- `versiones/<empresa-puesto>/`: una versión por vacante, con el perfil y las palabras clave ajustados.

## Generar Word y PDF

```bash
python3 -m pip install python-docx
python3 cv/build_cv.py cv/versiones/base/CV_Victor_Cortes_base.md
```

El PDF se genera con LibreOffice (`soffice`) si está instalado. Si no, abre el `.docx` y guárdalo como PDF.

## Nueva versión por vacante

1. Copia `versiones/base/` a `versiones/<empresa-puesto>/` y renombra el `.md`.
2. Ajusta el título, el perfil y las habilidades con las palabras de la vacante.
3. Corre `build_cv.py` sobre el nuevo `.md` y revisa que siga en una página.

## Versiones por vacante

Cada carpeta trae su `VACANTE.md` con las palabras clave de la vacante y las que no se incluyeron porque no están en tu experiencia.

- `oppscorp-forward-deployed-engineer/`: OPPSCORP, Forward Deployed Engineer – Agentes de IA (Senior).
- `lumina-agentes-ia/`: Lumina Software, Desarrollador de Agentes Autónomos sobre OpenClaw.
- `lumina-fullstack-sr/`: Lumina Software, Desarrollador Fullstack Sr (FastAPI + Next.js, Azure).
- `lumina-fastapi-soporte-l2/`: Lumina Software, Desarrollador FastAPI y Angular con enfoque en Soporte L2.
- `kutir-backend-python/`: Kutir Technologies, Backend Developer - Ecommerce (Python).
- `grupo-pissa-ia-python/`: Grupo PISSA, Desarrollador/a de Inteligencia Artificial / Python.
- `anyone-ai-software-developer/`: Anyone AI, Software Developer por proyecto (solo inglés).
- `cobalto-fullstack-ai/`: Cobalto Talent, Full-Stack Software Developer (AI-Enabled) (solo inglés).
- `muchored-backend-integrations/`: MuchoRed, Backend Senior – API Integrations (solo inglés).

Cada versión por vacante tiene su archivo en español y otro en inglés (terminado en `_EN`).
