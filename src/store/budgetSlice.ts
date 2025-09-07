import { createSlice, PayloadAction, nanoid } from '@reduxjs/toolkit';

export type BudgetItem = {
  id: string;
  name: string;
  percent: number; // 0..100
};

export interface BudgetState {
  income: number;
  items: BudgetItem[];
}

const defaultItems: BudgetItem[] = [
  { id: nanoid(), name: 'Аренда', percent: 35 },
  { id: nanoid(), name: 'Продукты', percent: 15 },
  { id: nanoid(), name: 'Коммун услуги', percent: 5 },
  { id: nanoid(), name: 'Связь', percent: 3 },
  { id: nanoid(), name: 'Транспорт', percent: 5 },
  { id: nanoid(), name: 'Гигиена', percent: 3 },
  { id: nanoid(), name: 'Лекарства', percent: 7 },
  { id: nanoid(), name: 'Шопинг', percent: 7 },
  { id: nanoid(), name: 'Развлечения', percent: 5 },
  { id: nanoid(), name: 'Путешествия', percent: 5 },
  { id: nanoid(), name: 'Инвестиции', percent: 5 },
  { id: nanoid(), name: 'Резервный фонд', percent: 5 }
];

const initialState: BudgetState = {
  income: 70000,
  items: defaultItems
};

export const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {
    setIncome(state, action: PayloadAction<number>) {
      state.income = action.payload >= 0 ? action.payload : 0;
    },
    addItem: {
      reducer(state, action: PayloadAction<BudgetItem>) {
        state.items.push(action.payload);
      },
      prepare(name: string, percent: number) {
        return { payload: { id: nanoid(), name, percent } };
      }
    },
    updateItem(state, action: PayloadAction<{ id: string; name?: string; percent?: number }>) {
      const { id, name, percent } = action.payload;
      const item = state.items.find(i => i.id === id);
      if (!item) return;
      if (typeof name === 'string') item.name = name;
      if (typeof percent === 'number') item.percent = Math.max(0, percent);
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    setOrder(state, action: PayloadAction<string[]>) {
      const idToItem = new Map(state.items.map(i => [i.id, i] as const));
      const next: BudgetItem[] = [];
      for (const id of action.payload) {
        const it = idToItem.get(id);
        if (it) next.push(it);
      }
      // append any missing
      for (const it of state.items) {
        if (!action.payload.includes(it.id)) next.push(it);
      }
      state.items = next;
    }
  }
});

export const { setIncome, addItem, updateItem, removeItem, setOrder } = budgetSlice.actions;

export const selectIncome = (state: { budget: BudgetState }) => state.budget.income;
export const selectItems = (state: { budget: BudgetState }) => state.budget.items;
export const selectTotalPercent = (state: { budget: BudgetState }) => state.budget.items.reduce((sum, i) => sum + i.percent, 0);

export const selectItemAmount = (income: number, percent: number) => Math.round((income * percent) / 100);

export default budgetSlice.reducer; 