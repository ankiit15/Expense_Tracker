import React, { useState } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import './styles.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);

  // Add new expense and update total
  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
    setTotal(total + parseFloat(expense.amount));
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <ExpenseForm onAddExpense={addExpense} />
      <ExpenseList expenses={expenses} />
      <div className="total-expense">
        <h3>Total: ₹{total.toFixed(2)}</h3>
      </div>
    </div>
  );
}

export default App;
