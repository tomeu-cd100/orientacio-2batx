# Xerrada d'orientació 2n Batx — Pla d'implementació

> **Per a agents:** SUB-SKILL REQUERIT: superpowers:subagent-driven-development o superpowers:executing-plans. Els passos fan servir caselles (`- [ ]`).

**Objectiu:** context contrastat, qüestionari previ (Google Form) i web de presentació per blocs publicada a GitHub Pages.

**Arquitectura:** web estàtica (HTML + CSS + JS sense dependències). Un sol `index.html` amb un bloc `<section>` per tema; `js/config.js` diu quins blocs a la carta es projecten; `js/presentacio.js` genera el mode presentació a partir de les mateixes seccions. Un script Python verifica la coherència i que no hi hagi dades personals.

**Tecnologia:** HTML/CSS/JS vanilla, Python 3.11 (`py -3.11`, només llibreria estàndard) per a la verificació, GitHub Pages.

**Spec:** `docs/disseny.md`

## Restriccions globals

- Tot en català correcte, frases curtes (nivell de l'alumnat; text visible: «llenguatge clar, adaptat a l'alumnat»).
- Repo `orientacio-2batx`, **públic**, compte `tomeu-cd100`; URL `https://tomeu-cd100.github.io/orientacio-2batx/`.
- Cap dada personal d'alumnat al repo; respostes del Form mai al repo (`.gitignore`: `respostes/`, `*.csv`, `*.xlsx`).
- Mobile-first (amplada mínima 360 px); llegible al projector.
- Tota dada (dates, notes, requisits) prové de `context/fonts.md`, amb enllaç oficial i data de consulta.
- Nucli comú sempre; blocs a la carta: `pau`, `preinscripcio`, `cfgs`, `artistics`, `beques`, `eines`.
- Commits en català, Conventional Commits; commit + push automàtic en acabar cada tasca verificada.

## Focus de revisió

1. **Dades 2027 encara no publicades** (p. ex. calendari PAU 2027 o preinscripció) → es mostren com «pendent de publicar (dates del 2026 orientatives)» amb la font, mai inventades. Test: `verifica_web.py` comprova que cap `data-font` apunta a una clau inexistent de `fonts.md`.
2. **Mòbil a 360 px**: cap scroll horitzontal; la línia de temps es fa vertical. Test: revisió al navegador (Tasca 5).
3. **Config amb un id de bloc inexistent** → error visible a la consola i el bloc s'ignora, no es trenca la presentació. Test a `verifica_web.py`.
4. **Navegació al projector saltant blocs desactivats**: fletxes ← → i Esc per sortir; els blocs no actius no apareixen en mode presentació però sí en consulta. Test: revisió al navegador.
5. **Enllaços trencats** a fonts oficials → `verifica_web.py --enllacos` fa HEAD/GET i informa dels que no responen 2xx/3xx.

---

### Tasca 1: Repo i context del projecte

**Fitxers:** Crear `CLAUDE.md`, `.gitignore`, `README.md` (2-3 línies amb l'URL).

- [ ] `git init`, `CLAUDE.md` amb: propòsit, públic, restriccions globals (de dalt), estructura de fitxers, flux (fonts → web → verificació → push), i la regla «la web només usa dades de `context/fonts.md`».
- [ ] `.gitignore` amb `respostes/`, `*.csv`, `*.xlsx`.
- [ ] `gh repo create tomeu-cd100/orientacio-2batx --public --source . --push`.
- [ ] Commit: `chore: inicia projecte d'orientació 2n Batx`.

### Tasca 2: Fonts oficials (`context/fonts.md`)

**Fitxers:** Crear `context/fonts.md`.
**Produeix:** seccions amb clau estable en encapçalament `## [clau]`, que la web cita amb `data-font="clau"`. Claus: `pau-model`, `pau-calendari`, `nota-acces`, `ponderacions`, `notes-tall`, `preinscripcio-uni`, `cfgs-acces`, `cfgs-preinscripcio`, `cfgs-a-uni`, `artistics`, `beques`, `eines`.

- [ ] Recerca web (fonts oficials: Canal Universitats / accesuniversitat.gencat.cat, FP Catalunya, Ministeri, AGAUR, ensenyaments artístics de la Generalitat). Cada clau: dades en punts curts + `Font:` URL + `Consultat: 2026-12-xx`. Si el 2027 no està publicat, posar-ho explícitament i donar la referència del 2026.
- [ ] Comprovar especialment el **model de PAU vigent** (ha canviat recentment): fases, exàmens, durada, nota.
- [ ] Commit: `docs: fonts oficials d'orientació 2026-27`.

### Tasca 3: Qüestionari previ

**Fitxers:** Crear `questionari/questionari.md` (especificació: preguntes, tipus, opcions).

- [ ] Redactar les 9 preguntes de `docs/disseny.md` §5.2; opcions de la pregunta 6 = noms visibles dels blocs a la carta (mateixos que a la web).
- [ ] Crear el Google Form anònim (sense recollir correus) amb l'skill `classroom-sync` **només per crear el Form**, sense publicar a Classroom. Si no és possible, el `.md` és l'especificació per crear-lo a mà.
- [ ] Afegir al `.md` l'enllaç d'edició i l'enllaç per respondre (el que el docent passa al tutor).
- [ ] Commit: `feat: qüestionari previ d'orientació`.

### Tasca 4: Web de presentació

**Fitxers:** Crear `index.html`, `css/estil.css`, `js/config.js`, `js/presentacio.js`, `eines/verifica_web.py`.

**Interfícies:**
- `js/config.js`: `const BLOCS_ACTIUS = ['pau', 'cfgs', 'preinscripcio'];` (valors per defecte provisionals fins a tenir respostes).
- `index.html`: `<section class="bloc" data-bloc="nucli|pau|…" >`; dins, `<div class="diapo">` (el que es projecta) i `<div class="detall">` (només mode consulta). Tota dada concreta en un element amb `data-font="clau"`.
- Mode presentació: botó «Presentar» o tecla `P`; ← → / espai / clic per avançar, `Esc` per sortir; diapositives = `.diapo` del nucli + blocs de `BLOCS_ACTIUS`, en l'ordre del document.

- [ ] Escriure `eines/verifica_web.py` primer amb aquestes comprovacions (ha de fallar en no existir `index.html`):
  - tots els ids de `BLOCS_ACTIUS` existeixen com a `data-bloc` a `index.html`;
  - tots els `data-font` existeixen com a `## [clau]` a `context/fonts.md`;
  - cap patró de dada personal al repo (correus que no siguin genèrics, `respostes/` versionat);
  - `--enllacos`: tots els `href` http(s) responen.
- [ ] Run `py -3.11 eines/verifica_web.py` → FAIL.
- [ ] Construir `index.html` amb el nucli (mapa de camins + passarel·les, línia de temps 2027, tres consells) i els sis blocs a la carta segons §5.3 del disseny; exemple de nota d'admissió amb xifres inventades; diapositiva final de dubtes sense dades personals.
- [ ] `css/estil.css` mobile-first, tipografia gran al mode presentació; `js/presentacio.js` segons la interfície.
- [ ] Run `py -3.11 eines/verifica_web.py --enllacos` → tot OK.
- [ ] Commit: `feat: web de presentació per blocs`.

### Tasca 5: Revisió al navegador i publicació

- [ ] Obrir en local i comprovar al navegador: 360 px sense scroll horitzontal, mode presentació amb fletxes i Esc, blocs desactivats que no es projecten però sí es veuen en consulta.
- [ ] Activar GitHub Pages (branca `main`, arrel) i comprovar que l'URL carrega.
- [ ] Commit + push: `chore: publica a GitHub Pages`.

### Després (al gener, fora d'aquest pla)
Llegir respostes del Form (fora del repo), triar blocs → editar `BLOCS_ACTIUS`, afegir dubtes freqüents, push.
