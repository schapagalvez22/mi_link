// MyLinks · avisos no intrusivos para desarrollo.
// Lista en consola los datos marcados con data-pendiente que aún
// deben reemplazarse por valores reales (spec-sheet §9).
{
  const pendientes = [...document.querySelectorAll('[data-pendiente]')]
    .map(el => `${el.dataset.pendiente}: ${el.getAttribute('href') || el.textContent.trim()}`);

  if (pendientes.length) {
    console.warn('[MyLinks] Datos pendientes de reemplazar:\n- ' + pendientes.join('\n- '));
  }
}
