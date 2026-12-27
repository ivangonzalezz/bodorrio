const entrada = document.querySelector('#entrada');
const sobre = document.querySelector('#sobre');
const cuerpoSobre = document.querySelector('.cuerpo-sobre');
const invitacion = document.querySelector('#invitacion');
const nombres = document.querySelector('#nombres');
const repetir = document.querySelector('#repetir');
const colorNavegador = document.querySelector('meta[name="theme-color"]');
const colorSobre = colorNavegador.content;
const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
let cierreDeApertura;

function mostrarSobre() {
  window.scrollTo(0, 0);
  invitacion.inert = true;
  entrada.classList.remove('abriendo');
  entrada.hidden = false;
  document.documentElement.classList.add('sobre-visible');
  colorNavegador.content = colorSobre;
  sobre.removeAttribute('aria-disabled');
  sobre.setAttribute('aria-expanded', 'false');
}

function mostrarInvitacion() {
  window.clearTimeout(cierreDeApertura);
  entrada.hidden = true;
  invitacion.inert = false;
  document.documentElement.classList.remove('sobre-visible');
  colorNavegador.content = '#f7eedc';
  window.scrollTo(0, 0);
  if (document.activeElement === sobre || document.activeElement === document.body) {
    nombres.focus({ preventScroll: true });
  }
}

cuerpoSobre.addEventListener('animationend', evento => {
  if (evento.animationName === 'bajar-sobre') mostrarInvitacion();
});

sobre.addEventListener('click', () => {
  if (sobre.getAttribute('aria-expanded') === 'true') return;
  sobre.setAttribute('aria-expanded', 'true');
  sobre.setAttribute('aria-disabled', 'true');

  if (movimientoReducido.matches) {
    mostrarInvitacion();
    return;
  }

  entrada.classList.add('abriendo');
  // Garantiza el acceso aunque el navegador no entregue el evento de fin.
  cierreDeApertura = window.setTimeout(mostrarInvitacion, 3600);
});

repetir.addEventListener('click', () => {
  mostrarSobre();
  sobre.focus({ preventScroll: true });
});

repetir.hidden = false;
mostrarSobre();
