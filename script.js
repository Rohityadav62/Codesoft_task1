const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

function append(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    // Evaluate expression safely (for this simple use-case)
    const result = eval(display.value);
    display.value = (result !== undefined) ? result : "";
  } catch {
    display.value = "Error";
  }
}

// Click handling
buttons.forEach(btn => {
  const action = btn.dataset.action;
  const value = btn.dataset.value;

  btn.addEventListener("click", () => {
    if (action === "clear") return clearDisplay();
    if (action === "equal") return calculate();
    if (value !== undefined) return append(value);
  });
});

// Optional: basic keyboard support
window.addEventListener("keydown", (e) => {
  const allowed = "0123456789.+-*/";
  if (allowed.includes(e.key)) append(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") display.value = display.value.slice(0, -1);
  if (e.key.toLowerCase() === "c") clearDisplay();
});
// Allow keyboard input
document.addEventListener("keydown", function(event) {
  let key = event.key;

  if (!isNaN(key) || ["+", "-", "*", "/"].includes(key)) {
    appendToDisplay(key);
  } else if (key === "Enter") {
    event.preventDefault(); // stop form submit / page reload
    calculateResult();      // instead, run calculation
  } else if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (key.toLowerCase() === "c") {
    clearDisplay();
  }
});