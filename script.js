const workshopFees = {
    "Web Design": 500,
    "JavaScript": 700,
    "Cybersecurity": 900
};

class WorkshopRegistration {
    constructor(name, email, age, workshop, session) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.workshop = workshop;
        this.session = session;
    }

    calculateFee() {
        return workshopFees[this.workshop];
    }
}

let registrations = [];

const form = document.getElementById("registrationForm");
const tableBody = document.getElementById("registrationTable");

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll(".error");
    errors.forEach(function(error) {
        error.textContent = "";
    });
}

function validateForm() {
    clearErrors();

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const ageValue = document.getElementById("age").value;
    const workshop = document.getElementById("workshop").value;
    const sessionElement = document.querySelector('input[name="session"]:checked');
    const terms = document.getElementById("terms").checked;

    if (name.replace(/\\s/g, "").length < 3) {
        showError("nameError", "Name must contain at least 3 non-space characters.");
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError("emailError", "Please enter a valid email address.");
        isValid = false;
    }

    const age = Number(ageValue);
    if (ageValue === "" || !Number.isInteger(age) || age < 16 || age > 60) {
        showError("ageError", "Age must be an integer between 16 and 60.");
        isValid = false;
    }

    if (workshop === "") {
        showError("workshopError", "Please select a workshop.");
        isValid = false;
    }

    if (sessionElement === null) {
        showError("sessionError", "Please select a session.");
        isValid = false;
    }

    if (!terms) {
        showError("termsError", "You must accept the terms and conditions.");
        isValid = false;
    }

    return isValid;
}

function displayRegistrations() {
    tableBody.innerHTML = "";

    registrations.forEach(function(registration, index) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${registration.name}</td>
            <td>${registration.email}</td>
            <td>${registration.workshop}</td>
            <td>${registration.session}</td>
            <td>${registration.calculateFee()}</td>
            <td><button class="remove-btn" onclick="removeRegistration(${index})">Remove</button></td>
        `;

        tableBody.appendChild(row);
    });

    document.getElementById("totalRegistrations").textContent = registrations.length;

    let total = 0;
    registrations.forEach(function(registration) {
        total += registration.calculateFee();
    });

    document.getElementById("totalFees").textContent = total;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (validateForm()) {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const age = Number(document.getElementById("age").value);
        const workshop = document.getElementById("workshop").value;
        const session = document.querySelector('input[name="session"]:checked').value;

        const registration = new WorkshopRegistration(
            name, email, age, workshop, session
        );

        registrations.push(registration);
        displayRegistrations();

        document.getElementById("message").textContent =
            "Registration completed successfully!";

        form.reset();
        clearErrors();
    } else {
        document.getElementById("message").textContent =
            "Please correct the errors above.";
    }
});

function removeRegistration(index) {
    registrations.splice(index, 1);
    displayRegistrations();
    document.getElementById("message").textContent =
        "Registration removed.";
}

form.addEventListener("reset", function() {
    clearErrors();
    document.getElementById("message").textContent = "";
});
