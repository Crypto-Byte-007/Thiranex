import secrets
import string


def generate_password(length=16):

    characters = (
        string.ascii_uppercase +
        string.ascii_lowercase +
        string.digits +
        "!@#$%^&*()"
    )

    password = "".join(
        secrets.choice(characters)
        for _ in range(length)
    )

    return password