/* Fichier : etapesFormulaire.js
 * Rôle : Gérer le fomulaire d'inscription/connexion en plusieurs étapes :
            - Affiche une seul étape à la fois
            - Vérifie les champs de l'étape avant de passer à la suivante
            - remplit le récap
            - redirige vers confirmation.html quand tout est bon
 * Version de démo : aucune données enregistrés ou envoyés.
 */

/* ----- Pages de confirmation selon le formulaire ----- */
const PAGES_CONFIRMATION = {
    inscription: "confirmationPaiement.html",
    connexion: "confirmationPaiement.html",
    boutique: "confirmationAchat.html"
};

/* ----- Offres possibles ----- */
const OFFRES = {
    essai: "Découverte : essai gratuit de 30 jours (0 €)",
    mensuel: "Mensuel : 9,99 € par mois",
    annuel: "Annuel : 119,88 € par an"
};

/* ----- Produit de la boutique (lu dans le JSON) ----- */
let produitChoisi = null;

async function chargerProduit() {
    const idProduit = parametresAdresse.get("produit");
    if (!idProduit) return;
    const reponse = await fetch("json/boutiqueRessources.json");
    if (!reponse.ok) return;
    const produits = await reponse.json();
    produitChoisi = Object.hasOwn(produits, idProduit) ? produits[idProduit] : null;
}

function formaterPrix(prix) {
    return prix.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
}

const parametresAdresse = new URLSearchParams(window.location.search);
const cleOffre = OFFRES[parametresAdresse.get("offre")] ? parametresAdresse.get("offre") : "essai";

/* ----- Eléments de la page ----- */
const formulaire = document.querySelector(".formulaire-etapes");
const etapes = [...formulaire.querySelectorAll(".etape")];
const indicateursEtapes = [...document.querySelectorAll(".indicateur-etapes > li")];
const boutonRetour = formulaire.querySelector(".bouton-retour");
const boutonSuivant = formulaire.querySelector(".bouton-suivant");
const boutonValider = formulaire.querySelector(".bouton-valider");

let indexEtapeCourante = 0; // 0 --> première etape

/* ----- Affichage d'une étape ----- */
function afficherEtape(index) {
    indexEtapeCourante = index;
    const estDerniereEtape = index === etapes.length - 1;

    // Seule l'étape en cours est visible */
    etapes.forEach((etape, i) => { etape.hidden = i !== index; });

    // Indicateur de l'étape en cours et ceux déjà passées. */
    indicateursEtapes.forEach((indicateur, i) => {
        indicateur.classList.toggle("etape-terminee", i < index);
        if (i === index) {
            indicateur.setAttribute("aria-current", "step");
        } else {
            indicateur.removeAttribute("aria-current");
        }
    });

    // Boutons Retour sauf à la première étape
    boutonRetour.hidden = index === 0;
    boutonSuivant.hidden = estDerniereEtape;
    boutonValider.hidden = !estDerniereEtape;

    remplirRecapitulatif();
}

/* ---- Vérification des champs de l'étape en cours ---- */
function etapeCouranteEstValide() {
    const champs = [...etapes[indexEtapeCourante].querySelectorAll("input")];
    return champs.every(champ => champ.reportValidity());
}

/*----- Récapitulatif ----- */
function valeurChamp(nom) {
    const champ = formulaire.elements[nom];
    return champ ? champ.value.trim() : "";
}

function remplirRecapitulatif() {
    const chiffresCarte = valeurChamp("numero-carte").replace(/\D/g, "");
    const donnees = {
        offre: OFFRES[cleOffre],
        produit: produitChoisi ? `${produitChoisi.titre} (${formaterPrix(produitChoisi.prix)})` : "",
        email: valeurChamp("email"),
        nom: `${valeurChamp("prenom")} ${valeurChamp("nom")}`.trim(),
        carte: chiffresCarte ? "•••• " + chiffresCarte.slice(-4) : "" // 4 derniers chiifres affichés
    };
    // Chaque elements marqué data-recap = ... recoit la valeur correspondante
    document.querySelectorAll("[data-recapitulatif]").forEach(element => {
        element.textContent = donnees[element.dataset.recapitulatif] ?? "";
    });
}

/* ------ Actions user ---- */
boutonSuivant.addEventListener("click", () => {
    if (etapeCouranteEstValide()) afficherEtape(indexEtapeCourante + 1);
});

boutonRetour.addEventListener("click", () => afficherEtape(indexEtapeCourante - 1));

// Validation finale (ou Entrée dans un champs)
formulaire.addEventListener("submit", evenement => {
    evenement.preventDefault();
    if (!etapeCouranteEstValide()) return;

    if (indexEtapeCourante < etapes.length - 1) {
        afficherEtape(indexEtapeCourante + 1); // Entrée = passer à l'étape suivante
        return;
    }
    // Dernière étape : Valider --> Page de confirmation
    const type = formulaire.dataset.type;
    let adresseConfirmation = PAGES_CONFIRMATION[type];
    if (type !== "boutique") {
        adresseConfirmation += `?type=${type}&offre=${cleOffre}`;
    }
    window.location.href = adresseConfirmation;
    window.location.href = adresseConfirmation;
});

// Les liens "Connectez-vous" et "Inscrivez-vous"
document.querySelectorAll("[data-conserver-offre]").forEach(lien => {
    lien.href = `${lien.getAttribute("href")}?offre=${cleOffre}`;
});

chargerProduit().then(() => afficherEtape(0));