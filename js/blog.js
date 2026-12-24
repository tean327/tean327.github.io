/*
 * Fichier : blog.html
 * Rôle : Afficher les articles du blog avec recherche,
 *        filtre par thème et pagination
 */

import { creerPagination } from "./pagination.js";


// ---------- Constantes ----------
const articlesParPage = 9;

// ---------- Variables ----------

let data;

// ---------- Éléments de la page ----------

const grille = document.getElementById("grille-articles");
const pagination = document.getElementsByClassName("nav-pages-pagination")[0];
const champRecherche = document.getElementById("champ-recherche");
const menuTheme = document.getElementById("menu-theme");

// ---------- Pagination ----------

const gestionPagination = creerPagination(
  afficherArticles,
  pagination,
  articlesParPage
);

/**
 * Charge les articles de blog à partir d'une liste de noms d'articles
 */
async function chargerBlog() {
  const nomsArticles = await listerArticles();
  const data = [];
  
  for(const nom of nomsArticles){
    const article = await fetch(`json/articles/${nom}`);
    if (!article.ok) throw new Error("Erreur de chargement : " + nom);

    const articleJSON = await article.json();
    const contenu = articleJSON[Object.keys(articleJSON)[0]];

    // Extrait les informations nécessaires
    data.push({
      id: nom.replace(".json", ""),
      titre: contenu.titre,
      image: contenu.image,
      resume: contenu.resume,
      theme: contenu.theme
    });
  }

  remplirMenuTheme(data);
  gestionPagination.mettreAJour(data);
}



/**
 * Remplir le menu des thèmes
 * @param {Array} listeArticles Liste des articles de la page 
 */
function remplirMenuTheme(listeArticles) {
  const themes = [];

  for (let i = 0; i < listeArticles.length; i++) {
    const theme = listeArticles[i].theme;

    if (themes.includes(theme) === false) {
      themes.push(theme);
    }
  }

  for (let i = 0; i < themes.length; i++) {
    const option = document.createElement("option");
    option.value = themes[i];
    option.textContent = themes[i];
    menuTheme.appendChild(option);
  }
}

/**
 * Filtre les articles selon le texte entré dans le champ de recherche
 * @param {Array} listeArticles Liste des articles
 * @returns {Array} Liste des articles filtré
 */
function filtrerArticles(listeArticles,) {
  const recherche = champRecherche.value.toLowerCase();
  const themeChoisi = menuTheme.value;
  const resultat = [];

  for (let i = 0; i < listeArticles.length; i++) {
    const article = listeArticles[i];

    const titreOk = article.titre.toLowerCase().includes(recherche);
    const themeOk = themeChoisi === "" || article.theme === themeChoisi;

    if (titreOk && themeOk) {
      resultat.push(article);
    }
  }

  return resultat;
}


/**
 * Affiche les articles reçus sous forme de cartes.
 *
 * @param {Array} articles Liste des articles à afficher
 */
function afficherArticles(articles) {
  grille.innerHTML = "";

  for (let i = 0; i < articles.length; i++) {
    const article = articles[i];

    // Création des éléments
    const carte = document.createElement("article");
    carte.classList.add("carte-article");

    const lien = document.createElement("a");
    lien.classList.add("blog-carte-lien");
    lien.href = `affichageArticle.html?article=${article.id}`;

    const imageConteneur = document.createElement("figure");
    imageConteneur.classList.add("blog-carte-image");

    const titre = document.createElement("h2");
    titre.classList.add("blog-carte-titre");
    titre.textContent = article.titre;


    const image = document.createElement("img");
    image.src = article.image;
    image.alt = article.titre;
    imageConteneur.append(image);

    const resume = document.createElement("p");
    resume.textContent = article.resume;


    // Assemblage des éléments
    lien.append(imageConteneur, titre, resume);
    carte.append(lien);

    // Identifier le premier article pour le scroll
    if (i === 0) {
      carte.id = "plusHaute";
    }

    grille.append(carte);
  }

  // Aucun résultat
  if (articles.length === 0) {
    const message = document.createElement("p");
    message.classList.add("blog-aucun-resultat");
    message.textContent = "Aucun article trouvé.";

    grille.append(message);
  }
}

/**
 * Récupère les noms des fichiers JSON du dossier `articles/`,
 * nommés selon le format `article-n.json`, où n est un entier
 * positif
 *
 * La recherche s'arrête après avoir rencontré 5 fichiers
 * consécutifs inexistants
 *
 * @returns {Array<string>} Tableau des noms des fichiers trouvés.
 */
async function listerArticles() {
    const noms = [];
    const MAX_ABSENTS_DE_SUITE = 5;
    let absentsDeSuite = 0;

    for (let numero = 1; absentsDeSuite < MAX_ABSENTS_DE_SUITE; numero++) {
        const nom = `article-${numero}.json`;
        const reponse = await fetch(`json/articles/${nom}`, { method: "HEAD" });

        if (!reponse.ok) {
            absentsDeSuite++;
            continue;
        }

        absentsDeSuite = 0;
        noms.push(nom);
    }

    return noms;
}


// ---------- Recherche et filtre ----------

champRecherche.addEventListener("input", function () {
  gestionPagination.mettreAJour(filtrerArticles(data));
});

menuTheme.addEventListener("change", function () {
  gestionPagination.mettreAJour(filtrerArticles(data));
});

// ---------- Démarrage ----------

chargerBlog();
