document.getElementById("generateBtn").addEventListener("click", generatePassword);

function generatePassword() {
    const length = document.getElementById("length").value;
    const includeUpper = document.getElementById("uppercase").checked;
    const includeLower = document.getElementById("lowercase").checked;
    const includeNumbers = document.getElementById("numbers").checked;
    const includeSymbols = document.getElementById("symbols").checked;

    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+[]{}|;:,.<>?";
    let allChars = "";
    if (includeUpper) allChars += upper;
    if (includeLower) allChars += lower;
    if (includeNumbers) allChars += numbers;
    if (includeSymbols) allChars += symbols;

    let password = "";
    for (let i = 0; i < length; i++) {
        password += allChars.charAt(Math.floor(Math.random() * allChars.length));
    }
    document.getElementById("password").textContent = password || "Please select at least one option.";
}
