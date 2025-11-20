// ==============================
//   CARGAR MENÚ Y FOOTER
// ==============================
$(document).ready(function () {
    $("#menu").load("menu.html");
    $("#footer").load("footer.html");

    protegerPaginas();  
    initLogin();
    actualizarSaldo();
    cargarTransaccionesEnTabla();
    initDeposit();
    initSendMoney();
});


// ==============================
//   PROTECCIÓN UNIVERSAL
// ==============================
function protegerPaginas() {
    let page = window.location.pathname.split("/").pop();

    if (page === "") {
        page = "index.html";
    }

    const paginasPublicas = ["login.html", "register.html"];

    if (!paginasPublicas.includes(page)) {
        if (!localStorage.getItem("userLogged")) {
            window.location.href = "login.html";
        }
    }
}


// ==============================
//   LOGIN
// ==============================
function initLogin() {
    const loginBtn = document.getElementById("btnLogin");
    if (!loginBtn) return;

    loginBtn.addEventListener("click", function () {
        const user = document.getElementById("user").value.trim();
        const pass = document.getElementById("pass").value.trim();

        if (user === "admin" && pass === "1234") {

            localStorage.setItem("userLogged", "true");

            if (!localStorage.getItem("saldo")) {
                localStorage.setItem("saldo", "0");
            }

            window.location.href = "index.html";
        } else {
            $("#loginError").removeClass("d-none");
        }
    });
}


// ==============================
//   CERRAR SESIÓN (BORRA TODO)
// ==============================
function cerrarSesion() {
    localStorage.clear(); // ❤️ borra toda la memoria
    window.location.href = "login.html";
}


// ==============================
//   ACTUALIZAR SALDO
// ==============================
function actualizarSaldo() {
    const saldo = parseFloat(localStorage.getItem("saldo")) || 0;

    if (document.getElementById("saldoMenu")) {
        document.getElementById("saldoMenu").textContent = "$" + saldo;
    }
}


// ==============================
//   DEPÓSITO
// ==============================
function initDeposit() {
    const depositBtn = document.getElementById("depositBtn");
    if (!depositBtn) return;

    depositBtn.addEventListener("click", function () {
        const amount = parseFloat(document.getElementById("depositAmount").value);

        if (isNaN(amount) || amount <= 0) {
            alert("Ingrese un monto válido");
            return;
        }

        let saldo = parseFloat(localStorage.getItem("saldo")) || 0;
        saldo += amount;

        localStorage.setItem("saldo", saldo);
        guardarTransaccion("Depósito", "Ingreso a cuenta", amount);

        window.location.href = "index.html";
    });
}


// ==============================
//   ENVÍO DE DINERO
// ==============================
function initSendMoney() {
    const sendBtn = document.getElementById("sendBtn");
    if (!sendBtn) return;

    sendBtn.addEventListener("click", function () {
        const destinatario = document.getElementById("contactInput").value.trim();
        const monto = parseFloat(document.getElementById("sendAmount").value);

        let saldo = parseFloat(localStorage.getItem("saldo")) || 0;

        if (destinatario === "" || isNaN(monto) || monto <= 0) {
            alert("Complete todos los campos correctamente");
            return;
        }

        if (monto > saldo) {
            alert("Saldo insuficiente");
            return;
        }

        saldo -= monto;
        localStorage.setItem("saldo", saldo);

        guardarTransaccion("Envío", "A " + destinatario, -monto);

        window.location.href = "index.html";
    });
}


// ==============================
//   GUARDAR TRANSACCIONES
// ==============================
function guardarTransaccion(tipo, detalle, monto) {
    const trans = JSON.parse(localStorage.getItem("transacciones")) || [];

    trans.push({
        tipo,
        detalle,
        monto,
        fecha: new Date().toLocaleString()
    });

    localStorage.setItem("transacciones", JSON.stringify(trans));
}


// ==============================
//   MOSTRAR TRANSACCIONES
// ==============================
function cargarTransaccionesEnTabla() {
    const tabla = document.querySelector("#tablaTransacciones tbody");
    if (!tabla) return;

    const trans = JSON.parse(localStorage.getItem("transacciones")) || [];
    tabla.innerHTML = "";

    trans.forEach(t => {
        tabla.innerHTML += `
        <tr>
            <td>${t.tipo}</td>
            <td>${t.detalle}</td>
            <td class="${t.monto >= 0 ? 'text-success' : 'text-danger'} fw-bold">
                ${t.monto >= 0 ? '+' : ''}$${t.monto}
            </td>
        </tr>`;
    });
}
