// Seleccionamos las tarjetas, los puntos y los botones del slider.
const tarjetasProyecto = document.querySelectorAll(".slider-proyecto");
const puntosProyecto = document.querySelectorAll(".slider-proyectos-punto");
const botonAnterior = document.querySelector(".slider-proyectos-anterior");
const botonSiguiente = document.querySelector(".slider-proyectos-siguiente");

let proyectoActual = 0;

// Mostramos el proyecto seleccionado y actualizamos los puntos.
const mostrarProyecto = () => {
  tarjetasProyecto.forEach((tarjeta, indice) => {
    tarjeta.classList.remove("isVisible");
    tarjeta.setAttribute("aria-hidden", "true");
    tarjeta.setAttribute(
      "aria-label",
      `Proyecto ${indice + 1} de ${tarjetasProyecto.length}`
    );

    puntosProyecto[indice].classList.remove("isActive");
    puntosProyecto[indice].removeAttribute("aria-current");
  });

  tarjetasProyecto[proyectoActual].classList.add("isVisible");
  tarjetasProyecto[proyectoActual].setAttribute("aria-hidden", "false");

  puntosProyecto[proyectoActual].classList.add("isActive");
  puntosProyecto[proyectoActual].setAttribute("aria-current", "true");
};

// Avanzamos al proyecto siguiente y volvemos al primero al llegar al final.
botonSiguiente.addEventListener("click", () => {
  proyectoActual++;

  if (proyectoActual >= tarjetasProyecto.length) {
    proyectoActual = 0;
  }

  mostrarProyecto();
});

// Retrocedemos al proyecto anterior y volvemos al último si hace falta.
botonAnterior.addEventListener("click", () => {
  proyectoActual--;

  if (proyectoActual < 0) {
    proyectoActual = tarjetasProyecto.length - 1;
  }

  mostrarProyecto();
});

// Cada punto permite mostrar directamente su proyecto.
puntosProyecto.forEach((punto, indice) => {
  punto.addEventListener("click", () => {
    proyectoActual = indice;
    mostrarProyecto();
  });
});