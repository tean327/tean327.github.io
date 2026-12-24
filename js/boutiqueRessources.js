/**
 * Fichier : boutiqueRessources.js
 * Rôle : Gérer l'affichage des ressources gratuites et de la boutique
 */


const toggleTri = document.querySelector(".tri-toggle");
const optionsTri = document.querySelector("#tri-options");

toggleTri.addEventListener("click", () => {
    const ouvert = optionsTri.classList.toggle("ouvert");
    toggleTri.setAttribute("aria-expanded", ouvert);
});

// Les fonctions de tri
import {
    tierOrdreAlphabetiqueAZ,
    tierOrdreAlphabetiqueZA,
    trierOrdreCroissantPrix,
    trierOrdreDecroissantPrix
} from "./trier.js";

// La pagination
import {
    creerPagination
} from "./pagination.js";

// ---------- Constantes ----------

const nbElements = 9;
const champRecherche = document.getElementById("champ-recherche");
const page = window.location.pathname;

// ---------- Variables ----------

let data;

let details = navigator.userAgent;
let regexp = /android|iphone|kindle|ipad/i;
let estSurTelephone = regexp.test(details);


// ---------- Pagination ----------

const pagination = creerPagination(
    afficherCartes,
    document.getElementsByClassName("nav-pages-pagination")[0],
    nbElements
);


/**
 * Charge les ressources à partir du json correspondant
 */
async function chargerBoutique() {
    const boutique = await fetch('json/boutiqueRessources.json');

    if (!boutique.ok) throw new Error("Erreur");

    data = await boutique.json();

    if (page.includes("boutique.html")) {
        data = Object.fromEntries(Object.entries(data).filter(([nom, ressource]) => ressource.prix !== 0));
    } else {
        data = Object.fromEntries(Object.entries(data).filter(([nom, ressource]) => ressource.prix === 0));
    }
    pagination.mettreAJour(Object.entries(data));
}

/**
 * Affiche les cartes des ressources reçues.
 *
 * @param {Array} ressources Tableau de paires [id, ressource]
 */
function afficherCartes(ressources) {
    const contenu = document.getElementsByClassName("contenu")[0];

    contenu.innerHTML = "";

    ressources.forEach(([id, value], i) => {

        // Création de la carte
        const carte = document.createElement("a");
        carte.classList.add("carte");

        carte.href = "pageProduit.html?id=" + encodeURIComponent(id);

        const tete = document.createElement("div");
        tete.classList.add("entete");

        const titre = document.createElement("h2");
        titre.textContent = value.titre;

        const image = document.createElement("img");
        image.classList.add("image-carte");
        image.src = value.sourceImg;

        const texte = document.createElement("p");
        texte.classList.add("description");
        texte.textContent = value.description;

        const prix = document.createElement("p");
        prix.classList.add("prix");
        prix.textContent = value.prix + " €";

        const piedCarte = document.createElement("div");
        piedCarte.classList.add("pied-carte");


        // Identifier la première carte
        if (i === 0) {
            carte.id = "plusHaute";
        }

        // Assemblage de la carte
        tete.append(titre, image);
        carte.prepend(tete);

        carte.append(texte);
        if (page.includes("boutique.html")) {
            piedCarte.append(prix);
        }
        // Information supplémentaire sur téléphone
        if (estSurTelephone) {

            const infoClickable = document.createElement("p");
            infoClickable.classList.add("cliquer-info");
            infoClickable.textContent = "En savoir plus";

            piedCarte.append(infoClickable);
        }

        carte.append(piedCarte);

        contenu.append(carte);
    });
}

// ---------- Filtrage ----------

/**
 * Filtre les ressources selon le texte entré dans le champ de recherche
 * @param {Array} ressources Tableau de paires [id, ressource]
 * @returns {Array} Tableau de paires [id, ressource] dont le titre ou la description contient la recherche
 */
function filtrerRessources(ressources) {
    const recherche = champRecherche.value.toLowerCase();

    return ressources.filter(([id, ressource]) =>
        ressource.titre.toLowerCase().includes(recherche) ||
        ressource.description.toLowerCase().includes(recherche)
    );
}

// ---------- Les boutons de tri ----------

document.getElementById("AZ")?.addEventListener("click", () => {
    pagination.mettreAJour(filtrerRessources(Object.entries(tierOrdreAlphabetiqueAZ(data))));
});

document.getElementById("ZA")?.addEventListener("click", () => {
    pagination.mettreAJour(filtrerRessources(Object.entries(tierOrdreAlphabetiqueZA(data))));
});

document.getElementById("prix-croissant")?.addEventListener("click", () => {
    pagination.mettreAJour(filtrerRessources(Object.entries(trierOrdreCroissantPrix(data))));
});

document.getElementById("prix-decroissant")?.addEventListener("click", () => {
    pagination.mettreAJour(filtrerRessources(Object.entries(trierOrdreDecroissantPrix(data))));
});

document.getElementById("resetTri")?.addEventListener("click", () => {
    pagination.mettreAJour(filtrerRessources(Object.entries(data)));
});

champRecherche.addEventListener("input", function () {
    pagination.mettreAJour(filtrerRessources(Object.entries(data)));
});

// ---------- Démarrage ----------
chargerBoutique();
