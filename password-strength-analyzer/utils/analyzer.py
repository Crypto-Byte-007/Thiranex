import re


COMMON_PASSWORDS = {
    "password",
    "password123",
    "123456",
    "12345678",
    "123456789",
    "admin",
    "qwerty",
    "welcome",
    "letmein",
    "football",
    "monkey",
    "abc123"
}


def analyze_password(password):

    score = 0
    feedback = []

    has_length = len(password) >= 8
    has_upper = bool(re.search(r"[A-Z]", password))
    has_lower = bool(re.search(r"[a-z]", password))
    has_number = bool(re.search(r"\d", password))
    has_special = bool(
        re.search(
            r"[!@#$%^&*()_+\-=\[\]{};':\"\\|,.<>\/?]",
            password
        )
    )

    # Length Score
    if len(password) >= 8:
        score += 20
    else:
        feedback.append(
            "Use at least 8 characters."
        )

    # Uppercase
    if has_upper:
        score += 20
    else:
        feedback.append(
            "Add uppercase letters."
        )

    # Lowercase
    if has_lower:
        score += 20
    else:
        feedback.append(
            "Add lowercase letters."
        )

    # Numbers
    if has_number:
        score += 20
    else:
        feedback.append(
            "Add numbers."
        )

    # Special Characters
    if has_special:
        score += 20
    else:
        feedback.append(
            "Add special characters."
        )

    # Common Password Detection
    if password.lower() in COMMON_PASSWORDS:

        score = max(score - 30, 0)

        feedback.append(
            "Common password detected."
        )

    # Strength Level
    if score <= 40:
        strength = "Weak"
    elif score <= 70:
        strength = "Medium"
    else:
        strength = "Strong"

    # Suggestions
    if score < 80:

        suggested = (
            password
            .replace("a", "@")
            .replace("A", "@")
            .replace("e", "3")
            .replace("E", "3")
            .replace("o", "0")
            .replace("O", "0")
            + "!2025"
        )

        feedback.append(
            f"Suggested stronger password: {suggested}"
        )

    return {
        "score": score,
        "strength": strength,
        "length": has_length,
        "upper": has_upper,
        "lower": has_lower,
        "number": has_number,
        "special": has_special,
        "feedback": feedback
    }