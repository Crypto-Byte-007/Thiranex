const passwordInput = document.getElementById("password");

async function analyzePassword() {

    const password = passwordInput.value;

    if (!password) {
        resetUI();
        return;
    }

    const response = await fetch("/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            password: password
        })
    });

    const result = await response.json();

    updateUI(result);

    generateHash(password);
}

function updateUI(result) {

    document.getElementById("score").textContent =
        `${result.score}/100`;

    document.getElementById("strengthText").textContent =
        result.strength;

    const progress =
        document.getElementById("progress");

    progress.style.width =
        result.score + "%";

    if (result.score < 40) {

        progress.style.background =
            "#ef4444";

    } else if (result.score < 70) {

        progress.style.background =
            "#f59e0b";

    } else {

        progress.style.background =
            "#22c55e";
    }

    document.getElementById("length").innerHTML =
        result.length
            ? "✅ Minimum 8 characters"
            : "❌ Minimum 8 characters";

    document.getElementById("upper").innerHTML =
        result.upper
            ? "✅ Uppercase letter"
            : "❌ Uppercase letter";

    document.getElementById("lower").innerHTML =
        result.lower
            ? "✅ Lowercase letter"
            : "❌ Lowercase letter";

    document.getElementById("number").innerHTML =
        result.number
            ? "✅ Number"
            : "❌ Number";

    document.getElementById("special").innerHTML =
        result.special
            ? "✅ Special character"
            : "❌ Special character";

    const feedback =
        document.getElementById("feedback");

    feedback.innerHTML = "";

    result.feedback.forEach(item => {

        feedback.innerHTML +=
            `<p>• ${item}</p>`;
    });
}

function togglePassword() {

    if (
        passwordInput.type === "password"
    ) {

        passwordInput.type = "text";

    } else {

        passwordInput.type = "password";
    }
}

async function generatePassword() {

    const response =
        await fetch("/generate");

    const data =
        await response.json();

    passwordInput.value =
        data.password;

    analyzePassword();
}

function copyPassword() {

    const password =
        passwordInput.value;

    if (!password) {
        alert("No password available");
        return;
    }

    navigator.clipboard.writeText(
        password
    );

    alert("Password copied!");
}

async function generateHash(password) {

    const encoder =
        new TextEncoder();

    const data =
        encoder.encode(password);

    const hashBuffer =
        await crypto.subtle.digest(
            "SHA-256",
            data
        );

    const hashArray =
        Array.from(
            new Uint8Array(hashBuffer)
        );

    const hashHex =
        hashArray
            .map(byte =>
                byte
                    .toString(16)
                    .padStart(2, "0")
            )
            .join("");

    document.getElementById(
        "hash"
    ).value = hashHex;
}

function resetUI() {

    document.getElementById(
        "score"
    ).textContent = "0/100";

    document.getElementById(
        "strengthText"
    ).textContent =
        "Not Analyzed";

    document.getElementById(
        "progress"
    ).style.width = "0%";

    document.getElementById(
        "feedback"
    ).innerHTML =
        "Enter a password to begin analysis.";

    document.getElementById(
        "hash"
    ).value = "";
}

passwordInput.addEventListener(
    "keyup",
    analyzePassword
);