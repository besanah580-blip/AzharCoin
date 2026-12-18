const addMoneyForm = document.getElementById("addMoneyForm");

addMoneyForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const amount = Number(document.getElementById("amount").value);
    const paymentMethod = document.getElementById("paymentMethod").value;

    const addMoneyMessage = document.getElementById("addMoneyMessage");

    if (!Number.isFinite(amount) || amount <= 0) {
        addMoneyMessage.textContent = "Please enter a valid amount.";
        addMoneyMessage.style.color = "red";
        return;
    }

    if (paymentMethod === "") {
        addMoneyMessage.textContent = "Please select a payment method.";
        addMoneyMessage.style.color = "red";
        return;
    }

    addMoneyMessage.textContent = "Your balance request has been submitted successfully!";
    addMoneyMessage.style.color = "green";

    addMoneyForm.reset();
});