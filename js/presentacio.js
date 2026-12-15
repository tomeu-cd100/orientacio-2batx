// Mode presentació: projecta les .diapo i els .detall del nucli i dels blocs de BLOCS_ACTIUS,
// en l'ordre del document. Tecla P o botó per començar; ← → / espai / clic per
// avançar; Esc per sortir. El mode consulta (per defecte) ho mostra tot.
(function () {
  const BLOCS_CARTA = ['pau', 'preinscripcio', 'cfgs', 'artistics', 'beques', 'eines', 'frequents'];
  const configurats = (typeof BLOCS_ACTIUS !== 'undefined' && Array.isArray(BLOCS_ACTIUS)) ? BLOCS_ACTIUS : [];
  const actius = configurats.filter(function (b) {
    const ok = BLOCS_CARTA.includes(b);
    if (!ok) console.warn('[presentació] BLOCS_ACTIUS conté «' + b + '», que no és cap bloc: s\'ignora.');
    return ok;
  });

  const comptador = document.getElementById('comptador');
  let diapos = [];
  let i = 0;

  function triaDiapos() {
    return Array.from(document.querySelectorAll('.bloc')).filter(function (s) {
      const b = s.dataset.bloc;
      return b === 'nucli' || actius.includes(b);
    }).flatMap(function (s) { return Array.from(s.querySelectorAll('.diapo, .detall')); });
  }

  // Redueix la lletra de la diapositiva fins que hi cap tot, sigui quina sigui la pantalla.
  function encaixa() {
    const d = diapos[i];
    if (!d || !document.body.classList.contains('presentant')) return;
    let escala = 1;
    d.style.setProperty('--escala', escala);
    while ((d.scrollHeight > d.clientHeight + 1 || d.scrollWidth > d.clientWidth + 1) && escala > 0.4) {
      escala -= 0.03;
      d.style.setProperty('--escala', escala);
    }
  }

  function tancaPreguntes() {
    document.querySelectorAll('.preguntes details[open]').forEach(function (p) { p.open = false; });
  }

  // Els .detall es comporten com una .diapo només mentre es presenta.
  function prepara() {
    diapos = triaDiapos();
    document.querySelectorAll('.detall').forEach(function (d) { d.classList.add('diapo'); });
    document.body.classList.add('presentant');
    tancaPreguntes();
    comptador.hidden = false;
  }

  function mostra(n) {
    const abans = i;
    i = Math.max(0, Math.min(n, diapos.length - 1));
    if (i !== abans) tancaPreguntes();
    diapos.forEach(function (d, k) { d.classList.toggle('actual', k === i); });
    comptador.textContent = (i + 1) + ' / ' + diapos.length;
    encaixa();
  }

  function comenca() {
    prepara();
    mostra(i);  // reprèn on era (Inici torna a la primera)
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  }

  function acaba() {
    document.body.classList.remove('presentant');
    diapos.forEach(function (d) { d.classList.remove('actual'); });
    document.querySelectorAll('.detall').forEach(function (d) { d.classList.remove('diapo'); });
    comptador.hidden = true;
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  }

  const presentant = function () { return document.body.classList.contains('presentant'); };

  document.getElementById('presentar').addEventListener('click', comenca);

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (!presentant()) {
      if (e.key === 'p' || e.key === 'P') comenca();
      return;
    }
    if (e.repeat) { e.preventDefault(); return; }  // tecla mantinguda: no salta diapositives
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); mostra(i + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); mostra(i - 1); }
    else if (e.key === 'Home') mostra(0);
    else if (e.key === 'End') mostra(diapos.length - 1);
    else if (e.key === 'Escape') acaba();
  });

  // Clic: meitat dreta avança, meitat esquerra torna (els enllaços funcionen igual).
  document.addEventListener('click', function (e) {
    if (!presentant()) return;
    const intern = e.target.closest('a[href^="#"]');
    if (intern) {  // enllaç intern: va a la primera diapositiva d'aquell bloc
      const desti = document.querySelector(intern.getAttribute('href'));
      const k = diapos.findIndex(function (d) { return desti && desti.contains(d); });
      e.preventDefault();
      if (k >= 0) mostra(k);
      return;
    }
    if (e.target.closest('a, button, summary')) return;
    mostra(e.clientX > window.innerWidth / 2 ? i + 1 : i - 1);
  });

  // ?presentar=N obre directament la diapositiva N, sense pantalla completa.
  const inicial = parseInt(new URLSearchParams(location.search).get('presentar'), 10);
  if (inicial > 0) {
    prepara();
    mostra(inicial - 1);
  }

  // La mida canvia en entrar a pantalla completa, en carregar les lletres i en obrir una pregunta.
  window.addEventListener('resize', encaixa);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(encaixa);
  document.querySelectorAll('.preguntes details').forEach(function (p) { p.addEventListener('toggle', encaixa); });

  // Si se surt de pantalla completa amb el navegador, es torna al mode consulta.
  document.addEventListener('fullscreenchange', function () {
    if (!document.fullscreenElement && presentant()) acaba();
  });
})();
