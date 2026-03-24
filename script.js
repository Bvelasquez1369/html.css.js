console.log("Aquí estoy de verdad que si estoy");

let contador = 0;
const contadorDisplay = document.getElementById("contadorDisplay");
const btnIncrementar = document.getElementById("btnIncrementar");
const btnDecrementar = document.getElementById("btnDecrementar");

// Función para actualizar el display del contador y el color
function actualizarContador() {
    contadorDisplay.textContent = contador;
    
    // Cambiar color cuando contador >= 10
    if (contador >= 10) {
        contadorDisplay.classList.add("contador-alerta");
    } else {
        contadorDisplay.classList.remove("contador-alerta");
    }
}

// Evento para incrementar
btnIncrementar.addEventListener("click", function() {
    contador++;
    console.log(`Contador incrementado a: ${contador}`);
    actualizarContador();
});

// Evento para decrementar
btnDecrementar.addEventListener("click", function() {
    contador--;
    console.log(`Contador decrementado a: ${contador}`);
    actualizarContador();
});

const htmlCheck = document.getElementById("htmlCheck");
const cssCheck = document.getElementById("cssCheck");
const jsCheck = document.getElementById("jsCheck");
const gitCheck = document.getElementById("gitCheck");
const sqlCheck = document.getElementById("sqlCheck");
const btnMostrar = document.getElementById("btnMostrar");
const seleccionadasParrafo = document.getElementById("seleccionadas");

btnMostrar.addEventListener("click", function() {
    console.log("Click en el botón de mostrar tecnologías");
    
    const seleccionadas = [];
    if (htmlCheck.checked) seleccionadas.push("HTML");
    if (cssCheck.checked) seleccionadas.push("CSS");
    if (jsCheck.checked) seleccionadas.push("JavaScript");
    if (gitCheck.checked) seleccionadas.push("Git");
    if (sqlCheck.checked) seleccionadas.push("SQL");
    
    if (seleccionadas.length === 0) {
        seleccionadasParrafo.textContent = "No has seleccionado ninguna tecnología.";
    } else {
        seleccionadasParrafo.textContent = `Has seleccionado: ${seleccionadas.join(", ")}`;
    }
});

// Opcional: Inicializar
actualizarContador();