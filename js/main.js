/* ==========================================================================
   LOS DÍAS FLOREADOS - EFECTOS INTERACTIVOS
   ==========================================================================
   Script ligero en JavaScript puro (sin librerías externas).
   Incluye:
     1. Animación suave de entrada para el logo y los botones.
     2. Año automático en el pie de página.
     3. Efecto parallax sutil al mover el mouse sobre el fondo.
     4. Partículas de nieve sutiles acorde al paisaje del videoclip.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Configuración rápida para ajustar los efectos fácilmente
  const CONFIG = {
    activarParallax: true,
    intensidadParallax: 14, // Pixeles máximos de desplazamiento del fondo
    activarNieve: true,
    cantidadCopos: 45       // Cantidad de partículas de nieve en pantalla
  };

  // Comprobamos si el usuario prefiere reducir animaciones en su sistema
  const prefiereMovimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  iniciarAnioFooter();
  iniciarAnimacionEntrada();

  if (!prefiereMovimientoReducido) {
    if (CONFIG.activarParallax) {
      iniciarParallax(CONFIG.intensidadParallax);
    }
    if (CONFIG.activarNieve) {
      iniciarNieve(CONFIG.cantidadCopos);
    }
  }
});

/**
 * Coloca el año actual automáticamente en el pie de página.
 */
function iniciarAnioFooter() {
  const elementoAnio = document.getElementById("anio-actual");
  if (elementoAnio) {
    elementoAnio.textContent = new Date().getFullYear();
  }
}

/**
 * Activa la aparición gradual del logo y los botones al cargar la página.
 */
function iniciarAnimacionEntrada() {
  const elementos = document.querySelectorAll(".animar-entrada");
  // Usamos requestAnimationFrame para asegurar que el navegador aplique la transición
  requestAnimationFrame(() => {
    elementos.forEach((el) => el.classList.add("visible"));
  });
}

/**
 * Mueve sutilmente la imagen de fondo según la posición del mouse.
 * Solo se activa en dispositivos con puntero (computadores).
 * @param {number} intensidad - Desplazamiento máximo en píxeles.
 */
function iniciarParallax(intensidad) {
  const fondo = document.getElementById("fondo-parallax");
  const tieneMouse = window.matchMedia("(pointer: fine)").matches;

  if (!fondo || !tieneMouse) return;

  window.addEventListener("mousemove", (evento) => {
    // Calculamos la posición normalizada entre -0.5 y 0.5
    const x = evento.clientX / window.innerWidth - 0.5;
    const y = evento.clientY / window.innerHeight - 0.5;

    const moverX = -(x * intensidad);
    const moverY = -(y * intensidad);

    fondo.style.transform = `scale(1.02) translate3d(${moverX}px, ${moverY}px, 0)`;
  });
}

/**
 * Dibuja un efecto sutil de nieve cayendo en un elemento <canvas>.
 * @param {number} cantidad - Número de copos en pantalla.
 */
function iniciarNieve(cantidad) {
  const canvas = document.getElementById("particulas-nieve");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let ancho = (canvas.width = window.innerWidth);
  let alto = (canvas.height = window.innerHeight);

  // Creamos los copos con posición, tamaño y velocidad aleatorios
  const copos = Array.from({ length: cantidad }, () => crearCopo(ancho, alto, true));

  // Actualizamos el tamaño del lienzo si el usuario redimensiona la ventana
  window.addEventListener("resize", () => {
    ancho = canvas.width = window.innerWidth;
    alto = canvas.height = window.innerHeight;
  });

  function animar() {
    ctx.clearRect(0, 0, ancho, alto);

    for (const copo of copos) {
      copo.y += copo.velocidadY;
      copo.x += copo.velocidadX + Math.sin(copo.y * 0.01) * 0.25;

      // Si el copo sale por abajo, vuelve a aparecer arriba
      if (copo.y > alto + 5) {
        Object.assign(copo, crearCopo(ancho, alto, false));
      }

      // Dibujamos el copo como un círculo suave semi-transparente
      ctx.beginPath();
      ctx.arc(copo.x, copo.y, copo.radio, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${copo.opacidad})`;
      ctx.fill();
    }

    requestAnimationFrame(animar);
  }

  animar();
}

/**
 * Genera un copo de nieve con propiedades aleatorias.
 */
function crearCopo(ancho, alto, inicioAleatorio) {
  return {
    x: Math.random() * ancho,
    y: inicioAleatorio ? Math.random() * alto : -10,
    radio: Math.random() * 1.8 + 0.7,
    velocidadY: Math.random() * 0.65 + 0.3,
    velocidadX: (Math.random() - 0.5) * 0.3,
    opacidad: Math.random() * 0.45 + 0.15
  };
}
