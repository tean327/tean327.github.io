/*
 * Fichier : logiqueQuiz.js
 * Rôle : Gérer l'affichage du quiz, la sélection des réponses
 *        et le calcul du score final.
 */

// Numéro de la question actuellement affichée
var numeroQuestion = 0;

// Données du quiz récupérées depuis le fichier JSON
var quizCharge;

// Score total obtenu
var totalPoints = 0;

// Réponse sélectionnée par l'utilisateur
var reponseChoisie;

// Bouton permettant de valider une réponse
const boutonValider = document.getElementById("valider");

// Nombre de questions dans le quiz
var totalQuestions;

/**
 * Charge les données du quiz depuis le fichier JSON correspondant
 * au nom transmis dans l'URL.
 */
async function chargerQuiz() {
    const params = new URLSearchParams(window.location.search);
    const nomQuiz = params.get("quiz");

    var quiz = await fetch(`json/quiz/${nomQuiz}.json`);
    if (!quiz.ok) throw new Error("Impossible de charger le quiz");

    // Conversion du contenu JSON en objet JavaScript
    var data = await quiz.json();

    quizCharge = data;

    totalQuestions = quizCharge.questions.length;

    // Affichage de la première question
    remplirQuiz(quizCharge, numeroQuestion);
}


/**
 * Affiche la question actuelle et ses réponses.
 * Gère également la sélection d'une réponse par l'utilisateur.
 * @param {Object} quiz Object contenant les données du quiz 
 * @param {number} nQuestion indice de la question à afficher 
 */
function remplirQuiz(quiz, nQuestion) {
    // Modifier le numéro de question
    const affichageNumeroQuestion = document.getElementById("numero-question");
    affichageNumeroQuestion.textContent = `Question ${numeroQuestion + 1}/${totalQuestions}`;

    // Modifier la barre de remplissage
    const barreRemplissage = document.getElementById("remplissage");
    var avancement = Math.floor(((numeroQuestion + 1) / totalQuestions) * 100);
    barreRemplissage.style.width = `${avancement}%`;
    
    // Récupération des conteneurs HTML du quiz
    const conteneurQuiz = document.getElementsByClassName("quiz")[0];
    const conteneurQuestions = document.getElementsByClassName("conteneur-question")[0];
    const conteneurReponses = document.getElementsByClassName("reponses")[0];

    // Suppression des anciennes réponses
    conteneurReponses.replaceChildren();

    // Affichage du titre du quiz
    const titreQuiz = conteneurQuiz.children[0];
    titreQuiz.textContent = quiz.nom;

    // Récupération et insertion de la question actuelle dans le <p> correspondant
    const question = quiz.questions[nQuestion].question;
    const pQuestion = document.querySelector(".conteneur-question>p");
    pQuestion.textContent = question;

    // Récupération des réponses associées à la question
    const reponses = quiz.questions[nQuestion].reponses;

    // Compteur permettant de numéroter les réponses
    var numeroReponse = 0;

    // Création et affichage des propositions de réponse (div>p+p)
    Object.values(reponses).forEach(reponse => {
        const conteneurReponse = document.createElement("div");
        conteneurReponse.classList.add("reponse");

        const pReponse = document.createElement("p");
        pReponse.textContent = reponse[0];

        const pNumeroReponse = document.createElement("p");
        pNumeroReponse.textContent = numeroReponse + 1;

        conteneurReponse.append(pNumeroReponse, pReponse);
        conteneurReponses.append(conteneurReponse);

        numeroReponse++;

        // Gestion de la sélection d'une réponse
        conteneurReponse.addEventListener("click", () => {
            conteneurReponses.querySelectorAll(".reponse").forEach(r => r.classList.remove("selectionne"));

            conteneurReponse.classList.add("selectionne");

            // Activation du bouton de validation
            boutonValider.classList.add("active");
            boutonValider.classList.remove("desactive");

            reponseChoisie = reponse;
        });
    });
}


/*
 * Valide la réponse sélectionnée, calcule le score et passe
 * à la question suivante ou affiche les résultats.
 */
boutonValider.addEventListener("click", () => {

    // Vérification qu'une réponse a bien été sélectionnée
    if (!boutonValider.classList.contains("desactive")) {

        // Desactiver le bouton pour la question suivante
        boutonValider.classList.add("desactive");
        boutonValider.classList.remove("active");

        // Calcul du score
        totalPoints += reponseChoisie[1] * quizCharge.questions[numeroQuestion].poids;

        // Passer à la question suivante
        numeroQuestion++;
    }

    // Vérification s'il reste des questions
    if (numeroQuestion < quizCharge.questions.length) {

        remplirQuiz(quizCharge, numeroQuestion);

    } else {
        // Transmission du nom du quiz et du score à la page des résultats 
        // (données traités par afficherResultatQuiz.js)
        const nomQuiz = new URLSearchParams(window.location.search).get("quiz");
        window.location.href = `resultatQuiz.html?quiz=${nomQuiz}&score=${totalPoints}`;
    }
});

// Lancement du chargement du quiz
chargerQuiz();