/*
 * Q10 – Registration Form Validation
 * 1. Check Name field -> not empty.
 * 2. Check Email field -> valid format and uniqueness.
 * 3. Check Password -> minimum 8 characters.
 * 4. Show success message if all fields valid.
 * 5. Highlight invalid fields dynamically with red border using .css().
 */

$(document).ready(function () {
    // Load existing registered emails from the DOM list for uniqueness checking
    const registeredEmails = $("#registeredEmailsList li").map(function () {
        return $(this).text().trim().toLowerCase();
    }).get();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 5. Helper: apply red border on invalid input or green border on valid input via .css()
    function setFieldValidity($input, $errorEl, errorMessage) {
        if (errorMessage) {
            $input.css("border", "2px solid #dc2626");
            $errorEl.text(errorMessage);
            return false;
        }
        $input.css("border", "2px solid #16a34a");
        $errorEl.text("");
        return true;
    }

    // 1. Validate Name field (not empty)
    function validateName() {
        const value = $("#fullName").val().trim();
        return setFieldValidity(
            $("#fullName"),
            $("#nameError"),
            value === "" ? "Name cannot be empty." : ""
        );
    }

    // 2. Validate Email field (valid format AND uniqueness)
    function validateEmail() {
        const value = $("#emailInput").val().trim().toLowerCase();
        if (!value) {
            return setFieldValidity($("#emailInput"), $("#emailError"), "Email is required.");
        }
        if (!emailRegex.test(value)) {
            return setFieldValidity($("#emailInput"), $("#emailError"), "Please enter a valid email address.");
        }
        if (registeredEmails.includes(value)) {
            return setFieldValidity($("#emailInput"), $("#emailError"), "This email is already registered.");
        }
        return setFieldValidity($("#emailInput"), $("#emailError"), "");
    }

    // 3. Validate Password field (minimum 8 characters)
    function validatePassword() {
        const value = $("#passwordInput").val();
        return setFieldValidity(
            $("#passwordInput"),
            $("#passwordError"),
            value.length < 8 ? "Password must be at least 8 characters long." : ""
        );
    }

    // Live field validation while typing
    $("#fullName").on("input blur", validateName);
    $("#emailInput").on("input blur", validateEmail);
    $("#passwordInput").on("input blur", validatePassword);

    // 4. Form submission: validate all fields and show success message if all pass
    $("#registrationForm").on("submit", function (event) {
        event.preventDefault();
        $("#formFeedback").hide();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();

        if (isNameValid && isEmailValid && isPasswordValid) {
            const newEmail = $("#emailInput").val().trim().toLowerCase();
            registeredEmails.push(newEmail);
            $("#registeredEmailsList").append($("<li></li>").text(newEmail));

            $("#formFeedback")
                .text("Registration successful! Welcome, " + $("#fullName").val().trim() + ".")
                .fadeIn(200);

            this.reset();
            $("#fullName, #emailInput, #passwordInput").css("border", "2px solid #cbd5e1");
        }
    });
});
