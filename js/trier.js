/*
 * Fichier : trier.js
 * Rôle : Contient des fonctions permettantd'effectuer des tris sur les ressources.
 */

/**
 * Trie les ressources par ordre alphabétique croissant de leur titre (A->Z)
 * @param {Object} ressources Object contenant les ressources à trier
 * @returns {Object} Un nouvel object contenant les ressources triées
 */
export function tierOrdreAlphabetiqueAZ(ressources){
    let ressourcesTrier = Object.entries(ressources);
    ressourcesTrier.sort((a, b) => a[1].titre.localeCompare(b[1].titre));
    return Object.fromEntries(ressourcesTrier);
}

/**
 * Trie les ressources par ordre alphabétique décroissant de leur titre (Z->A)
 * @param {Object} ressources Object contenant les ressources à trier
 * @returns {Object} Un nouvel object contenant les ressources triées
 */
export function tierOrdreAlphabetiqueZA(ressources){
    let ressourcesTrier = Object.entries(ressources);
    ressourcesTrier.sort((a, b) => b[1].titre.localeCompare(a[1].titre));
    return Object.fromEntries(ressourcesTrier);
}

/**
 * Trie les ressources par ordre croissant du prix
 * @param {Object} ressources Object contenant les ressources à trier
 * @returns {Object} Un nouvel object contenant les ressources triées
 */
export function trierOrdreCroissantPrix(ressources){
    let ressourcesTrier = Object.entries(ressources);
    ressourcesTrier.sort((a, b) => a[1].prix - b[1].prix);
    return Object.fromEntries(ressourcesTrier);
}

/**
 * Trie les ressources par ordre décroissant du prix
 * @param {Object} ressources Object contenant les ressources à trier
 * @returns {Object} Un nouvel object contenant les ressources triées
 */
export function trierOrdreDecroissantPrix(ressources){
    let ressourcesTrier = Object.entries(ressources);
    ressourcesTrier.sort((a, b) => b[1].prix - a[1].prix);
    return Object.fromEntries(ressourcesTrier);
}

