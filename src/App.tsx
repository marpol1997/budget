
import './App.css';
import IncomeInput from './components/IncomeInput';
import BudgetTable from './components/BudgetTable';

function App() {
  return (
    <div className="appRoot container">
      <h2 className="heading">Как распределить зарплату</h2>
      <IncomeInput />
      <BudgetTable />
    </div>
  );
}

export default App;
