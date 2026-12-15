// Mode presentació: projecta les .diapo del nucli i dels blocs de BLOCS_ACTIUS,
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
    }).flatMap(function (s) { return Array.from(s.querySelectorAll('.diapo')); });
  }

  function mostra(n) {
    i = Math.max(0, Math.min(n, diapos.length - 1));
    diapos.forEach(function (d, k) { d.classList.toggle('actual', k === i); });
    comptador.textContent = (i + 1) + ' / ' + diapos.length;
  }

  function comenca() {
    diapos = triaDiapos();
    document.body.classList.add('presentant');
    comptador.hidden = false;
    mostra(0);
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  }

  function acaba() {
    document.body.classList.remove('presentant');
    diapos.forEach(function (d) { d.classList.remove('actual'); });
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
    if (!presentant() || e.target.closest('a, button')) return;
    mostra(e.clientX > window.innerWidth / 2 ? i + 1 : i - 1);
  });

  // ?presentar=N obre directament la diapositiva N, sense pantalla completa.
  const inicial = parseInt(new URLSearchParams(location.search).get('presentar'), 10);
  if (inicial > 0) {
    diapos = triaDiapos();
    document.body.classList.add('presentant');
    comptador.hidden = false;
    mostra(inicial - 1);
  }

  // Si se surt de pantalla completa amb el navegador, es torna al mode consulta.
  document.addEventListener('fullscreenchange', function () {
    if (!document.fullscreenElement && presentant()) acaba();
  });
})();
