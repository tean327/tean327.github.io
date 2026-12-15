
async function recupFAQ(){
    var faq = await fetch('json/FAQ.json');
    if (!faq.ok) throw new Error("Une erreur de chargement est apparu.");
    var data = await faq.json();
    affichageSommaire(data);
    afficherQuestion(data);
}

async function affichageSommaire(faq){
    const nQ = document.querySelector("nav-question > ul");
    const partie = document.createElement("details");
    

}
//async function affichage