/* Fichier : confirmation.js
 * Rôle : afficher le bon message sur confirmation.html
 */

const MESSAGES = {
    inscription: {
        titre: "Inscription réussie !",
        texte: "Votre compte est bien crée et votre paiement est validé."
    },
    connexion: {
        titre: "Connexion réussie !",
        texte: "Vous êtes connecté(e)) et votre paiement est validé. Merci de votre confiance."
    }
};
const typeDemande = new URLSearchParams(window.location.search).get("type");
const message = MESSAGES[typeDemande] ?? MESSAGES.inscription;

document.querySelector("#titre-confirmation").textContent = message.titre;
document.querySelector("#texte-confirmation").textContent = message.texte;