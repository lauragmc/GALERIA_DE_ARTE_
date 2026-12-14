// 1. FUNCIÓN PARA VALIDAR LOS CAMPOS OBLIGATORIOS
function validarCampos() {

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const tipo = document.getElementById("tipo").value;

    if (nombre === "" || correo === "" ||
        telefono === "" || mensaje === "" || tipo === "") {

        return false;

    }

    return true;
}

// 2. FUNCIÓN PARA DETECTAR COMPRA O VENTA
function detectarTipo() {

    const mensaje = document.getElementById("mensaje").value.toLowerCase();
    const tipo = document.getElementById("tipo");

    if (mensaje.includes("compra")) {

        tipo.value = "Compra";

    } else if (mensaje.includes("venta")) {

        tipo.value = "Venta";

    }

}

// 3. FUNCIÓN PARA MOSTRAR MENSAJES
function mostrarMensaje(texto, color) {

    const resultado = document.getElementById("resultadoFormulario");

    resultado.textContent = texto;
    resultado.style.color = color;

}

// 4. FUNCIÓN PARA LIMPIAR EL FORMULARIO
function limpiarFormulario() {

    document.getElementById("formularioContacto").reset();

}

// 5. FUNCIÓN PARA PROCESAR EL ENVÍO
function enviarFormulario(evento) {

    evento.preventDefault();

    if (validarCampos()) {

        mostrarMensaje(
            "¡Mensaje enviado correctamente! Gracias por contactarnos.",
            "green"
        );

        limpiarFormulario();

    } else {

        mostrarMensaje(
            "Error: debes completar todos los campos obligatorios.",
            "red"
        );

    }

}

// ACTIVAR LOS EVENTOS DEL FORMULARIO
document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("mensaje")
        .addEventListener("input", detectarTipo);

    document.getElementById("formularioContacto")
        .addEventListener("submit", enviarFormulario);

});