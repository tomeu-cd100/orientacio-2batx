# Disseny — Xerrada d'orientació a 2n de Batxillerat

*Data: 2026-12-14 · Estat: aprovat*

## 1. Intenció

L'orientador de batxillerat fa, a petició del tutor, una xerrada de **30 minuts + torn de dubtes**
a un grup de **2n de Batx barrejat** (modalitats científica, tecnològica, artística i humanística).
Una part de l'alumnat farà les **PAU** per anar a la universitat; una altra part anirà a un **CFGS**.
La xerrada és al **gener de 2027**, en tornar de vacances.

L'objectiu és que cadascú surti sabent **quins camins té, quines dates no pot deixar passar i on
trobar la informació**. La sessió dura 30 minuts, però l'alumnat ha de poder fer servir la informació
fins al juny. Per això la presentació és una web que es pot tornar a consultar des del mòbil.

## 2. Objectius, el que queda fora i errors a evitar

**Objectius**
- Tenir el mapa complet de camins després del batxillerat i saber com es passa de l'un a l'altre
  (CFGS → universitat).
- Conèixer el calendari 2027 amb les dates clau: PAU, preinscripció universitària, preinscripció d'FP
  i beques.
- Entendre com es calcula la nota d'accés i d'admissió (ponderacions i notes de tall), a nivell mig.
- Fer la xerrada a partir del que l'alumnat ha dit al qüestionari previ.

**Fora d'abast**
- Orientació individual: ja es fa al torn de dubtes o en tutories.
- Explicar graus o cicles concrets un per un: es donen eines per buscar-los.

**Errors a evitar** (la xerrada fracassaria encara que «funcionés»)
- Dades errònies o caducades (dates, model de PAU). Totes han de tenir una font oficial enllaçada.
- Una xerrada que només serveixi per a qui va a la universitat. El camí d'FP ha de tenir el mateix pes.
- Dades personals de l'alumnat al repositori, que és públic (RGPD).
- Massa text a les diapositives. Ha de ser llenguatge clar, adaptat a l'alumnat.

## 3. Restriccions

- 30 minuts de xerrada: un nucli comú i 2-3 blocs a la carta.
- L'alumnat fa servir Chromebooks i mòbils, per tant la web és *mobile-first*.
- Publicació a GitHub Pages: `https://tomeu-cd100.github.io/<repo>/`. El repo ha de ser públic
  perquè Pages funcioni amb el pla gratuït. Està per confirmar.
- Qüestionari anònim. Les respostes es queden al Drive del docent i no entren al repo.

## 4. Enfocaments considerats (presentació)

| Opció | Avantatges | Inconvenients |
|---|---|---|
| **Web HTML a GitHub Pages** ✅ | Es pot consultar després des del mòbil; els blocs s'activen i es desactiven fàcilment; és l'eina habitual del docent | Per retocar-la cal tocar codi o demanar-ho a Claude |
| Google Slides | Edició directa i familiar | Es consulta malament al mòbil; els enllaços queden menys a mà |
| Gamma | Vistosa i ràpida | Menys control del contingut; depèn d'una eina externa |

**Triada: web a GitHub Pages** (decisió del docent), perquè la informació ha de servir fins al juny.

## 5. Peces i el que s'ha decidit

### 5.1 Context del projecte
- `CLAUDE.md` del projecte: propòsit, públic, restriccions (RGPD, mobile-first, català), estructura
  i flux de treball.
- `context/fonts.md`: dades del curs 2026-27 contrastades **a les fonts oficials** (Canal
  Universitats, Generalitat/FP, Ministeri, AGAUR), cada dada amb enllaç i data de consulta. Inclou:
  - model de PAU vigent (fases, matèries, durada, notes);
  - calendari 2027: PAU ordinària i extraordinària, preinscripció universitària, preinscripció de CFGS,
    beques;
  - nota d'accés i d'admissió, ponderacions, notes de tall de referència;
  - accés a CFGS amb el batxillerat; accés a la universitat amb un CFGS; reconeixement de crèdits;
  - ensenyaments artístics superiors i les seves proves específiques (alumnat de l'artístic);
  - beques i ajuts.
- La presentació **només** fa servir dades d'aquest fitxer.

### 5.2 Qüestionari previ (Google Form)
- Anònim, unes **8-10 preguntes** que es responen en 5 minuts al mòbil. Es crea i es penja al
  Classroom del grup amb l'skill `classroom-sync`.
- Esborrany de preguntes, que el constructor pot afinar:
  1. Modalitat de batxillerat (opció única).
  2. Què penses fer l'any vinent? (Grau universitari / CFGS / Ensenyaments artístics superiors /
     Treballar / No ho sé encara / Altres).
  3. Quina seguretat tens amb aquesta decisió? (escala 1-5).
  4. Faràs les PAU? (Sí / No / No ho sé).
  5. Què saps ja? (caselles: com es calcula la nota d'accés, què són les ponderacions, com funciona
     la preinscripció, accés a la universitat des d'un CFGS, beques…).
  6. Què t'agradaria que s'expliqués a la xerrada? (caselles amb els blocs de la presentació).
  7. Vas anar al Saló de l'Ensenyament? Et va ser útil? (opció única).
  8. Què et preocupa més ara mateix? (resposta oberta curta).
  9. Escriu un dubte concret que vulguis que es respongui (resposta oberta, opcional).
- Les preguntes 5 i 6 decideixen quins blocs entren. Les 8 i 9 alimenten el torn de dubtes.
- Calendari: es publica la primera setmana de gener i es tanca uns dies abans de la xerrada.

### 5.3 Presentació web
- **Web estàtica** (HTML + CSS + una mica de JS, sense dependències ni *build*). La disposició de
  les carpetes la decideix el constructor.
- **Dos modes en la mateixa pàgina:**
  - *Mode presentació:* diapositives a pantalla completa per al projector, amb fletxes o teclat
    per avançar.
  - *Mode consulta* (el que es fa servir per defecte al mòbil): pàgina amb desplaçament, índex de
    blocs, calendari i enllaços.
- **Blocs** (temps orientatiu):
  - **Nucli comú (~10 min, sempre):** el mapa de camins després del batxillerat i les passarel·les
    entre ells; el calendari 2027 en una línia de temps; tres consells per decidir.
  - **Bloc PAU (~7 min):** estructura, nota d'accés i d'admissió, ponderacions, exemple calculat.
  - **Bloc preinscripció universitària i notes de tall (~6 min).**
  - **Bloc CFGS (~7 min):** accés, preinscripció d'FP, FP dual, i després el pas a la universitat.
  - **Bloc ensenyaments artístics superiors (~5 min):** proves específiques i dates.
  - **Bloc beques (~4 min).**
  - **Bloc eines per buscar (~3 min):** cercadors oficials de graus i cicles.
- Qui fa la xerrada tria quins blocs a la carta es mostren segons el qüestionari, amb una llista de
  configuració fàcil d'editar. **En mode consulta es veuen tots els blocs**, perquè l'alumnat hi
  pugui tornar.
- Les diapositives són visuals i amb poc text. Els detalls i els enllaços es veuen en mode consulta.
- Al final hi ha una diapositiva de dubtes i on trobar l'orientador. No hi apareix cap dada personal.

## 6. Flux de treball

1. Desembre: context (`fonts.md`) i qüestionari a punt.
2. Primera setmana de gener: el qüestionari es penja al Classroom.
3. Unes setmanes abans de la xerrada: es llegeixen les respostes i es fa un resum agregat
   (fora del repo), i es trien els blocs.
4. Es tanca la presentació, es revisa i es publica.
5. Després de la xerrada: s'envia l'enllaç al Classroom.

## 7. El que queda en mans del constructor
- Disseny visual i tipografia (llegible al projector i al mòbil).
- La redacció final de les preguntes i les opcions del Form.
- Un exemple numèric de nota d'admissió amb xifres inventades.
- Una petita verificació automàtica (enllaços que funcionen, cap dada personal).

## 8. Decisions confirmades (2026-12-14)
- **Repositori:** `orientacio-2batx`, **públic** (GitHub Pages).
- **Qüestionari:** el penja el **tutor** al Classroom del grup. Es lliura el Form creat amb el
  connector de Google Drive (o com a especificació per crear-lo a mà) i se'n facilita l'enllaç.
  No es fa servir la publicació directa a Classroom.
- **Data de la xerrada:** encara per decidir (gener del 2027). La data de tancament del qüestionari
  es fixarà quan se sàpiga.
