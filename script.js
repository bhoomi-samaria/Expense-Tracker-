console.log("Expense Tracker Loaded");

// Example Expense Array
let expenses = [];

// Add Expense Function
function addExpense(title, amount, category) {

    let expense = {
        title: title,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    console.log(expenses);
}

// Delete Expense Function
function deleteExpense(index) {

    expenses.splice(index, 1);

    console.log(expenses);
}

// Total Calculation
function calculateTotal() {

    let total = 0;

    expenses.forEach(function(expense) {
        total += expense.amount;
    });

    console.log("Total Expense:", total);
}

// Example Data
addExpense("Food", 450, "Food");
addExpense("Travel", 1200, "Travel");

calculateTotal();
