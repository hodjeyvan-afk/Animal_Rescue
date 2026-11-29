// --------------------------------
// Volunteer Interest Tracker
// --------------------------------

const interestSelect =
    document.getElementById(
        "volunteer-interest"
    );

const saveButton =
    document.getElementById(
        "save-interest"
    );

const savedMessage =
    document.getElementById(
        "saved-message"
    );

function savePreference() {

    const selectedValue =
        interestSelect.value;

    if (selectedValue !== "") {

        localStorage.setItem(
            "volunteerPreference",
            selectedValue
        );

        savedMessage.textContent =
            "Preference saved successfully.";
    }
}

function loadPreference() {

    const savedPreference =
        localStorage.getItem(
            "volunteerPreference"
        );

    if (savedPreference) {

        interestSelect.value =
            savedPreference;

        savedMessage.textContent =
            "Current preference: " +
            savedPreference;
    }
}

saveButton.addEventListener(
    "click",
    savePreference
);

loadPreference();


// --------------------------------
// Form Validation
// --------------------------------

const form =
    document.querySelector("form");

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const messageInput =
    document.getElementById("message");

function showError(
    inputElement,
    message
)
{
    let error =
        inputElement.nextElementSibling;

    if (
        !error ||
        !error.classList.contains(
            "error-message"
        )
    ) {

        error =
            document.createElement(
                "p"
            );

        error.className =
            "error-message";

        inputElement.after(error);
    }

    error.textContent =
        message;

    inputElement.classList.add(
        "input-error"
    );
}

function clearErrors() {

    document
        .querySelectorAll(
            ".error-message"
        )
        .forEach(
            error => error.remove()
        );

    document
        .querySelectorAll(
            ".input-error"
        )
        .forEach(
            field =>
            field.classList.remove(
                "input-error"
            )
        );
}

form.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        clearErrors();

        let isValid = true;

        if (
            nameInput.value.trim() === ""
        )
        {
            showError(
                nameInput,
                "Name is required."
            );

            isValid = false;
        }

        if (
            !emailInput.value.includes("@")
        )
        {
            showError(
                emailInput,
                "Enter a valid email address."
            );

            isValid = false;
        }

        if (
            messageInput.value.trim().length < 10
        )
        {
            showError(
                messageInput,
                "Message must contain at least 10 characters."
            );

            isValid = false;
        }

        if (isValid) {

            alert(
                "Form submitted successfully."
            );

            localStorage.removeItem(
                "formName"
            );

        }
    }
);


// --------------------------------
// Form autosave
// --------------------------------

nameInput.addEventListener(
    "input",
    function() {

        localStorage.setItem(
            "savedName",
            nameInput.value
        );
    }
);

function loadSavedName() {

    const savedName =
        localStorage.getItem(
            "savedName"
        );

    if (savedName) {

        nameInput.value =
            savedName;
    }
}

loadSavedName();