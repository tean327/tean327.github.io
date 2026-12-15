async function loadJSON() {
  const response = await fetch('../json/ambassadrices.json');
  if (!response.ok) throw new Error('Could not load .json file');
  return await response.json();
}

async function chargerAmbassadrices() {
  const sauvegarde = localStorage.getItem('ambassadrices');
  if (sauvegarde) {
    return JSON.parse(sauvegarde);
  }

  const depuisFichier = await loadJSON();
  localStorage.setItem('ambassadrices', JSON.stringify(depuisFichier));
  return depuisFichier;
}

async function GérerInscriptionProgrammeAmbassadrice() { 
  const ambassadrices = await chargerAmbassadrices();

  const form = document.getElementById('formAmbassadrice');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(event.currentTarget));

    ambassadrices.push(data);
    localStorage.setItem('ambassadrices', JSON.stringify(ambassadrices));

    alert('Inscription enregistrée : ' + JSON.stringify(data));
    form.reset();
  });
}

GérerInscriptionProgrammeAmbassadrice();

