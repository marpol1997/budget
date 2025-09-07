import { BudgetItem } from '../store/budgetSlice';

function escapeCsv(value: string): string {
  const needsQuote = /[";\n\r]/.test(value);
  const escaped = value.replace(/"/g, '""');
  return needsQuote ? `"${escaped}"` : escaped;
}

export function buildBudgetCsv(items: BudgetItem[], income: number): string {
  const rows: string[] = [];
  rows.push(['Категория', 'Процент', 'Сумма₽'].join(';'));
  for (const i of items) {
    const amount = Math.round((income * i.percent) / 100);
    rows.push([escapeCsv(i.name), String(i.percent), String(amount)].join(';'));
  }
  return rows.join('\r\n');
}

export function downloadCsv(filename: string, csv: string) {
  const bom = '\uFEFF';
  const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
} 