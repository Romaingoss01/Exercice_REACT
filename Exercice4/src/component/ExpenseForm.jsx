import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { addExpense } from '../store/expensesSlice';

import * as actions from '../store/expensesSlice';
console.log(actions);

function ExpenseForm() {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();

  const onSubmit = (data) => {
  console.log('Form submitted:', data); // ← Test
  data.amount = parseFloat(data.amount);
  dispatch(addExpense(data));
  reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('label', { required: true })} placeholder="Libellé" />
      <input {...register('amount', { required: true })} type="number" placeholder="Montant" />
      <select {...register('category', { required: true })}>
        <option value="">-- Choisir une catégorie --</option>
        <option value="alimentation">Alimentation</option>
        <option value="transport">Transport</option>
        <option value="loyer">Loyer</option>
        <option value="loisirs">Loisirs</option>
        <option value="autres">Autres</option>
      </select>
      <input {...register('date', { required: true })} type="date" />
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default ExpenseForm;
