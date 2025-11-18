// Usuario fijo
const USER = "admin";
const PASS = "1234";

// Validación login
function login() {
    const u = document.getElementById("user").value;
    const p = document.getElementById("pass").value;

    if (u === USER && p === PASS) {
        window.location.href = "menu.html";
    } else {
        document.getElementById("error").textContent = "Usuario o contraseña incorrectos.";
    }
}

// Salir
function logout() {
    window.location.href = "login.html";
}

// Depositar
function depositMoney() {
    let amount = parseInt(document.getElementById("depositAmount").value);

    if (isNaN(amount) || amount <= 0) {
        document.getElementById("msg").textContent = "Monto inválido.";
        return;
    }

    saveTransaction("Depósito", amount);
    document.getElementById("msg").textContent = "Depósito exitoso.";
}

// Enviar dinero
function sendMoney() {
    let amount = parseInt(document.getElementById("sendAmount").value);

    if (isNaN(amount) || amount <= 0) {
        document.getElementById("msg").textContent = "Monto inválido.";
        return;
    }

    saveTransaction("Envío", -amount);
    document.getElementById("msg").textContent = "Envío exitoso.";
}

// Guardar movimiento
function saveTransaction(type, amount) {
    let data = JSON.parse(localStorage.getItem("transactions")) || [];

    data.push({
        type: type,
        amount: amount,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("transactions", JSON.stringify(data));
}

// Mostrar movimientos
function loadTransactions() {
    let data = JSON.parse(localStorage.getItem("transactions")) || [];
    let html = "";

    data.forEach(t => {
        html += `
            <tr>
                <td>${t.type}</td>
                <td>${t.amount}</td>
                <td>${t.date}</td>
            </tr>
        `;
    });

    document.getElementById("transactionsList").innerHTML = html;
}

if (window.location.pathname.includes("transactions.html")) {
    loadTransactions();
}
