
const editProfileBtn = document.getElementById("editProfileBtn");

const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const studentMajor = document.getElementById("studentMajor");

// Load saved profile data
const savedProfile = JSON.parse(localStorage.getItem("studentProfile"));

if (savedProfile) {
    studentName.textContent = savedProfile.name;
    studentEmail.textContent = savedProfile.email;
    studentMajor.textContent = savedProfile.major;
}

// Edit Profile
editProfileBtn.addEventListener("click", function() {

    const newName = prompt("Enter your full name:", studentName.textContent);

    if (newName === null || newName.trim() === "") {
        return;
    }

    const newEmail = prompt("Enter your university email:", studentEmail.textContent);

    if (newEmail === null || newEmail.trim() === "") {
        return;
    }

    const newMajor = prompt("Enter your university major:", studentMajor.textContent);

    if (newMajor === null || newMajor.trim() === "") {
        return;
    }

    studentName.textContent = newName.trim();
    studentEmail.textContent = newEmail.trim();
    studentMajor.textContent = newMajor.trim();

    // Save profile data
    const profileData = {
        name: newName.trim(),
        email: newEmail.trim(),
        major: newMajor.trim()
    };

    localStorage.setItem("studentProfile", JSON.stringify(profileData));

    alert("Profile updated successfully!");
});
