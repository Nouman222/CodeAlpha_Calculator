const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

/* Keyboard Support */
document.addEventListener("keydown", function (e) {
    if (
        (e.key >= 0 && e.key <= 9) ||
        e.key === "+" || e.key === "-" ||
        e.key === "*" || e.key === "/" ||
        e.key === "."
    ) {
        appendValue(e.key);
    }

    if (e.key === "Enter") {
        calculateResult();
    }

    if (e.key === "Backspace") {
        deleteLast();
    }

    if (e.key === "Escape") {
        clearDisplay();
    }
});
