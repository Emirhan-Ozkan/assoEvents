const form = document.querySelector("#eventForm");
if (form) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault(); // empêche le rechargement de la page


        /*
        <form id="eventForm">
        <input type="text" id="title" name="title" placeholder="Titre" required>
        <input type="text" id="description" name="description" placeholder="Description" required>
        <input type="date" id="date" name="date" required>
        <input type="text" id="lieu" name="lieu" placeholder="Lieu" required>
        <input type="number" id="capacite" name="capacite" required>
        <input type="text" id="categorie" name="categorie" placeholder="Catégorie" required>
        <input type="text" id="asso" name="asso" placeholder="Nom de l'association" required>
        <button type="submit">Créer</button>
    </form>
        */
        const titleInput = document.querySelector("#title");
        const descriptionInput = document.querySelector("#description");
        const dateInput = document.querySelector("#date");
        const lieuInput = document.querySelector("#lieu");
        const capaciteInput = document.querySelector("#capacite");
        const categorieInput = document.querySelector("#categorie");
        const assoInput = document.querySelector("#asso");
        const id = window.location.pathname.split('/')[2];
        if (!titleInput || !descriptionInput || !dateInput || !lieuInput || !capaciteInput || !categorieInput || !assoInput)
            return;
        const title = titleInput.value;
        const description = descriptionInput.value;
        const date = dateInput.value;
        const lieu = lieuInput.value;
        const capacite = capaciteInput.value;
        const categorie = categorieInput.value;
        const asso = assoInput.value;
        const response = await fetch(`/updateEvent/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description, date, lieu, capacite, categorie, asso })
        });
        if (response.redirected) {
            window.location.href = response.url;
        }
        form.reset();
    });
}
export {};
//# sourceMappingURL=script.js.map