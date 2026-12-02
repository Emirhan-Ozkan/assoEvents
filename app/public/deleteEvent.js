const deleteButton = document.querySelector("#deleteButton");
if (deleteButton) {
    deleteButton.addEventListener("click", async (event) => {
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
        const id = window.location.pathname.split('/')[2];
        const response = await fetch(`/event/${id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
        });
        if (response.redirected) {
            window.location.href = response.url;
        }
        form.reset();
    });
}
export {};
//# sourceMappingURL=script.js.map