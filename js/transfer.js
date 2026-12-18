const sendMoneyForm = document.getElementById("sendMoneyForm");

sendMoneyForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const receiverEmail = document.getElementById("receiverEmail").value.trim();
    const amount = Number(document.getElementById("amount").value);

    const sendMessage = document.getElementById("sendMessage");

    if (receiverEmail === "" || !receiverEmail.includes("@")) {
        sendMessage.textContent = "Please enter a valid receiver email.";
        sendMessage.style.color = "red";
        return;
    }

    if (amount <= 0 || !Number.isFinite(amount)) {
        sendMessage.textContent = "Please enter a valid amount.";
        sendMessage.style.color = "red";
        return;
    }

    sendMessage.textContent = "Money transfer request submitted successfully!";
    sendMessage.style.color = "green";

    sendMoneyForm.reset();
});