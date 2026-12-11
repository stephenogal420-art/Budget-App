let extraExpenses = [];

function calculate() {
  const income = Number(document.getElementById("income").value);
  const food = Number(document.getElementById("food").value);
  const transport = Number(document.getElementById("transport").value);
  const rent = Number(document.getElementById("rent").value);
  const airtime = Number(document.getElementById("airtime").value);

  let extraTotal = 0;
  for (let e of extraExpenses) {
    extraTotal += e.amount;
  }

  const left = income - food - transport - rent - airtime - extraTotal;
  const savings = left * 0.2;

  document.getElementById("result").innerText = "Money Left: " + left;
  document.getElementById("savings").innerText = "Savings (20%): " + savings;

  localStorage.setItem("income", income);
  localStorage.setItem("food", food);
  localStorage.setItem("transport", transport);
  localStorage.setItem("rent", rent);
  localStorage.setItem("airtime", airtime);
}

function addExpense() {
  const name = document.getElementById("expenseName").value;
  const amount = Number(document.getElementById("expenseAmount").value);
  if (name === "" || amount === 0) return;

  extraExpenses.push({ name: name, amount: amount });

  let html = "";
  for (let i = 0; i < extraExpenses.length; i++) {
    html += "<li>" + extraExpenses[i].name + " - " + extraExpenses[i].amount + "</li>";
  }
  document.getElementById("expenseList").innerHTML = html;

  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";
  calculate();
}

window.onload = function() {
  if (localStorage.getItem("income")) {
    document.getElementById("income").value = localStorage.getItem("income");
    document.getElementById("food").value = localStorage.getItem("food");
    document.getElementById("transport").value = localStorage.getItem("transport");
    document.getElementById("rent").value = localStorage.getItem("rent");
    document.getElementById("airtime").value = localStorage.getItem("airtime");
    calculate();
  }
}