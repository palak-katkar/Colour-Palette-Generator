
const palette = document.getElementById("palette");

const generateBtn = document.getElementById("generateBtn");

const historyList = document.getElementById("historyList");

const toast = document.getElementById("toast");

let paletteColors = [];

let lockedColors = [false, false, false, false, false];

let paletteHistory = [];


// Generate random HEX colour

function generateRandomColor() {

    const letters = "0123456789ABCDEF";

    let color = "#";

    for (let i = 0; i < 6; i++) {

        color += letters[Math.floor(Math.random() * 16)];

    }

    return color;

}


// Convert HEX into RGB

function hexToRGB(hex) {

    const r = parseInt(hex.substring(1, 3), 16);

    const g = parseInt(hex.substring(3, 5), 16);

    const b = parseInt(hex.substring(5, 7), 16);

    return `rgb(${r}, ${g}, ${b})`;

}


// Show notification

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 1800);

}


// Copy colour code

async function copyColor(color) {

    try {

        await navigator.clipboard.writeText(color);

        showToast(color + " copied!");

    } catch (error) {

        showToast("Unable to copy colour.");

    }

}


// Lock or unlock colour

function lockColor(index) {

    lockedColors[index] = !lockedColors[index];

    const button = document.getElementById(`lock-${index}`);

    button.textContent = lockedColors[index] ? "🔒" : "🔓";

    showToast(
        lockedColors[index]
        ? "Colour locked!"
        : "Colour unlocked!"
    );

}


// Create colour strips

function createColorStrip(color, index) {

    const strip = document.createElement("div");

    strip.className = "color-strip";

    strip.style.backgroundColor = color;

    strip.innerHTML = `

        <div class="strip-top">

            <span class="color-number">
                0${index + 1}
            </span>

            <button
                class="lock-btn"
                id="lock-${index}"
                title="Lock colour"
            >
                ${lockedColors[index] ? "🔒" : "🔓"}
            </button>

        </div>


        <div class="strip-bottom">

            <button
                class="hex-code"
                title="Copy HEX"
            >
                ${color}
            </button>

            <button
                class="rgb-code"
                title="Copy RGB"
            >
                ${hexToRGB(color)}
            </button>

        </div>

    `;

    strip.querySelector(".lock-btn").addEventListener("click", () => {

        lockColor(index);

    });

    strip.querySelector(".hex-code").addEventListener("click", () => {

        copyColor(color);

    });

    strip.querySelector(".rgb-code").addEventListener("click", () => {

        copyColor(hexToRGB(color));

    });

    return strip;

}


// Generate palette

function generatePalette() {

    palette.innerHTML = "";

    for (let i = 0; i < 5; i++) {

        if (!lockedColors[i] || !paletteColors[i]) {

            paletteColors[i] = generateRandomColor();

        }

        const strip = createColorStrip(paletteColors[i], i);

        palette.appendChild(strip);

    }

    saveHistory();

}


// Save palette history

function saveHistory() {

    const currentPalette = [...paletteColors];

    const exists = paletteHistory.some(item =>
        JSON.stringify(item) === JSON.stringify(currentPalette)
    );

    if (!exists) {

        paletteHistory.unshift(currentPalette);

        if (paletteHistory.length > 5) {

            paletteHistory.pop();

        }

    }

    displayHistory();

}


// Display recent palettes

function displayHistory() {

    historyList.innerHTML = "";

    if (paletteHistory.length === 0) {

        historyList.innerHTML = `
            <p class="empty-history">
                Your recent palettes will appear here.
            </p>
        `;

        return;

    }

    paletteHistory.forEach((colors, index) => {

        const historyItem = document.createElement("div");

        historyItem.className = "history-item";

        colors.forEach(color => {

            const colorBox = document.createElement("div");

            colorBox.className = "history-color";

            colorBox.style.backgroundColor = color;

            historyItem.appendChild(colorBox);

        });

        historyItem.title = "Load this palette";

        historyItem.addEventListener("click", () => {

            paletteColors = [...colors];

            lockedColors = [false, false, false, false, false];

            generatePalette();

            showToast("Palette restored!");

        });

        historyList.appendChild(historyItem);

    });

}


// Generate button

generateBtn.addEventListener("click", generatePalette);


// Spacebar shortcut

document.addEventListener("keydown", function(event) {

    if (
        event.code === "Space" &&
        !["BUTTON", "INPUT", "TEXTAREA"].includes(event.target.tagName)
    ) {

        event.preventDefault();

        generatePalette();

    }

});


// Initial palette

generatePalette();
