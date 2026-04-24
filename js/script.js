const API_URL = "http://localhost:8080/expenses";

// ADD EXPENSE
function addExpense() {
    const expense = {
        title: document.getElementById("title").value,
        amount: document.getElementById("amount").value,
        category: document.getElementById("category").value,
        date: document.getElementById("date").value,
        userId: 1
    };

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(expense)
    })
    .then(() => {
        alert("Expense Added!");
        getExpenses();
    });
}

// GET ALL EXPENSES
function getExpenses() {
    fetch(API_URL)
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("expenseList");
        list.innerHTML = "";

        data.forEach(exp => {
            const li = document.createElement("li");
            li.innerHTML = `
                ${exp.title} - ₹${exp.amount}
                <button onclick="deleteExpense(${exp.id})">Delete</button>
            `;
            list.appendChild(li);
        });
    });
}

// DELETE
function deleteExpense(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    }).then(() => getExpenses());
}

// LOAD DATA
getExpenses();