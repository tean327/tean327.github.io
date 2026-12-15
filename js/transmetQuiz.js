/* Fichier : transmetQuiz.js
 * Rôle : Redirige vers la page de passage du quiz choisi dans la liste
 */

/**
 * Redirige vers "page" en passant le quiz choisi dans l'URL
 * 'logiqueQuiz.js' lit ce paramètre pour savoir quel quiz charger
 * @param {String} quizName Nom du quiz à transmettre
 * @param {String} page Nom de la page vers laquelle rediriger l'utilisateur
 * @param {Event} event Événement déclenché 
 */
function transmetQuizJson(quizName, page, event) {
    event.preventDefault();
    window.location.href = `${page}?quiz=${quizName}`;
}

// Chaque bouton utilise son "id" comme nom de quiz à chercher
document.querySelectorAll(".liste-quiz a").forEach(element => {
    element.addEventListener("click", (event) => {
        transmetQuizJson(element.id, "passerQuiz.html", event);
    });
});