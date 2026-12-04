// GET FORM ELEMENT

const form = document.getElementById("resumeForm");


// GET PHOTO INPUT

const photo = document.getElementById("photo");


// STORE PHOTO URL

let photoURL = "";


// PHOTO UPLOAD FUNCTION

photo.addEventListener("change", function() {

    const file = photo.files[0];

    if (file) {

        // Check image file type
        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            photo.value = "";
            return;
        }

        // Remove previous photo URL
        if (photoURL) {
            URL.revokeObjectURL(photoURL);
        }

        // Create image URL
        photoURL = URL.createObjectURL(file);

        // Display uploaded photo
        const previewPhoto =
            document.getElementById("previewPhoto");

        previewPhoto.src = photoURL;

        previewPhoto.style.display = "block";

    }

});


// GENERATE RESUME FUNCTION

form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();


    // GET USER DETAILS

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const phone =
        document.getElementById("phone").value;

    const address =
        document.getElementById("address").value;

    const objective =
        document.getElementById("objective").value;

    const education =
        document.getElementById("education").value;

    const skills =
        document.getElementById("skills").value;

    const projects =
        document.getElementById("projects").value;

    const achievements =
        document.getElementById("achievements").value;


    // DISPLAY DETAILS IN RESUME

    document.getElementById("previewName").textContent =
        name;

    document.getElementById("previewContact").textContent =
        [email, phone, address].filter(Boolean).join(" | ");

    document.getElementById("previewObjective").textContent =
        objective;

    document.getElementById("previewEducation").textContent =
        education;

    document.getElementById("previewSkills").textContent =
        skills;

    document.getElementById("previewProjects").textContent =
        projects;

    document.getElementById("previewAchievements").textContent =
        achievements;


    // SUCCESS MESSAGE

    alert("Your resume has been generated successfully!");

});


// DARK MODE / LIGHT MODE

const themeToggle =
    document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    // Switch theme
    document.body.classList.toggle("dark-mode");

    // Check current theme
    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

});


// DOWNLOAD RESUME AS PDF

const downloadBtn =
    document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", function() {

    window.print();

});