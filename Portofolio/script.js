console.log("Portfolio loaded!");

// ---------- Animacija  ----------
let text = "Erin Sulejmani";
let index = 0;
function type() {
  if (index < text.length) {
    document.getElementById("typing").textContent += text[index];
    index++;
    setTimeout(type, 120);
  }
}
type();

// ---------- SMOOTH SCROLL ----------
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ---------- LIGHT/DARK MODE ----------
const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
});

// ---------- MOBILE MENU ----------
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");
menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// ---------- PROJECT CARDS CLICK ----------
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const title = card.querySelector("h3").textContent;

    if(title === "Red Cross"){
      window.open("https://crvenkrst-gostivar.org.mk/en/home/", "_blank");
    } else if(title === "Calculator"){
      window.open("calculator.html", "_blank"); // <-- links to calculator page
    } else if(title === "Portfolio Website"){
      alert("This is the current portfolio!");
    } else {
      alert("This project will be available soon!");
    }
  });
});

// ---------- CALCULATOR FUNCTIONALITY ----------
const calculator = document.querySelector('#calculator-project .calculator');
const keys = calculator.querySelector('.calculator-keys');
const display = calculator.querySelector('.calculator-screen');

keys.addEventListener('click', e => {
    if (e.target.matches('button')) {
        const key = e.target;
        const keyContent = key.textContent;
        const displayedNum = display.value;

        // Numbers
        if (!key.classList.contains('operator') && !key.classList.contains('function')) {
            if (displayedNum === '' || displayedNum === '0' || displayedNum === 'Error') {
                display.value = keyContent;
            } else {
                display.value = displayedNum + keyContent;
            }
        }

        // Basic operators
        if (key.classList.contains('operator') && !['=', 'AC', '+/-', '%'].includes(keyContent)) {
            const lastChar = displayedNum.slice(-1);
            if (['+', '-', '*', '/'].includes(lastChar)) {
                display.value = displayedNum.slice(0, -1) + keyContent;
            } else {
                display.value = displayedNum + keyContent;
            }
        }

        // Scientific functions
        if (key.classList.contains('function')) {
            const func = key.value;
            if (displayedNum !== '' && displayedNum !== 'Error') {
                try {
                    let result;
                    const num = parseFloat(displayedNum);
                    const rad = num * (Math.PI / 180);
                    if (func === 'sin') result = Math.sin(rad);
                    else if (func === 'cos') result = Math.cos(rad);
                    else if (func === 'tan') result = Math.tan(rad);
                    else if (func === 'log') result = Math.log10(num);
                    display.value = result.toFixed(6);
                } catch {
                    display.value = 'Error';
                }
            } else {
                 display.value += `${func}(`;
            }
        }

        // Equals
        if (keyContent === '=') {
            try {
                let expression = displayedNum.replace(/([a-zA-Z]+)\(/g, 'Math.$1(');
                display.value = eval(expression);
            } catch {
                display.value = 'Error';
            }
        }

        // All Clear
        if (keyContent === 'AC') display.value = '';

        // Toggle Sign
        if (keyContent === '+/-' && displayedNum !== '' && displayedNum !== 'Error') {
            display.value = (parseFloat(displayedNum) * -1).toString();
        }

        // Percentage
        if (keyContent === '%' && displayedNum !== '' && displayedNum !== 'Error') {
            display.value = (parseFloat(displayedNum) / 100).toString();
        }
    }
});

// ---------- PARTICLES INIT ----------
particlesJS("particles-js", {
  "particles": {
    "number": {"value":80},
    "color":{"value":"#4abff2"},
    "shape":{"type":"circle"},
    "opacity":{"value":0.5},
    "size":{"value":3},
    "line_linked":{"enable":true,"distance":150,"color":"#4abff2","opacity":0.4,"width":1},
    "move":{"enable":true,"speed":2}
  }
});
