let visitas = 0;
const contador = document.getElementById("contador");
document.getElementById("boton").addEventListener("click", () => {
  visitas++;
  contador.textContent = visitas;
});
console.log("WebStream Solutions cargada correctamente");
