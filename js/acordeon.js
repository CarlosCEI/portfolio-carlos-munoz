// Agrupamos el código del acordeón para no dejar variables globales.
(function () {
  const seccionTrayectoria = document.querySelector(".trayectoria");

  // Comprobamos que la página tenga la sección de trayectoria.
  if (!seccionTrayectoria) {
    return;
  }

  const botonAcordeon =
    seccionTrayectoria.querySelector(".acordeon-boton");
  const contenidoAcordeon =
    seccionTrayectoria.querySelector(".acordeon-contenido");

  // Abrimos o cerramos la lista de tareas.
  function handleAccordionClick() {
    const isOpen =
      botonAcordeon.getAttribute("aria-expanded") === "true";

    botonAcordeon.setAttribute("aria-expanded", !isOpen);
    contenidoAcordeon.hidden = isOpen;
  }

  botonAcordeon.addEventListener("click", handleAccordionClick);
})();