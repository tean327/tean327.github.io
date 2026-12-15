/*  
 *  Fichier : script.js
 *  Rôle : regroupe les scripts JavaScript communs à toutes les pages
 */


/* ---------- Menu Mobile ---------- */
let nbClick = 0;

/**
 * Gère les cliques sur le bouton de menu en alternant son ouverture et fermeture
 */
function MenuClick() {
    var menu = document.querySelector(".entete-et-navigation>nav");
    if(++nbClick % 2 == 0) FermetureMenu(menu);
    else OuvertureMenu(menu);
}

/**
 * Gère l'ouverture du menu
 * @param {HTMLElement} menu Élément HTML du menu
 */
function OuvertureMenu(menu) {
    document.getElementById("btn-menu-mobile").textContent = "⨯";
    menu.classList.add("menu-ouvert");
    menu.classList.remove("menu-ferme");
}

/**
 * Gère la fermeture du menu
 * @param {HTMLElement} menu Élément HTML du menu
 */
function FermetureMenu(menu) {
    document.getElementById("btn-menu-mobile").textContent = "≡";
    menu.classList.add("menu-ferme");
    menu.classList.remove("menu-ouvert");
}

document.getElementById("btn-menu-mobile").addEventListener('click', MenuClick);

function login(event) {
    event.preventDefault();
    alert("hello");
    var form = document.querySelector(".login");
    //On se connecte
    sessionStorage.setItem("isConnect", "true");

    //Rechargement de la page vers login.html
    window.location.href = "login.html";
}

function checkIfUserIsLogged() {
    //Création du bool qui store si on est connecter ou pas
    const isConnect = sessionStorage.getItem("isConnect") === "true";

    if (isConnect) {
        //On enlève le class pasLogin a tous les éléments qui la possède
        document.querySelectorAll('.pasLogin').forEach(element =>
        element.classList.remove("pasLogin"));
    } 
    else {
    }
}

checkIfUserIsLogged();

const form = document.getElementById("loginForm");
if (form) {                              
    form.addEventListener("submit", login);
}
