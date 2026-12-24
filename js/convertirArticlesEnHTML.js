/**
 * Fichier : ConvertirArticleEnHTML.js
 * Rôle : Lit un fichier json contenant un article et l'affiche en html 
 */

// ---------- Constantes ----------
const params = new URLSearchParams(window.location.search);
// Options de style
const COULEURS = ["rose", "lavande", "vert", "creme", "bleu", "peche", "marine", "blanc"];
const PROPRIETES_COULEUR = ["fond", "bordure", "souligner", "texte"];
const PLACEMENTS = ["gauche", "centre", "droite"];
const AUTRE = ["ombre", "arrondi"];

/**
 * Cherge l'article à partir du nom présent dans l'URL
 */
async function chargerArticle() {

    const nomArticle = params.get("article");

    var article = await fetch(`json/articles/${nomArticle}.json`);
    if (!article.ok) throw new Error("Impossible de charger l'article");

    // Conversion du contenu JSON en objet JavaScript
    var data = await article.json();


    convertirJSON(data[nomArticle]);
}

/**
 * Génère le contenu HTML d'un article à partir de son objet JSON.
 *
 * Construit les éléments HTML correspondant aux différents types de blocs,
 * leur applique les styles définis et les ajoute à la balise <main> de la page.
 *
 * Le contenu précédent de <main> est remplacé par celui du nouvel article.
 *
 * @param {Object} article Objet représentant l'article, contenant son titre et ses blocs de contenu.
 */
function convertirJSON(article) {

    const main = document.querySelector("main");
    main.replaceChildren();

    const titrePage = document.createElement("h1");
    titrePage.textContent = article.titre;
    main.append(titrePage);


    article.blocs.forEach((bloc) => {
        let element;
        switch (bloc.type) {
            case "titre": {
                element = document.createElement("h2");
                element.textContent = bloc.texte;
                break;
            }
            case "sous-titre1": {
                element = document.createElement("h3");
                element.textContent = bloc.texte;
                break;
            }
            case "sous-titre2": {
                element = document.createElement("h4");
                element.textContent = bloc.texte;
                break;
            }
            case "sous-titre3": {
                element = document.createElement("h5");
                element.textContent = bloc.texte;
                break;
            }
            case "sous-titre4": {
                element = document.createElement("h6");
                element.textContent = bloc.texte;
                break;
            }
            case "image": {
                element = document.createElement("img");
                element.src = bloc.source;
                element.alt = bloc["texte-alternatif"] ? bloc["texte-alternatif"] : "";
                break;
            }
            case "texte": {
                element = document.createElement("p");
                element.textContent = bloc.texte;
                break;
            }
            case "texte-image": {
                element = document.createElement("div");
                element.classList.add("bloc-texte-image");

                for (const [cle, valeur] of Object.entries(bloc)) {
                    if (cle === "texte") {
                        const texte = document.createElement("p");
                        texte.textContent = valeur;
                        element.append(texte);
                    } else if (cle === "image") {
                        const image = document.createElement("img");
                        image.src = valeur.source;
                        image.alt = valeur["texte-alternatif"] ?? "";
                        element.append(image);
                    }
                }
                break;
            }
            case "tableau": {
                element = document.createElement("table");
                const thead = document.createElement("thead");
                const trh = document.createElement("tr");
                bloc.colonnes.forEach(colonne => {
                    const th = document.createElement("th");
                    th.textContent = colonne;
                    trh.append(th);
                });
                thead.append(trh);

                const tbody = document.createElement("tbody");
                bloc.lignes.forEach(ligne => {
                    const tr = document.createElement("tr");
                    ligne.forEach(cellule => {
                        const td = document.createElement("td");
                        td.textContent = cellule;
                        tr.append(td);
                    });
                    tbody.append(tr);
                });

                element.append(thead);
                element.append(tbody);
                break;
            }
        }
        element.classList.add("bloc-" + bloc.type);
        appliquerStyle(element, bloc.style);
        if (element.tagName === "TABLE") {
            const conteneur = document.createElement("div");
            conteneur.classList.add("conteneur-tableau");
            conteneur.append(element);
            main.append(conteneur);
        } else {
            main.append(element);
        }

    });
}
/**
 * Applique les styles définis dans un objet à un élément HTML
 *
 * Ajoute les classes CSS selon les propriétés et valeurs fournis
 * ou définit des variables CSS personnalisées
 *
 * @param {HTMLElement} element Élément HTML auquel appliquer les styles
 * @param {Object} [style={}] Objet contenant les propriétés et valeurs de style
 */
function appliquerStyle(element, style = {}) {
    Object.entries(style).forEach(([propriete, valeur]) => {
        if (PROPRIETES_COULEUR.includes(propriete)) {
            if (COULEURS.includes(valeur)) {
                element.classList.add(`${propriete}-${valeur}`);
                if (element.tagName === "TABLE") {
                    for (const enfant of element.children) {
                        enfant.classList.add(`${propriete}-${valeur}`);
                    }
                }
            } else if (/^#[0-9a-f]{6}$/i.test(valeur)) {
                element.classList.add(`${propriete}-perso`);
                element.style.setProperty(`--${propriete}`, valeur);
                if (element.tagName === "TABLE") {
                    for (const enfant of element.children) {
                        enfant.classList.add(`${propriete}-perso`);
                        enfant.style.setProperty(`--${propriete}`, valeur);
                    }
                }
            }
        } else if (AUTRE.includes(propriete) && valeur.toLowerCase() == "oui") {
            element.classList.add(propriete);
        }
        else if (propriete === "placement" && PLACEMENTS.includes(valeur)) {
            element.classList.add(`placement-${valeur}`);
        }

    });
}

// Commence à charger l'article
chargerArticle();