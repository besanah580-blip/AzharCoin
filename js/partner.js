const partnerForm = document.getElementById("partnerForm");

partnerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const major = document.getElementById("major").value.trim();
    const course = document.getElementById("course").value.trim();
    const studyLevel = document.getElementById("studyLevel").value.trim();

    const partnerResults = document.getElementById("partnerResults");

    if (major === "" || course === "" || studyLevel === "") {
        partnerResults.textContent = "Please fill in all fields.";
        partnerResults.style.color = "red";
        return;
    }

    partnerResults.textContent =
        "Your search request has been submitted successfully!";

    partnerResults.style.color = "green";

    partnerForm.reset();
});