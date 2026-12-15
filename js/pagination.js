/**
 * Fichier : pagination.js
 * Rôle : Gérer la séparation d'une liste en pages
 *        et la navigation entre les pages.
 */

/**
 * Crée un système de pagination réutilisable.
 *
 * @param {Function} afficherElements Fonction qui affiche les éléments d'une page
 * @param {HTMLElement} navigation Conteneur des boutons de pagination
 * @param {number} nbElements Nombre d'éléments par page
 */
export function creerPagination(afficherElements, navigation, nbElements = 9) {

    let pageActuelle = 1
    let elements = [];

    // Afficher les éléments de la page actuelle
    function afficherPage() {
        const debut = (pageActuelle - 1) * nbElements;
        const fin = debut + nbElements;

        afficherElements(elements.slice(debut, fin));
        afficherBoutons();


    }

    // Créer les boutons de navigation
    function afficherBoutons() {
        navigation.innerHTML = "";

        const nbPages = Math.ceil(elements.length / nbElements);

        // Bouton précédent
        if (pageActuelle > 1) {
            const gauche = document.createElement("button");
            gauche.textContent = "<";

            gauche.addEventListener("click", () => {
                pageActuelle--;
                afficherPage();
                window.location.href = "#plusHaute";
            });

            navigation.append(gauche);
        }

        // Boutons numérotés (maximum 4)
        const taille = Math.min(nbPages, 4);
        const plusPetit = Math.min(pageActuelle, nbPages - taille + 1);
        const plusGrand = plusPetit + taille - 1;

        for (let i = plusPetit; i <= plusGrand; i++) {
            const bouton = document.createElement("button");
            bouton.textContent = i;
            bouton.classList.add("btn-pages");

            if (i === pageActuelle) {
                bouton.classList.add("btn-page-actuelle");
            }

            bouton.addEventListener("click", () => {
                pageActuelle = i;
                afficherPage();
                window.location.href = "#plusHaute";
            });

            navigation.append(bouton);
        }

        // Bouton suivant
        if (pageActuelle < nbPages) {
            const droite = document.createElement("button");
            droite.textContent = ">";

            droite.addEventListener("click", () => {
                pageActuelle++;
                afficherPage();
                window.location.href = "#plusHaute";
            });

            navigation.append(droite);
        }
    }

    // Remplacer la liste et recommencer à la première page
    function mettreAJour(nouvelleListe) {
        elements = nouvelleListe;
        pageActuelle = 1;
        afficherPage();
    }

    return { mettreAJour };
}
