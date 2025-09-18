import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ExpenseForm from './component/ExpenseForm'
import ExpenseItem from './component/ExpenseItem'
import ExpenseList from './component/ExpenseList'
import Summary from './component/Summary'

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses([...expenses, { ...expense, id: Date.now() }]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  return (
    <div>
      <h1>Gestion des Dépenses</h1>
      <ExpenseForm onAdd={addExpense} />
      <Summary expenses={expenses} />
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </div>
  );
}

export default App
