// Crea el Google Form anònim del qüestionari previ a partir de preguntes.json.
// NO el penja a Classroom: l'enllaç per respondre el passa el docent al tutor.
//
// Reutilitza l'OAuth i els helpers del pipeline de Robòtica (classroom-sync).
// Ús (des de qualsevol carpeta):
//   node questionari/crear_form.mjs           -> simulació: mostra què es crearia
//   node questionari/crear_form.mjs --aplica  -> crea el Form al Drive del docent
// L'enllaç es desa a questionari/form.json (no conté dades de l'alumnat).
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE = 'C:/Users/briera2/Documents/Curs 2627 1 Batx Robotica/Material Classroom';
const def = JSON.parse(fs.readFileSync(path.join(AQUI, 'preguntes.json'), 'utf8'));
const SORTIDA = path.join(AQUI, 'form.json');

console.log(`${def.titol}\n`);
def.items.forEach(it => console.log(`  ${it.titol}${it.required === false ? ' (opcional)' : ''}`));

if (!process.argv.includes('--aplica')) {
  console.log('\nSimulació: res creat. Afegeix --aplica per crear el Form.');
  process.exit(0);
}
if (fs.existsSync(SORTIDA)) {
  console.log(`\nJa existeix ${SORTIDA}: no es crea un Form duplicat.`);
  process.exit(0);
}

// La llibreria resol googleapis des del seu node_modules.
const lib = await import(pathToFileURL(path.join(PIPELINE, '_form_sa_lib.js')).href);
const { google } = await import(pathToFileURL(path.join(PIPELINE, 'node_modules/googleapis/build/src/index.js')).href);
const forms = google.forms({ version: 'v1', auth: await lib.getAuthClient() });

const creat = await lib.ambReintents(() => forms.forms.create({
  requestBody: { info: { title: def.titol, documentTitle: def.titol } }
}), 'crear Form');
const formId = creat.data.formId;

const requests = [
  { updateFormInfo: { info: { description: def.descripcio }, updateMask: 'description' } },
  { updateSettings: { settings: { emailCollectionType: 'DO_NOT_COLLECT' }, updateMask: 'emailCollectionType' } },
  ...def.items.map((it, i) => lib.itemToRequest({ required: true, ...it }, i))
];
await lib.ambReintents(() => forms.forms.batchUpdate({ formId, requestBody: { requests } }), 'afegir preguntes');

// Amb googleapis 144 (pipeline de Robòtica) no existeix setPublishSettings i el
// Form ja neix publicat i acceptant respostes (comprovat 2026-12-14). Si una versió
// nova el fa néixer sense publicar, aquest bloc l'obre a respostes.
if (typeof forms.forms.setPublishSettings === 'function') {
  await lib.ambReintents(() => forms.forms.setPublishSettings({
    formId,
    requestBody: { publishSettings: { publishState: { isPublished: true, isAcceptingResponses: true } } }
  }), 'publicar Form');
}

const { data } = await forms.forms.get({ formId });
const res = {
  formId,
  editar: `https://docs.google.com/forms/d/${formId}/edit`,
  respondre: data.responderUri
};
fs.writeFileSync(SORTIDA, JSON.stringify(res, null, 2) + '\n');
console.log('\n✅ Form creat:', res);
