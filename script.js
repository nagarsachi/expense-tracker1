// Initialize expenses array from localStorage or empty array
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Load expenses on page load
document.addEventListener('DOMContentLoaded', () => {
    displayExpenses();
    updateTotal();
});

// Add expense
function addExpense() {
    const description = document.getElementById('description').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;

    // Validation
    if (!description || isNaN(amount) || amount <= 0 || !category) {
        alert('Please fill in all fields with valid values');
        return;
    }

    // Create expense object
    const expense = {
        id: Date.now(),
        description: description,
        amount: amount,
        category: category,
        date: new Date().toLocaleDateString()
    };

    // Add to array
    expenses.push(expense);

    // Save to localStorage
    saveExpenses();

    // Clear form
    document.getElementById('description').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('category').value = '';

    // Update display
    displayExpenses();
    updateTotal();
}

// Display expenses
function displayExpenses(filteredExpenses = null) {
    const expenseList = document.getElementById('expenseList');
    const expensesToDisplay = filteredExpenses || expenses;

    // Clear list
    expenseList.innerHTML = '';

    // Check if empty
    if (expensesToDisplay.length === 0) {
        expenseList.innerHTML = '<li class="empty-message">No expenses to display</li>';
        return;
    }

    // Display each expense
    expensesToDisplay.forEach(expense => {
        const li = document.createElement('li');
        li.className = 'expense-item';
        li.innerHTML = `
            <div class="expense-info">
                <div class="expense-description">${expense.description}</div>
                <div class="expense-category">${expense.category} • ${expense.date}</div>
            </div>
            <div class="expense-amount">$${expense.amount.toFixed(2)}</div>
            <button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>
        `;
        expenseList.appendChild(li);
    });
}

// Delete expense
function deleteExpense(id) {
    if (confirm('Are you sure you want to delete this expense?')) {
        expenses = expenses.filter(expense => expense.id !== id);
        saveExpenses();
        displayExpenses();
        updateTotal();
    }
}

// Update total
function updateTotal() {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    document.getElementById('totalAmount').textContent = total.toFixed(2);
}

// Filter expenses
function filterExpenses() {
    const filterValue = document.getElementById('filter').value;
    
    if (filterValue === 'all') {
        displayExpenses();
    } else {
        const filtered = expenses.filter(expense => expense.category === filterValue);
        displayExpenses(filtered);
    }
}

// Save to localStorage
function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}
