// Seleccionamos el botón y la navegación del menú.
const botonMenu = document.querySelector(".menu-boton");
const navegacion = document.querySelector(".navegacion");

// Al pulsar el botón, abrimos o cerramos el menú.
botonMenu.addEventListener("click", () => {
  const menuAbierto = botonMenu.getAttribute("aria-expanded") === "true";

  botonMenu.setAttribute("aria-expanded", !menuAbierto);
  navegacion.classList.toggle("navegacion-abierta");
});