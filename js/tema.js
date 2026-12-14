// Aplica el tema abans de pintar la pàgina. ?tema=nom té prioritat sobre TEMA (config.js).
(function () {
  const TEMES = ['metro', 'nit', 'sorra', 'fresc', 'pastel'];
  const demanat = new URLSearchParams(location.search).get('tema');
  const tema = TEMES.includes(demanat) ? demanat : (typeof TEMA !== 'undefined' ? TEMA : 'metro');
  if (tema !== 'metro') document.documentElement.dataset.tema = tema;
})();
