import React from 'react';

function ExpenseList({ expenses }) {
  return (
    <div className="expense-list">
      <h2>Your Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses to display.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Amount (₹)</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense, index) => (
              <tr key={index}>
                <td>{expense.date}</td>
                <td>{expense.category}</td>
                <td>₹{expense.amount.toFixed(2)}</td>
                <td>{expense.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ExpenseList;
