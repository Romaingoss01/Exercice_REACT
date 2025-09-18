import React from 'react';

function ExpenseItem({ expense, onDelete }) {
  return (
    <li>
      {expense.label} - {expense.amount}€ - {expense.category} - {expense.date}
      <button onClick={() => onDelete(expense.id)}>Supprimer</button>
    </li>
  );
}

export default ExpenseItem;