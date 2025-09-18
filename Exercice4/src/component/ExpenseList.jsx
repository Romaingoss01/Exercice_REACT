import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import * as actions from '../store/expensesSlice';
console.log(actions);


function ExpenseList() {
  const expenses = useSelector(state => state.expenses);
  const dispatch = useDispatch();

  return (
    <ul>
      {expenses.map(exp => (
        <li key={exp.id}>
          {exp.label} - {exp.amount}€ - {exp.category} - {exp.date}
          <button onClick={() => dispatch(deleteExpense(exp.id))}>Supprimer</button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
