const projets = [
    {
        titre: "Projet HTML",
        categorie: "HTML"
    },
    {
        titre: "Projet CSS",
        categorie: "CSS"
    },
    {
        titre: "Projet JavaScript",
        categorie: "JavaScript"
    }
];

const liste = document.getElementById("liste-projets");

projets.forEach(projet => {

    const div = document.createElement("div");

    div.innerHTML = `
        <h3>${projet.titre}</h3>
        <p>${projet.categorie}</p>
    `;

    liste.appendChild(div);
});

const formulaire = document.getElementById("contactForm");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const resultat = document.getElementById("resultat");

    if (nom === "" || email === "" || message === "") {

        resultat.textContent =
            "Veuillez remplir tous les champs.";

        resultat.style.color = "red";

    } else {

        resultat.textContent =
            "Message envoyé avec succès !";

        resultat.style.color = "green";
    }
});
