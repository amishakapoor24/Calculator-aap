let calculator=document.createElement("div");
calculator.classList.add("calculator");
document.body.appendChild(calculator);

let display=document.createElement("input");
display.type="text";
display.id="display";
display.setAttribute("disabled", true);
calculator.appendChild(display);

let buttonsContainer=document.createElement("div");
buttonsContainer.classList.add("buttons");
calculator.appendChild(buttonsContainer);

let buttons=[
    "AC", "<-", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "HT", "0", ".", "="
];
buttons.forEach(text => {
    let button=document.createElement("button");
    button.textContent=text;
    if(!isNaN(text)||text==="."){
        button.classList.add("number-btn");
    }
    else if(text==="AC"||text==="<-"){
        button.classList.add("function-btn");
    }
    else if(text==="HT"){
        button.id="historyBtn";
    }
    else{
        button.classList.add("operator-btn");
    }
    buttonsContainer.appendChild(button);
});







let currentInput = "";

buttonsContainer.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        let value = button.textContent;

        if (value === "AC") {
            currentInput = "";
            display.value = "";
        }
        else if (value === "<-") {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        }
        else if (value === "=") {
            try {
                currentInput = eval(currentInput).toString(); 
                display.value = currentInput;
            } catch {
                display.value = "Error";
                currentInput = "";
            }
        }
        else if (value === "%") {
            try {
                currentInput = (parseFloat(currentInput) / 100).toString();
                display.value = currentInput;
            } catch {
                display.value = "Error";
                currentInput = "";
            }
        }
        else if(value==="HT"){
            display.value=currentInput;
        }
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});


document.addEventListener("keydown", (event) => {
    let key = event.key;

    if (!isNaN(key) || key === ".") {
        currentInput += key;
    }
    else if (["+", "-", "*", "/"].includes(key)) {
        currentInput += key;
    }
    else if (key === "Enter") {
        try {
            currentInput = eval(currentInput).toString();
        } catch {
            currentInput = "Error";
        }
    }
    else if (key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
    }
    else if (key.toLowerCase() === "c") {
        currentInput = "";
    }

    display.value = currentInput;
});





// Create a history container
let historyContainer = document.createElement("div");
historyContainer.id = "historyContainer";
historyContainer.style.border = "1px solid #ccc";
historyContainer.style.padding = "10px";
historyContainer.style.marginTop = "10px";
historyContainer.style.width = "100%";
historyContainer.style.background = "#f9f9f9";
historyContainer.style.display = "none"; // hidden by default
calculator.appendChild(historyContainer);

// Load history from localStorage
let history = JSON.parse(localStorage.getItem("calcHistory")) || [];

// Function to update history display
function updateHistoryDisplay() {
    historyContainer.innerHTML = "<h4>History</h4>";
    if (history.length === 0) {
        historyContainer.innerHTML += "<p>No history yet.</p>";
        return;
    }
    history.forEach((item, index) => {
        let p = document.createElement("p");
        p.textContent = `${index + 1} ${item}`;
        historyContainer.appendChild(p);
    });
}

// Save result to history
function saveToHistory(expression, result) {
    let entry = `${expression} = ${result}`;
    history.push(entry);
    localStorage.setItem("calcHistory", JSON.stringify(history));
}

// Modify equals button logic to store history
buttonsContainer.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        if (button.textContent === "=") {
            try {
                let result = eval(currentInput).toString();
                saveToHistory(currentInput, result);
                display.value = result;
                currentInput = result;
            } catch {
                display.value = "Error";
                currentInput = "";
            }
        }
    });
});

// Modify Enter key to save history
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        try {
            let result = eval(currentInput).toString();
            saveToHistory(currentInput, result);
            currentInput = result;
        } catch {
            currentInput = "Error";
        }
        display.value = currentInput;
    }
});

// HT button click toggle history view
document.getElementById("historyBtn").addEventListener("click", () => {
    if (historyContainer.style.display === "none") {
        updateHistoryDisplay();
        historyContainer.style.display = "block";
    } else {
        historyContainer.style.display = "none";
    }
});
