
const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

convertBtn.addEventListener("click", convertTemperature);

function convertTemperature() {

    const temperature = parseFloat(temperatureInput.value);

    // Input validation
    if (temperatureInput.value.trim() === "" || isNaN(temperature)) {
        result.innerHTML = "<p>Please enter a valid temperature!</p>";
        return;
    }

    // Convert input temperature into Celsius
    let celsius;

    if (fromUnit.value === "C") {
        celsius = temperature;
    }
    else if (fromUnit.value === "F") {
        celsius = (temperature - 32) * 5 / 9;
    }
    else if (fromUnit.value === "K") {
        celsius = temperature - 273.15;
    }

    // Absolute zero validation
    if (celsius < -273.15) {
        result.innerHTML = "<p>Temperature cannot be below absolute zero!</p>";
        return;
    }

    // Convert Celsius into selected output unit
    let converted;

    if (toUnit.value === "C") {
        converted = celsius;
    }
    else if (toUnit.value === "F") {
        converted = (celsius * 9 / 5) + 32;
    }
    else if (toUnit.value === "K") {
        converted = celsius + 273.15;
    }

    const symbols = {
        C: "°C",
        F: "°F",
        K: "K"
    };

    result.innerHTML = `
        <p>${temperature} ${symbols[fromUnit.value]}</p>
        <h2>${converted.toFixed(2)} ${symbols[toUnit.value]}</h2>
    `;
}
