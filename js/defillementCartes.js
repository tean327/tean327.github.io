/*  
 *  Fichier : defillementCartes.js
 *  Rôle : regroupe les scripts JavaScript communs à plusieurs pages
 *  Pages concernées : communauté - devenir maman ambassadrice
 */


document.querySelectorAll('.defilement').forEach(element => {
    const liste_cartes = element.querySelector('.liste-cartes');
    const precedent = element.querySelector('.precedent');
    const suivant = element.querySelector('.suivant');
    const cartes = liste_cartes.children; // cartes à défiler

   /**
    * Retourne la distance nécessaire pour passer d'une carte à la suivante 
    * (Largeur d'une carte + espace)
    * @returns {number} Distance de déplacement en pixel
    */
    function pas() {
        // Gap entre les cartes en px (0 si non défini)
        const gap = parseFloat(getComputedStyle(liste_cartes).columnGap) || 0;
        return cartes[0].offsetWidth + gap;
    }

   /**
    * Met à jour l'état des boutons selon la position du défilement :
    *  - précédent : désactivé quand on est au début de la liste
    *  - suivant : est désactivé quand on est à la fin
    */
    function desactiverBoutons() {
        const max = liste_cartes.scrollWidth - liste_cartes.clientWidth;
        precedent.disabled = liste_cartes.scrollLeft <= 0;
        suivant.disabled = liste_cartes.scrollLeft >= max;
    }

    // Défilement au click
    suivant.addEventListener('click', () => 
        liste_cartes.scrollBy({ left: pas(), behavior: 'smooth' })
    );

    precedent.addEventListener('click', () =>
        liste_cartes.scrollBy({ left: -pas(), behavior: 'smooth' })
    );

    // Après chaque défilement (swipe ou clic), on vérifie si on est au début ou à la fin
    liste_cartes.addEventListener('scroll', desactiverBoutons, { passive: true });

    // Après une rotation de l'appareil ou un redimensionnement, la largeur visible change, 
    // donc on vérifie dans ce cas aussi
    window.addEventListener('resize', desactiverBoutons);
});