"""Verifica la web d'orientació abans de publicar-la.

Ús:  py -3.11 eines/verifica_web.py [--enllacos]

Comprova:
  - que index.html té tots els blocs i el peu de pàgina;
  - que BLOCS_ACTIUS (js/config.js) només conté blocs que existeixen;
  - que cada data-font="clau" existeix com a "## [clau]" a context/fonts.md;
  - que no hi ha dades personals versionades (correus, respostes, fulls de càlcul);
  - amb --enllacos, que els enllaços externs responen.
Surt amb codi 1 si alguna comprovació falla.
"""
from __future__ import annotations

import re
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

ARREL = Path(__file__).resolve().parent.parent
BLOCS = ["nucli", "pau", "preinscripcio", "cfgs", "artistics", "beques", "eines", "frequents"]
PEU = "Pàgina feta amb Claude"
CORREUS_PERMESOS = {"noreply@anthropic.com"}


def blocs_html(html: str) -> list[str]:
    return re.findall(r'data-bloc="([^"]+)"', html)


def blocs_actius(config_js: str) -> list[str]:
    m = re.search(r"BLOCS_ACTIUS\s*=\s*\[([^\]]*)\]", config_js)
    return re.findall(r"['\"]([^'\"]+)['\"]", m.group(1)) if m else []


def claus_fonts(fonts_md: str) -> set[str]:
    return set(re.findall(r"^## \[([^\]]+)\]", fonts_md, re.M))


def comprova(arrel: Path = ARREL) -> list[str]:
    errors: list[str] = []
    index = arrel / "index.html"
    if not index.exists():
        return ["Falta index.html"]
    html = index.read_text(encoding="utf-8")

    presents = blocs_html(html)
    for b in BLOCS:
        if b not in presents:
            errors.append(f"Falta el bloc data-bloc=\"{b}\" a index.html")
    if PEU not in html:
        errors.append(f"Falta el peu de pàgina «{PEU}…»")

    config = arrel / "js" / "config.js"
    if not config.exists():
        errors.append("Falta js/config.js")
    else:
        for b in blocs_actius(config.read_text(encoding="utf-8")):
            if b == "nucli" or b not in presents:
                errors.append(f"BLOCS_ACTIUS conté «{b}», que no és un bloc a la carta d'index.html")

    claus = claus_fonts((arrel / "context" / "fonts.md").read_text(encoding="utf-8"))
    for clau in sorted(set(re.findall(r'data-font="([^"]+)"', html))):
        if clau not in claus:
            errors.append(f"data-font=\"{clau}\" no existeix a context/fonts.md")
    if 'data-font="' not in html:
        errors.append("Cap dada té data-font: no es pot saber d'on surten")

    errors += dades_personals(arrel)
    return errors


def dades_personals(arrel: Path) -> list[str]:
    errors = []
    fitxers = subprocess.run(["git", "ls-files"], cwd=arrel, capture_output=True,
                             text=True, encoding="utf-8").stdout.split()
    for f in fitxers:
        if f.startswith("respostes/") or f.endswith((".csv", ".xlsx")):
            errors.append(f"Fitxer de dades versionat: {f}")
    for f in ["index.html", "context/fonts.md", "questionari/preguntes.json"]:
        p = arrel / f
        if p.exists():
            for correu in re.findall(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[A-Za-z]{2,}", p.read_text(encoding="utf-8")):
                if correu not in CORREUS_PERMESOS:
                    errors.append(f"Correu a {f}: {correu}")
    return errors


def comprova_enllacos(arrel: Path = ARREL) -> list[str]:
    html = (arrel / "index.html").read_text(encoding="utf-8")
    errors = []
    for url in sorted(set(re.findall(r'<a [^>]*href="(https?://[^"]+)"', html))):
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                codi = r.status
        except urllib.error.HTTPError as e:
            codi = e.code
        except Exception as e:  # xarxa, certificat, temps d'espera
            errors.append(f"Enllaç sense resposta: {url} ({e.__class__.__name__})")
            continue
        if codi >= 400:
            errors.append(f"Enllaç trencat ({codi}): {url}")
    return errors


def main() -> int:
    errors = comprova()
    if "--enllacos" in sys.argv and not errors:
        errors += comprova_enllacos()
    for e in errors:
        print("✗", e)
    print("✓ Tot correcte" if not errors else f"\n{len(errors)} problemes")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
