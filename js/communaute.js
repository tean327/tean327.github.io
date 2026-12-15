/*  
 *  Fichier : communaute.js
 *  Rôle : regroupe les scripts JavaScript spécifiques à la page communauté
 */

/* ---------- Navigation interne ---------- */
const titre_menu = document.querySelector('.nav-espaces h3');
const liste_menu = document.querySelector('.nav-espaces ul');
const list_liens = document.querySelectorAll('.nav-espaces li');

if (window.innerWidth <= 768) {
    titre_menu.addEventListener('click', () => {
        titre_menu.classList.toggle('ouvert');
        liste_menu.classList.toggle('ouvert');

    });

    list_liens.forEach(lien => {
        lien.addEventListener('click', () => {
            titre_menu.classList.remove('ouvert');
            liste_menu.classList.remove('ouvert');

        });
    });
}