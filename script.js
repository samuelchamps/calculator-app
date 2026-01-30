const display = document.getElementById("display");

function append(value) {
  display.innerText += value;
}

function clearDisplay() {
  display.innerText = "";
}

function backspace() {
  display.innerText = display.innerText.slice(0, -1);
}

function calculate() {
  try {
    display.innerText = eval(display.innerText);
  } catch {
    display.innerText = "Error";
    setTimeout(clearDisplay, 1200);
  }
}