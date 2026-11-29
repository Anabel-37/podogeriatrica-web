/**
 * ==========================================================================
 * PODOGERIÁTRICA · Capacitación y Certificaciones
 * Lógica interactiva en JavaScript Vanilla (ES6+, sin dependencias externas)
 * Funcionalidades:
 *  1. Menú móvil accesible y resaltado de sección activa
 *  2. Carruseles manuales independientes y accesibles (Cursos y Módulos)
 *  3. Acordeón accesible para Preguntas Frecuentes
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. MENÚ MÓVIL Y NAVEGACIÓN ACTIVA
     ======================================================================== */
  const botonMenuMovil = document.getElementById('boton-menu-movil');
  const navPrincipal = document.getElementById('nav-principal');
  const enlacesNav = document.querySelectorAll('.nav-enlace');

  if (botonMenuMovil && navPrincipal) {
    const cerrarMenuMovil = () => {
      navPrincipal.classList.remove('abierto');
      botonMenuMovil.setAttribute('aria-expanded', 'false');
    };

    botonMenuMovil.addEventListener('click', () => {
      const estaAbierto = navPrincipal.classList.toggle('abierto');
      botonMenuMovil.setAttribute('aria-expanded', String(estaAbierto));
    });

    navPrincipal.querySelectorAll('a').forEach((enlace) => {
      enlace.addEventListener('click', cerrarMenuMovil);
    });

    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' && navPrincipal.classList.contains('abierto')) {
        cerrarMenuMovil();
        botonMenuMovil.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024 && navPrincipal.classList.contains('abierto')) {
        cerrarMenuMovil();
      }
    });
  }

  const secciones = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && secciones.length > 0 && enlacesNav.length > 0) {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            const idActual = entrada.target.getAttribute('id');
            enlacesNav.forEach((enlace) => {
              enlace.classList.toggle(
                'activo',
                enlace.getAttribute('href') === `#${idActual}`
              );
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    secciones.forEach((seccion) => observador.observe(seccion));
  }

  /* ========================================================================
     2. CARRUSELES MANUALES INDEPENDIENTES Y ACCESIBLES (SIN AUTOPLAY)
     ======================================================================== */
  const carruseles = document.querySelectorAll('.carrusel');

  carruseles.forEach((carrusel) => {
    const slides = Array.from(carrusel.querySelectorAll('.carrusel-slide'));
    const puntos = Array.from(carrusel.querySelectorAll('.carrusel-punto'));
    const btnAnterior = carrusel.querySelector('.carrusel-anterior');
    const btnSiguiente = carrusel.querySelector('.carrusel-siguiente');
    const visor = carrusel.querySelector('.carrusel-visor');
    const contador = carrusel.querySelector('.carrusel-contador');

    if (slides.length === 0) return;

    let indiceActual = 0;

    const mostrarSlide = (nuevoIndice) => {
      const total = slides.length;
      indiceActual = ((nuevoIndice % total) + total) % total;

      slides.forEach((slide, idx) => {
        const esActivo = idx === indiceActual;
        slide.classList.toggle('activo', esActivo);
        if (esActivo) {
          slide.removeAttribute('hidden');
        } else {
          slide.setAttribute('hidden', '');
        }
      });

      puntos.forEach((punto, idx) => {
        const esActivo = idx === indiceActual;
        punto.classList.toggle('activo', esActivo);
        punto.setAttribute('aria-selected', String(esActivo));
      });

      if (contador) {
        contador.textContent = `${indiceActual + 1} / ${total}`;
      }
    };

    if (btnAnterior) {
      btnAnterior.addEventListener('click', () => {
        mostrarSlide(indiceActual - 1);
      });
    }

    if (btnSiguiente) {
      btnSiguiente.addEventListener('click', () => {
        mostrarSlide(indiceActual + 1);
      });
    }

    puntos.forEach((punto, idx) => {
      punto.addEventListener('click', () => {
        mostrarSlide(idx);
      });
    });

    // Navegación accesible por teclado
    const manejarTeclado = (evento) => {
      if (evento.key === 'ArrowLeft') {
        evento.preventDefault();
        mostrarSlide(indiceActual - 1);
      } else if (evento.key === 'ArrowRight') {
        evento.preventDefault();
        mostrarSlide(indiceActual + 1);
      } else if (evento.key === 'Home') {
        evento.preventDefault();
        mostrarSlide(0);
      } else if (evento.key === 'End') {
        evento.preventDefault();
        mostrarSlide(slides.length - 1);
      }
    };

    if (visor) {
      visor.addEventListener('keydown', manejarTeclado);

      // Deslizamiento táctil manual en pantallas móviles
      let inicioX = 0;
      let finX = 0;

      visor.addEventListener(
        'touchstart',
        (evento) => {
          inicioX = evento.changedTouches[0].clientX;
        },
        { passive: true }
      );

      visor.addEventListener(
        'touchend',
        (evento) => {
          finX = evento.changedTouches[0].clientX;
          const diferencia = inicioX - finX;
          if (Math.abs(diferencia) >= 45) {
            mostrarSlide(diferencia > 0 ? indiceActual + 1 : indiceActual - 1);
          }
        },
        { passive: true }
      );
    }

    const contenedorPuntos = carrusel.querySelector('.carrusel-indicadores');
    if (contenedorPuntos) {
      contenedorPuntos.addEventListener('keydown', manejarTeclado);
    }

    mostrarSlide(0);
  });

  /* ========================================================================
     3. ACORDEÓN ACCESIBLE DE PREGUNTAS FRECUENTES
     ======================================================================== */
  const itemsFaq = Array.from(document.querySelectorAll('.faq-item'));

  itemsFaq.forEach((item) => {
    const boton = item.querySelector('.faq-pregunta');
    const panel = item.querySelector('.faq-respuesta');

    if (!boton || !panel) return;

    boton.addEventListener('click', () => {
      const estabaAbierto = boton.getAttribute('aria-expanded') === 'true';

      itemsFaq.forEach((otroItem) => {
        const otroBoton = otroItem.querySelector('.faq-pregunta');
        const otroPanel = otroItem.querySelector('.faq-respuesta');
        otroItem.classList.remove('abierto');
        if (otroBoton) otroBoton.setAttribute('aria-expanded', 'false');
        if (otroPanel) otroPanel.setAttribute('hidden', '');
      });

      if (!estabaAbierto) {
        item.classList.add('abierto');
        boton.setAttribute('aria-expanded', 'true');
        panel.removeAttribute('hidden');
      }
    });
  });
});
