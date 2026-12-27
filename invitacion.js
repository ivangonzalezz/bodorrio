const entrada = document.querySelector('#entrada');
const sobre = document.querySelector('#sobre');
const cuerpoSobre = document.querySelector('.cuerpo-sobre');
const invitacion = document.querySelector('#invitacion');
const nombres = document.querySelector('#nombres');
const colorNavegador = document.querySelector('meta[name="theme-color"]');
const colorSobre = colorNavegador.content;
const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
let cierreDeApertura;

function mostrarSobre() {
  window.scrollTo(0, 0);
  invitacion.inert = true;
  entrada.classList.remove('abriendo');
  entrada.hidden = false;
  document.documentElement.classList.add('sobre-visible', 'sobre-cerrado');
  colorNavegador.content = colorSobre;
  sobre.removeAttribute('aria-disabled');
  sobre.setAttribute('aria-expanded', 'false');
}

function habilitarInvitacion() {
  invitacion.inert = false;
  document.documentElement.classList.remove('sobre-cerrado');
}

function mostrarInvitacion() {
  window.clearTimeout(cierreDeApertura);
  entrada.hidden = true;
  habilitarInvitacion();
  document.documentElement.classList.remove('sobre-visible');
  colorNavegador.content = '#f7eedc';
  if (document.activeElement === sobre || document.activeElement === document.body) {
    nombres.focus({ preventScroll: true });
  }
}

cuerpoSobre.addEventListener('animationstart', evento => {
  if (evento.animationName === 'bajar-sobre') habilitarInvitacion();
});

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

mostrarSobre();
