import React from 'react';
import { useSelector } from 'react-redux';

function Summary() {
  const expenses = useSelector(state => state.expenses);
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const byCategory = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  return (
    <div>
      <h2>Résumé</h2>
      <p>Total : {total.toFixed(2)}€</p>
      <ul>
        {Object.entries(byCategory).map(([cat, amt]) => (
          <li key={cat}>{cat} : {amt.toFixed(2)}€</li>
        ))}
      </ul>
    </div>
  );
}

export default Summary;
