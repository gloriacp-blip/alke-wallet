// LOGIN
$("#formLogin").on("submit", function (e) {
    e.preventDefault();

    let usuario = $("#usuario").val();
    let clave = $("#clave").val();

    if (usuario === "admin" && clave === "1234") {
        window.location.href = "menu.html";
    } else {
        $("#mensajeError").removeClass("d-none");
    }
});


// SALDO
let saldo = 0;
let movimientos = [];


// DEPOSITAR
$("#btnDepositar").on("click", function () {
    let monto = Number($("#montoDeposito").val());

    if (monto > 0) {
        saldo += monto;
        movimientos.push(`Depósito de ${monto} CLP`);
        $("#saldo").text(saldo);
    }
});


// ENVIAR DINERO
$("#btnEnviarDinero").on("click", function () {
    let monto = Number($("#montoEnvio").val());

    if (monto <= 0) {
        alert("Ingrese un monto válido");
        return;
    }

    if (monto > saldo) {
        alert("Saldo insuficiente");
        return;
    }

    saldo -= monto;
    movimientos.push(`Envío de ${monto} CLP`);
    alert("Envío realizado con éxito");
});


// AUTOCOMPLETAR
const contactos = ["Juan Pérez", "Ana López", "Carlos Díaz"];

$("#buscarContacto").on("keyup", function () {
    let texto = $(this).val().toLowerCase();
    let coincidencias = contactos.filter(c => c.toLowerCase().includes(texto));
    console.log("Coincidencias:", coincidencias);
});


// MOVIMIENTOS
if ($("#listaMovimientos").length) {
    movimientos.forEach(m => {
        $("#listaMovimientos").append(`<li class="list-group-item">${m}</li>`);
    });
}
