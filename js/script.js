// ======================================
// Volunteer Interest Tracker
// ======================================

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

const form =
    document.getElementById(
        "interest-form"
    );

const nameInput =
    document.getElementById(
        "name"
    );

const emailInput =
    document.getElementById(
        "email"
    );

const messageInput =
    document.getElementById(
        "message"
    );


// ======================================
// Storage Functions
// ======================================

function saveUserData() {

    const userData = {

        name:
            nameInput.value,

        preference:
            interestSelect.value

    };

    localStorage.setItem(
        "userData",
        JSON.stringify(userData)
    );

    savedMessage.textContent =
        "Preference saved successfully.";
}

function loadUserData() {

    const storedData =
        localStorage.getItem(
            "userData"
        );

    if (storedData) {

        const userData =
            JSON.parse(
                storedData
            );

        nameInput.value =
            userData.name || "";

        interestSelect.value =
            userData.preference || "";

        if (
            userData.preference
        )
        {
            savedMessage.textContent =
                "Current preference: " +
                userData.preference;
        }
    }
}


// ======================================
// Error Functions
// ======================================

function showError(
    inputElement,
    message
)
{
    const errorElement =
        document.getElementById(
            inputElement.id +
            "-error"
        );

    if (errorElement) {

        errorElement.textContent =
            message;
    }

    inputElement.classList.add(
        "input-error"
    );
}

function clearFieldError(
    inputElement
)
{
    const errorElement =
        document.getElementById(
            inputElement.id +
            "-error"
        );

    if (errorElement) {

        errorElement.textContent =
            "";
    }

    inputElement.classList.remove(
        "input-error"
    );
}

function clearAllErrors() {

    clearFieldError(
        nameInput
    );

    clearFieldError(
        emailInput
    );

    clearFieldError(
        messageInput
    );
}


// ======================================
// Real-Time Validation
// ======================================

nameInput.addEventListener(
    "input",
    function() {

        if (
            nameInput.value.trim() !== ""
        )
        {
            clearFieldError(
                nameInput
            );
        }
    }
);

emailInput.addEventListener(
    "input",
    function() {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            emailPattern.test(
                emailInput.value
            )
        )
        {
            clearFieldError(
                emailInput
            );
        }
    }
);

messageInput.addEventListener(
    "input",
    function() {

        if (
            messageInput.value.trim()
                .length >= 10
        )
        {
            clearFieldError(
                messageInput
            );
        }
    }
);


// ======================================
// Save Preference Button
// ======================================

saveButton.addEventListener(
    "click",
    saveUserData
);


// ======================================
// Form Validation
// ======================================

form.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        clearAllErrors();

        let isValid = true;

        // Name validation

        if (
            nameInput.value.trim() === ""
        )
        {
            showError(
                nameInput,
                "Full name is required."
            );

            isValid = false;
        }

        // Email validation

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !emailPattern.test(
                emailInput.value
            )
        )
        {
            showError(
                emailInput,
                "Please enter a valid email address."
            );

            isValid = false;
        }

        // Message validation

        if (
            messageInput.value.trim()
                .length < 10
        )
        {
            showError(
                messageInput,
                "Message must contain at least 10 characters."
            );

            isValid = false;
        }

        if (!isValid) {

            return;
        }

        saveUserData();

        alert(
            "Form submitted successfully."
        );

    }
);


// ======================================
// Initial Load
// ======================================

loadUserData();