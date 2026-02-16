// ==========================
// ELEMENT REFERENCES
// ==========================
const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const resultBox = document.getElementById("result");
const historyList = document.getElementById("history");

// ==========================
// EVENT LISTENERS
// ==========================
calculateBtn.addEventListener("click", validateAndCalculate);
resetBtn.addEventListener("click", resetForm);

// Load saved history on page load
loadHistory();

// ==========================
// VALIDATION + CALCULATION
// ==========================
function validateAndCalculate() {
    const salaryInput = document.getElementById("salary");
    const allowancesInput = document.getElementById("allowances");
    const deductionsInput = document.getElementById("deductions");

    const salary = salaryInput.value.trim();
    const allowances = allowancesInput.value.trim();
    const deductions = deductionsInput.value.trim();

    // Empty validation
    if (salary === "" || allowances === "" || deductions === "") {
        alert("All fields are required.");
        return;
    }

    // Convert to numbers
    const salaryNum = Number(salary);
    const allowancesNum = Number(allowances);
    const deductionsNum = Number(deductions);

    // Number validation
    if (
        isNaN(salaryNum) ||
        isNaN(allowancesNum) ||
        isNaN(deductionsNum)
    ) {
        alert("Please enter numbers only.");
        return;
    }

    // Negative check
    if (salaryNum < 0 || allowancesNum < 0 || deductionsNum < 0) {
        alert("Values cannot be negative.");
        return;
    }

    calculatePAYE(salaryNum, allowancesNum, deductionsNum);
}

// ==========================
// ZAMBIA PAYE CALCULATION
// ==========================
function calculatePAYE(salary, allowances, deductions) {
    const grossSalary = salary + allowances;
    let paye = 0;

    // Zambia PAYE monthly tax brackets
    if (grossSalary > 5100) {
        paye += Math.min(grossSalary - 5100, 2000) * 0.20;
    }
    if (grossSalary > 7100) {
        paye += Math.min(grossSalary - 7100, 2100) * 0.30;
    }
    if (grossSalary > 9200) {
        paye += (grossSalary - 9200) * 0.375;
    }

    const netSalary = grossSalary - paye - deductions;

    // Display results
    document.getElementById("displayGross").textContent = grossSalary.toFixed(2);
    document.getElementById("displayPAYE").textContent = paye.toFixed(2);
    document.getElementById("displayNet").textContent = netSalary.toFixed(2);

    // Animate results
    resultBox.classList.remove("show");
    setTimeout(() => resultBox.classList.add("show"), 50);

    // Save to localStorage
    saveToHistory(grossSalary, paye, netSalary);
    loadHistory();
}

// ==========================
// LOCAL STORAGE (HISTORY)
// ==========================
function saveToHistory(gross, paye, net) {
    const history = JSON.parse(localStorage.getItem("payeHistory")) || [];

    history.unshift({
        gross: gross.toFixed(2),
        paye: paye.toFixed(2),
        net: net.toFixed(2),
        date: new Date().toLocaleString()
    });

    localStorage.setItem("payeHistory", JSON.stringify(history));
}

function loadHistory() {
    if (!historyList) return;

    historyList.innerHTML = "";
    const history = JSON.parse(localStorage.getItem("payeHistory")) || [];

    history.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.date} | Gross: ZMW ${item.gross} | PAYE: ${item.paye} | Net: ${item.net}`;
        historyList.appendChild(li);
    });
}

// ==========================
// RESET FORM
// ==========================
function resetForm() {
    document.getElementById("salary").value = "";
    document.getElementById("allowances").value = "";
    document.getElementById("deductions").value = "";

    document.getElementById("displayGross").textContent = "0.00";
    document.getElementById("displayPAYE").textContent = "0.00";
    document.getElementById("displayNet").textContent = "0.00";

    resultBox.classList.remove("show");
}