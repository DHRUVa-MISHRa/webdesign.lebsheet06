function showMessage() {
    alert("Welcome to the HTML, CSS, and JavaScript Lab Project!");
}

function changeText() {
    document.getElementById("changeText").innerHTML =
        "The text has been changed successfully using JavaScript.";
}

function changeBackground() {
    document.body.style.backgroundColor = "#dff9fb";
}

function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return false;
    }

    if (email === "") {
        alert("Please enter your email.");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}