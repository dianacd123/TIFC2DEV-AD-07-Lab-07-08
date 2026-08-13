const formulario = document.getElementById("formulario");
const alerta = document.getElementById("alerta");

formulario.addEventListener("submit", function(event) {

  event.preventDefault();

  alerta.classList.remove("d-none");

});