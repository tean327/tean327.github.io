/*  
 *  Fichier : script.js
 *  Rôle : regroupe les scripts JavaScript communs à toutes les pages
 */


/* Fermer tous les 'details' qui sont ouvert au clique */
document.addEventListener("click", (evenement) => {
    document.querySelectorAll("details[open]").forEach(detail => {
        if (!detail.contains(evenement.target)) {
            detail.open = false;
        }
    });
});

/* ---------- Menu Mobile ---------- */
let nbClick = 0;

/**
 * Gère les cliques sur le bouton de menu en alternant son ouverture et fermeture
 */
function MenuClick() {
    var menu = document.querySelector(".entete-et-navigation>nav");
    if (++nbClick % 2 == 0) FermetureMenu(menu);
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
