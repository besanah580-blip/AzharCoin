const buyButtons = document.querySelectorAll(".buy-btn");

const purchaseMessage = document.getElementById("purchaseMessage");

buyButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const bookName = button.dataset.book;
        const price = button.dataset.price;

        purchaseMessage.textContent =
            "Your purchase request for " + bookName +
            " (" + price + " AZC) has been submitted successfully!";

        purchaseMessage.style.color = "green";

    });

});