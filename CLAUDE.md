# Orientació a 2n de Batxillerat

Xerrada d'orientació (30 min + dubtes) per a un grup de 2n de Batx barrejat (científic, tecnològic,
artístic, humanístic). Uns aniran a les PAU i la universitat; altres a un CFGS. La fa l'orientador
de batxillerat a petició del tutor, al gener del 2027.

Disseny: `docs/disseny.md` · Pla: `docs/pla.md`

## Peces

- `context/fonts.md` — **font única de dades** (dates, notes, requisits), cada clau `## [clau]`
  amb enllaç oficial i data de consulta. La web no pot tenir cap dada que no surti d'aquí.
- `questionari/preguntes.json` — qüestionari previ (Google Form anònim); `node questionari/crear_form.mjs [--aplica]` el crea amb l'OAuth del pipeline de Robòtica. Enllaços a `questionari/form.json`. El penja el **tutor**
  al Classroom; no es publica a Classroom des d'aquí.
- `index.html` + `css/` + `js/` — web estàtica sense dependències.
  - `<section class="bloc" data-bloc="…">` amb `.diapo` i `.detall` (tots dos es projecten; la lletra s'encongeix sola fins que hi cap).
  - `js/config.js` → `BLOCS_ACTIUS`: blocs a la carta que es projecten. El nucli sempre hi és.
    En mode consulta es veuen tots els blocs.
  - Dades concretes dins d'elements amb `data-font="clau"`.
- `eines/verifica_web.py` — `py -3.11 eines/verifica_web.py [--enllacos]`.

## Regles

- Català correcte, frases curtes, nivell de l'alumnat. Diapositives amb poc text.
- Mobile-first (360 px) i llegible al projector.
- RGPD: cap dada d'alumnat al repo. Les respostes del Form es queden al Drive (`respostes/`,
  `*.csv`, `*.xlsx` ignorats).
- Peu de pàgina: «Pàgina feta amb Claude i guionitzada per Tomeu Riera, orientador de Batxillerat.» (el verificador en comprova la primera part).
- Si una dada del 2027 no està publicada, dir-ho i donar la del 2026 com a orientativa. Mai inventar.
- Repo públic `tomeu-cd100/orientacio-2batx` → https://tomeu-cd100.github.io/orientacio-2batx/
- Abans de push: `py -3.11 eines/verifica_web.py --enllacos` en verd.

## Al gener

1. Passar l'enllaç del Form al tutor. 2. Resum agregat de respostes (fora del repo).
3. `BLOCS_ACTIUS` i bloc `frequents` fets el 15-12-2026 amb 23 respostes
(els dubtes hi van reformulats, mai copiats); revisar si n'arriben més i si surten les dates 2027. 4. Verificar i push.
