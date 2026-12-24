/*  
 *  Fichier : communaute.js
 *  Rôle : regroupe les scripts JavaScript spécifiques à la page communauté
 */

/* ---------- Navigation interne ---------- */
const titre_menu = document.querySelector('.nav-interne h3');
const liste_menu = document.querySelector('.nav-interne ul');
const list_liens = document.querySelectorAll('.nav-interne a');
let isClick = false;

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

list_liens.forEach((lien) => {
    lien.addEventListener('click', () => {
        isClick = true;
        document.querySelectorAll('.lien-clique').forEach(l => l.classList.remove('lien-clique'));
        lien.classList.toggle("lien-clique");
        setTimeout(() => {isClick = false}, 500);
    })

});

const articles = document.querySelectorAll('.articles-espaces > article');

const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach(entree => {
        if (entree.isIntersecting && !isClick) {
            list_liens.forEach(l => l.classList.remove('lien-clique'));
            document.querySelector(`.nav-interne a[href="#${entree.target.id}"]`)?.classList.add('lien-clique');
        }
    });
}, { rootMargin: "-30% 0px -60% 0px" });

articles.forEach(article => observateur.observe(article));