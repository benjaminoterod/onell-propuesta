"""Prepara el sitio para publicarlo en onell.cl (correr una sola vez, sobre una copia).

    python herramientas/lanzar.py https://onell.cl/

- Cambia la dirección de la demo por la definitiva (vista previa, sitemap, 404).
- Quita el noindex de todas las páginas y deja robots.txt abierto con el sitemap.
"""
import pathlib, re, sys

DEMO = "https://benjaminoterod.github.io/onell-propuesta/"
nueva = (sys.argv[1] if len(sys.argv) > 1 else "https://onell.cl/").rstrip("/") + "/"
raiz = pathlib.Path(__file__).resolve().parent.parent
ruta = re.sub(r"^https?://[^/]+", "", nueva)  # "/" en onell.cl

for f in list(raiz.glob("*.html")) + list(raiz.glob("*/*.html")) + [raiz / "sitemap.xml"]:
    if "herramientas" in f.parts or "orig" in f.parts:
        continue
    t = f.read_text(encoding="utf8")
    t2 = t.replace(DEMO, nueva).replace('<base href="/onell-propuesta/">', f'<base href="{ruta}">')
    t2 = re.sub(r'<meta name="robots" content="[^"]*noindex[^"]*">\n?', "", t2)
    if t2 != t:
        f.write_text(t2, encoding="utf8", newline="\n")
        print("listo", f.relative_to(raiz))

(raiz / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {nueva}sitemap.xml\n", encoding="utf8", newline="\n")
print("robots.txt abierto. Revisa que nada diga onell-propuesta:")
