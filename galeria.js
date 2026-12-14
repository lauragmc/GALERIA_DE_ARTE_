// 1. FUNCIÓN PARA MOSTRAR LOS DETALLES DE UNA OBRA
function mostrarDetalles(titulo, descripcion) {
    document.getElementById("modalTitulo").textContent = titulo;
    document.getElementById("modalDescripcion").textContent = descripcion;

    document.getElementById("modal").style.display = "flex";
}

// 2. FUNCIÓN PARA CERRAR LA VENTANA MODAL
function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}

// 3. FUNCIÓN PARA ELIMINAR UNA OBRA
function eliminarObra(boton) {
    const obra = boton.closest(".obra");

    if (confirm("¿Estás seguro de que deseas eliminar esta imagen?")) {
        obra.remove();
        alert("La imagen fue eliminada correctamente.");
    }
}

// 4. FUNCIÓN PARA ACTIVAR LOS BOTONES DE DETALLES
function activarBotonesDetalles() {
    const botones = document.querySelectorAll(".btn-detalles");

    botones.forEach(function(boton) {
        boton.addEventListener("click", function() {
            const titulo = boton.dataset.titulo;
            const descripcion = boton.dataset.descripcion;

            mostrarDetalles(titulo, descripcion);
        });
    });
}

// 5. FUNCIÓN PARA ACTIVAR LOS BOTONES DE ELIMINAR
function activarBotonesEliminar() {
    const botones = document.querySelectorAll(".btn-eliminar");

    botones.forEach(function(boton) {
        boton.addEventListener("click", function() {
            eliminarObra(boton);
        });
    });
}

// INICIAR LAS FUNCIONES CUANDO CARGUE LA PÁGINA
document.addEventListener("DOMContentLoaded", function() {

    activarBotonesDetalles();

    activarBotonesEliminar();

    document.getElementById("cerrarModal")
        .addEventListener("click", cerrarModal);

});