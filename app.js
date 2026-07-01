async function afficherProfil() {
  try {
    const reponse = await fetch("https://api.github.com/users/Victor-Alvia");

    if (!reponse.ok) {
      throw new Error("Utilisateur introuvable");
    }

    const data = await reponse.json();

    document.querySelector("#profil").innerHTML = `
      <h2>${data.name}</h2>
      <p>Followers : ${data.followers}</p>
      <p>Repos publics : ${data.public_repos}</p>
    `;
  } catch(erreur) {
    document.querySelector("#profil").innerHTML = "Erreur : " + erreur.message;
  }
}

afficherProfil();