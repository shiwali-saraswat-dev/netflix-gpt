/**
 * Validates login form input (email and password).
 *
 * @param {string} email - The email address entered by the user.
 * @param {string} password - The password entered by the user.
 * @returns {string|null} An error message for the first failed check,
 *                        or null if both email and password are valid.
 */
export const validateLogin = (email, password) => {
    // Email format check:
    // - local part: letters, digits, and . _ % -
    // - one "@" symbol
    // - domain: letters, digits, dots, and hyphens
    // - ends with a dot followed by a TLD of at least 2 letters (e.g. .com, .in)
    const isEmailValid = /^([a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/.test(
        email
    );

    // Password strength check. The password must:
    // - be at least 8 characters long
    // - contain at least one digit            -> (?=.*\d)
    // - contain at least one lowercase letter -> (?=.*[a-z])
    // - contain at least one uppercase letter -> (?=.*[A-Z])
    // (?=...) is a "lookahead": it checks a rule without consuming characters,
    // so all rules are verified against the whole string.
    const isPasswordValid = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

    // Return the first error found, so the UI can show one message at a time.
    if (!isEmailValid) return "Email ID is not valid";
    if (!isPasswordValid) return "Password is not valid";

    // null means no errors: both inputs passed validation.
    return null;
};