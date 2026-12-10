"use strict";

// 1. Calculate the total amount spent
function calculateTotal(expenses) {
    return expenses.reduce((total, expense) => {
        return total + expense.amount;
    }, 0);
}

// 2. Calculate total expenses for a specific category
function calculateCategoryTotal(expenses, category) {
    return expenses
        .filter(expense => expense.category === category)
        .reduce((total, expense) => total + expense.amount, 0);
}

// 3. Find the largest expense
function findLargestExpense(expenses) {
    if (expenses.length === 0) {
        return undefined;
    }

    return expenses.reduce((largest, expense) => {
        return expense.amount > largest.amount ? expense : largest;
    });
}

// 4. Create the complete expense summary
function createExpenseSummary(expenses) {
    return {
        total: calculateTotal(expenses),
        foodTotal: calculateCategoryTotal(expenses, 'food'),
        transportTotal: calculateCategoryTotal(expenses, 'transport'),
        largestExpense: findLargestExpense(expenses)
    };
}


// Sample checks
const expenses = [
    { id: 1, category: 'food', amount: 24 },
    { id: 2, category: 'transport', amount: 15 },
    { id: 3, category: 'food', amount: 18 },
    { id: 4, category: 'books', amount: 40 }
];

console.log(createExpenseSummary(expenses));
alert(createExpenseSummary(expenses));

console.log(calculateCategoryTotal(expenses, 'food'));
alert(calculateCategoryTotal(expenses, 'food'));

console.log(calculateCategoryTotal(expenses, 'health'));
alert(calculateCategoryTotal(expenses, 'health'));

console.log(findLargestExpense(expenses));
alert(findLargestExpense(expenses));