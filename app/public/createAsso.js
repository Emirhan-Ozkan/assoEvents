const form = document.querySelector("#userForm");
if (form) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault(); // empêche le rechargement de la page
        const nomInput = document.querySelector("#nom");
        const descriptionInput = document.querySelector("#description");
        const contactInput = document.querySelector("#contact");
        if (!nomInput || !descriptionInput || !contactInput)
            return;
        const name = nomInput.value;
        const description = descriptionInput.value;
        const contact = contactInput.value;
        console.log(name, email)
        const response = await fetch("/createAsso", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, description, contact })
        });
        form.reset();
    });
}
export {};
//# sourceMappingURL=script.js.map