async function recupFAQ() {
    const faq = await fetch('json/FAQ.json');
    if (!faq.ok) throw new Error("Une erreur de chargement est apparu.");
    const data = await faq.json();
    affichage(data);
}

function affichageSommaire(faq) {
    const main = document.querySelector("main");
    const boite1 = document.createElement("div");
    boite1.classList.add("conteneur-1");

    Object.keys(faq).forEach((nomPartie) => {
        const partie = document.createElement("details");
        partie.classList.add("detailsSommaire");

        const resume = document.createElement("summary");
        resume.textContent = nomPartie;
        partie.append(resume);

        const list = faq[nomPartie];

        list.forEach((item, index) => { // Chemin.valeur et son indice
            const num = index + 1; // Départ à 1
            const titre = document.createElement("p");
            const content = document.createElement("a");
            content.textContent = item.titre;
            content.href = '#' + num;
            titre.append(content);
            partie.append(titre);
            
        });

        boite1.append(partie);
    });

    main.append(boite1);
}

function afficherQuestion(faq) {
    const main = document.querySelector("main");
    const boite2 = document.createElement("div");
    boite2.classList.add("conteneur-2");

    Object.keys(faq).forEach((nomPartie, index) => { // Pour chaque Partie Dict
        const partie = document.createElement("h2");
        partie.textContent = nomPartie;
        boite2.append(partie);

        const list = faq[nomPartie]; // On prends les Parties
        let num = 1;
        list.forEach((question, index) => { // Pour chaque valeurs dans les parties Liste
            num = index + 1; // Départ à 1
            const blocQuestion = document.createElement("details");
            blocQuestion.classList.add("details-content");
            
            const titre = document.createElement("summary");
            titre.id = num;
            titre.textContent = question.titre;
            
            
            
            

            const txt = document.createElement("p");
            txt.textContent = question.texte;

            blocQuestion.append(titre, txt);
            boite2.append(blocQuestion);
        });
        for (let i = 0; i < list.length; i++){
            list.titre
        };
    });

    main.append(boite2);
}

function affichage(faq) {
    affichageSommaire(faq);
    afficherQuestion(faq);
}

recupFAQ();
