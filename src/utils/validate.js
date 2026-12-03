// src/utils/validate.js

// Regex patterns live in one place so every form uses the same rules.

// Email: letters, digits and . _ % - before one "@", then a domain ending in a TLD (.com, .in)
const EMAIL_REGEX = /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Password: 8+ characters with at least one digit, one lowercase and one uppercase letter.
// (?=...) is a "lookahead": it checks a rule without consuming characters,
// so every rule is verified against the whole string.
const PASSWORD_REGEX = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

// Name: letters and spaces only, 2-50 characters (e.g. "Shiwali Saraswat")
const NAME_REGEX = /^[a-zA-Z ]{2,50}$/;

// Phone (Indian mobile): 10 digits starting with 6-9
const PHONE_REGEX = /^[6-9]\d{9}$/;

const PASSWORD_HINT =
    "Password needs 8+ characters with an uppercase letter, a lowercase letter and a number";

/**
 * Login: only check the email format and that a password was typed.
 * Password strength is NOT checked here, because Firebase decides if the
 * password is correct (and older passwords may not follow the newer rules).
 *
 * @returns {string|null} The first error message, or null if valid.
 */
export const validateLogin = (email, password) => {
    if (!EMAIL_REGEX.test(email)) return "Email ID is not valid";
    if (!password) return "Password is required";

    return null;
};

/**
 * Sign up: email format plus password strength.
 *
 * @returns {string|null} The first error message, or null if valid.
 */
export const validateSignUp = (email, password) => {
    if (!EMAIL_REGEX.test(email)) return "Email ID is not valid";
    if (!PASSWORD_REGEX.test(password)) return PASSWORD_HINT;

    return null;
};

/**
 * Profile page: name is required; the new password is optional,
 * but if one is entered it must meet the strength rule.
 * Email is read-only on the profile page, so it is not validated here.
 *
 * @returns {string|null} The first error message, or null if valid.
 */
export const validateProfile = (name, newPassword = "") => {
    if (!NAME_REGEX.test(name)) return "Name should be 2-50 letters and spaces only";
    if (newPassword && !PASSWORD_REGEX.test(newPassword)) return PASSWORD_HINT;

    return null;
};

/**
 * Optional: phone check, for when you add a phone field back.
 * Note that Firebase's updateProfile cannot store a phone number.
 */
export const validatePhone = (phone) => {
    if (!PHONE_REGEX.test(phone)) return "Phone is not valid";

    return null;
};
