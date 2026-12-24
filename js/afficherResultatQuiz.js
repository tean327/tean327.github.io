/*
 * Fichier : afficherResultatQuiz.js
 * Rôle : Afficher le résultat du quiz en fonction du score obtenu.
 */


/**
 * Récupère les informations du quiz et le score depuis l'URL,
 * puis affiche le profil et sa description.
 */
async function afficherResultat() {
    const params = new URLSearchParams(window.location.search);
    const nomQuiz = params.get("quiz");
    const score = Number(params.get("score"));

    // Chargement des données du quiz depuis le fichier JSON
    const quiz = await fetch(`json/quiz/${nomQuiz}.json`);
    if (!quiz.ok) throw new Error("Impossible de charger le quiz");

    const data = await quiz.json();

    // Détermination du profil correspondant au score obtenu
    const resultatUtilisateur = trouverResultat(data, score);

    // Récupération des éléments HTML à insérer les informations du résultat
    const titreQuiz = document.getElementsByClassName("titre-quiz")[0];
    const titreResultat = document.getElementsByClassName("resultat-titre")[0];
    const descriptionResultat = document.getElementsByClassName("resultat-description")[0];


    titreQuiz.textContent = data.nom;
    titreResultat.textContent = resultatUtilisateur.profil;
    descriptionResultat.textContent = resultatUtilisateur.description;

    // Affichage des ressources adaptées
    const toutesLesRessources = await fetch(`json/boutiqueRessources.json`);
    if (!toutesLesRessources.ok) throw new Error("Impossible de charger les ressources");

    const lesRessourcesJson = await toutesLesRessources.json();
    const ressourcesAdaptes = resultatUtilisateur.ressources;
    for (let indice = 0; indice < ressourcesAdaptes.length; indice++) {
        ajouterRessource(ressourcesAdaptes[indice], lesRessourcesJson[ressourcesAdaptes[indice]]);
    }

}

/**
 * Calcule le score maximal possible et détermine le niveau
 * correspondant au score de l'utilisateur
 * @param {Object} data Object contenant les données du quiz
 * @param {number} score Total des points obtenu par l'utilisateur
 * @returns {Object} Objet contenant les informations du niveau obtenu
 */
function trouverResultat(data, score) {
    // Calcul du score maximal 
    // Prend la réponse ayant le plus de points pour chaque question
    let scoreMax = 0;
    data.questions.forEach(question => {
        const scores = Object.values(question.reponses).map(r => r[1]);
        scoreMax += Math.max(...scores) * question.poids;
    });

    // Calcul du nombre de points correspondant à chaque niveau de résultat
    const nombreNiveaux = data.resultats.length;
    const largeurNiveau = scoreMax / nombreNiveaux;

    // Identification du niveau correspondant au score obtenu 
    // (en évitant le dépassage de l'indice maximal)
    const indice = Math.min(Math.floor(score / largeurNiveau), nombreNiveaux - 1);

    // Le résultat correspondant au score obtenu à partir du JSON
    return data.resultats[indice];
}


// Lancement de l'affichage du résultat
afficherResultat();


/**
 * Ajoute une carte contenant les informations sur une ressource au document HTML
 * @param {Object} ressource Object contenant les informations de la ressource à afficher
 */
function ajouterRessource(id, ressource) {
    console.log(ressource);
    const liste = document.querySelector(".liste-ressources");

    const carte = document.createElement("li");
    carte.classList.add("carte-ressource");

    // Toute la carte est un lien
    const lien = document.createElement("a");
    lien.classList.add("lien-carte-ressource");
    lien.href = "pageProduit.html?id=" + encodeURIComponent(id);

    const image = document.createElement("img");
    image.src = ressource.sourceImg;
    image.alt = "";

    const titre = document.createElement("h3");
    titre.textContent = ressource.titre;

    const description = document.createElement("p");
    description.textContent = ressource.description;

    lien.append(titre, image, description);

    // Prix : affiché seulement s'il existe, "Gratuit" si c'est 0
    if (ressource.prix !== undefined) {
        const prix = document.createElement("p");
        prix.classList.add("prix");
        prix.textContent = ressource.prix === 0
            ? "Gratuit"
            : ressource.prix.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
        lien.append(prix);
    }

    carte.append(lien);
    liste.append(carte);
}