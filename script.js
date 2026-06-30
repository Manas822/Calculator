console.log("JavaScript Loaded");

// Get the display element once it's loaded in the DOM
const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        // eval() takes the string expression (e.g., "7+5") and calculates it
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}