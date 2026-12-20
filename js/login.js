/*
*
*/

function login(event) {
    event.preventDefault();
    sessionStorage.setItem("isConnect", "true");
    window.location.href = "confirmationConnexion.html";
}

function checkIfUserIsLogged() {
    //Création du bool qui store si on est connecter ou pas
    const isConnect = sessionStorage.getItem("isConnect") === "true";

    if (isConnect) {
        window.location.href = "confirmationConnexion.html";
    }
}

checkIfUserIsLogged();

const form = document.getElementById("loginForm");
if (form) {
    form.addEventListener("submit", login);
}