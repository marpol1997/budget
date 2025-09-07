import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectIncome, selectItems, selectTotalPercent, setIncome } from '../store/budgetSlice';
import { buildBudgetCsv, downloadCsv } from '../utils/csv';

export default function IncomeInput() {
  const dispatch = useDispatch();
  const income = useSelector(selectIncome);
  const items = useSelector(selectItems);
  const totalPercent = useSelector(selectTotalPercent);

  function onExport() {
    const csv = buildBudgetCsv(items, income);
    downloadCsv('budget.csv', csv);
  }

  return (
    <div className="toolbar card">
      <label htmlFor="income">Ваша ЗП</label>
      <input
        id="income"
        className="input"
        type="number"
        value={income}
        onChange={(e) => dispatch(setIncome(Number(e.target.value)))}
        min={0}
      />
      <span className="subtle">₽</span>
      <span className="grow badge" style={{ color: totalPercent === 100 ? 'var(--success)' : 'var(--danger)' }}>
        Итого: {totalPercent}%
      </span>
      <button className="btn btnPrimary" onClick={onExport}>Экспорт CSV</button>
    </div>
  );
} 