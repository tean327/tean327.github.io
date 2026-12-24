async function recupFAQ() {
    const faq = await fetch('json/faq.json');
    if (!faq.ok) throw new Error("Une erreur de chargement est apparu.");
    const data = await faq.json();
    affichage(data);
}
function affichageSommaire(faq) {
    const boite1 = document.querySelector(".nav-interne");
    const titreSommaire = boite1.querySelector("h3");
    const listeDetails = document.createElement("ul");
    titreSommaire.addEventListener("click", () => {
        titreSommaire.classList.toggle("ouvert");
        listeDetails.classList.toggle("ouvert");
    });
    Object.keys(faq).forEach((nomPartie, indexPartie) => {
        const liDetails = document.createElement("li");
        const partie = document.createElement("details");
        partie.classList.add("detailsSommaire");

        const resume = document.createElement("summary");
        resume.textContent = nomPartie;
        partie.append(resume);

        const list = faq[nomPartie];

        list.forEach((item, indexQuestion) => { // Chemin.valeur et son indice

            const content = document.createElement("a");
            content.textContent = item.question;
            content.href = `#question-${indexPartie + 1}-${indexQuestion + 1}`;


            content.addEventListener('click', () => {

                titreSommaire.classList.remove("ouvert");
                listeDetails.classList.remove("ouvert");
            });
            partie.append(content);

        });

        liDetails.append(partie);
        listeDetails.append(liDetails);
    });

    boite1.append(listeDetails);

}

function afficherQuestion(faq) {
    const boite2 = document.querySelector(".conteneur-2");



    Object.keys(faq).forEach((nomPartie, indexP) => { // Pour chaque Partie Dict
        const partie = document.createElement("h2");
        partie.textContent = nomPartie;
        boite2.append(partie);

        const list = faq[nomPartie]; // On prends les Parties

        list.forEach((question, indexQ) => { // Pour chaque valeurs dans les parties Liste

            const blocQuestion = document.createElement("details");
            blocQuestion.classList.add("details-content");

            const titre = document.createElement("summary");
            titre.id = `question-${indexP + 1}-${indexQ + 1}`;
            const titreContenu = document.createElement("h3");
            titreContenu.textContent = question.question;
            titre.append(titreContenu);

            const txt = document.createElement("p");
            txt.textContent = question.reponse;

            blocQuestion.append(titre, txt);
            boite2.append(blocQuestion);
        });
        for (let i = 0; i < list.length; i++) {
            list.titre
        };
    });

}

let isClick = false;

function suivreScroll() {
    const questions = document.querySelectorAll('.details-content > summary');
    const liens = document.querySelectorAll('.nav-interne a');

    liens.forEach(lien => {
        lien.addEventListener('click', () => {
            isClick = true;
            liens.forEach(l => l.classList.remove('lien-question-clique'));
            lien.classList.add('lien-question-clique');
            setTimeout(() => { isClick = false; }, 500);
        });
    });

    const observateur = new IntersectionObserver((entrees) => {
        entrees.forEach(entree => {
            if (entree.isIntersecting && !isClick) {
                liens.forEach(l => l.classList.remove('lien-question-clique'));
                document.querySelector(`.nav-interne a[href="#${entree.target.id}"]`)?.classList.add('lien-question-clique');
            }
        });
    }, { rootMargin: "-30% 0px -60% 0px" });

    questions.forEach(q => observateur.observe(q));
}

function affichage(faq) {

    affichageSommaire(faq);
    afficherQuestion(faq);
    suivreScroll();
}

recupFAQ();
