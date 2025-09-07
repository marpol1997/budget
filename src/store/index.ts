import { configureStore } from '@reduxjs/toolkit';
import budget, { BudgetState } from './budgetSlice';

const PERSIST_KEY = 'budget_state_v1';

function loadState(): { budget: BudgetState } | undefined {
  try {
    const raw = localStorage.getItem(PERSIST_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && 'budget' in parsed) {
      return parsed as { budget: BudgetState };
    }
  } catch {}
  return undefined;
}

export const store = configureStore({
  reducer: { budget },
  preloadedState: loadState()
});

store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem(PERSIST_KEY, JSON.stringify({ budget: state.budget }));
  } catch {}
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 