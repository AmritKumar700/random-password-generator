const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numberEl = document.getElementById('number');
const symbolEl = document.getElementById('symbol');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');

// All character functions
const randomFunc = {
    lower: getRandomLowercase, 
    upper: getRandomUppercase,
    number: getRandomNumber,
    symbol: getRandomSymbols
};

// Event Listener for Generate Button
generateEl.addEventListener('click', () => {
    const length = +lengthEl.value; // Unary plus converts string to number
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numberEl.checked;
    const hasSymbol = symbolEl.checked;

    resultEl.innerText = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
});

// Event Listener for Clipboard Button
clipboardEl.addEventListener('click', () => {
    const password = resultEl.innerText;

    if (!password) {
        return; // No password to copy
    }

    // Modern way to copy to clipboard (requires HTTPS)
    navigator.clipboard.writeText(password)
        .then(() => {
            alert('Password copied to clipboard!');
        })
        .catch(err => {
            // Fallback for older browsers or if permission denied (though alert might be blocked)
            console.error('Failed to copy password: ', err);
            // Older method for copying (less reliable, might trigger deprecated warnings)
            const textarea = document.createElement('textarea');
            textarea.value = password;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            textarea.remove();
            alert('Password copied to clipboard! (using fallback)');
        });
});


// Password Generation Logic
function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = '';
    // Filter out unchecked types
    const typesArr = [
        { type: 'lower', checked: lower },
        { type: 'upper', checked: upper },
        { type: 'number', checked: number },
        { type: 'symbol', checked: symbol }
    ].filter(item => item.checked);

    const typesCount = typesArr.length;

    if (typesCount === 0) {
        return ''; // No types selected, return empty string
    }

    // Generate characters
    for (let i = 0; i < length; i += typesCount) {
        typesArr.forEach(type => {
            const funcKey = type.type; // e.g., 'lower', 'upper'
            if (randomFunc[funcKey]) {
                generatedPassword += randomFunc[funcKey]();
            }
        });
    }

    // Trim to exact length and shuffle for true randomness
    const finalPassword = generatedPassword.slice(0, length);
    return shuffleString(finalPassword);
}

// Helper function to shuffle a string (Fisher-Yates algorithm)
function shuffleString(str) {
    let array = str.split("");
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; // ES6 destructuring for swap
    }
    return array.join("");
}

// Character Generation Functions

// to generate lowercase 97-122 char-code
function getRandomLowercase() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

// to generate uppercase 65-90 char-code
function getRandomUppercase() { // Corrected typo here
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65); // Corrected ASCII range for uppercase
}

// to generate random number 48 - 57 (as characters)
function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48); // Returns char '0'-'9'
}

function getRandomSymbols() {
    const symbols = "!@#$%^&*()_+-=[]{}|;':\",.<>/?`~"; // Expanded symbol list
    return symbols[Math.floor(Math.random() * symbols.length)];
}