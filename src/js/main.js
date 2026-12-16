
const buttons = document.querySelectorAll(".register-btn");
const eventSelect = document.querySelector("#event");
const form = document.querySelector("#registration-form");
const message = document.querySelector("#message");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        eventSelect.value = button.dataset.event;
        document.querySelector("#registration").scrollIntoView({
            behavior: "smooth"
        });
    });
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#name").value;
    const selectedEvent = eventSelect.value;

    message.textContent =
        `Merci ${name} ! Votre demande pour ${selectedEvent} a été enregistrée.`;

    form.reset();
});
