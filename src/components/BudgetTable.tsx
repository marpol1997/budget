import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { selectIncome, selectItems, setOrder, updateItem, removeItem, addItem, selectItemAmount } from '../store/budgetSlice';

import { useSortable } from '@dnd-kit/sortable';

function Row({ id, name, percent, amount, onNameChange, onPercentChange, onRemove }: {
  id: string; name: string; percent: number; amount: number;
  onNameChange: (v: string) => void; onPercentChange: (v: number) => void; onRemove: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="tableRow">
      <button {...attributes} {...listeners} title="Переместить" className="btn btnIcon dragHandle">⋮⋮</button>
      <input className="input" value={name} onChange={(e) => onNameChange(e.target.value)} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <input className="input small" type="number" min={0} value={percent}
               onChange={(e) => onPercentChange(Number(e.target.value))} />
        <span className="subtle">%</span>
      </div>
      <div className="cellRight">{amount.toLocaleString('ru-RU')} ₽</div>
      <button onClick={onRemove} title="Удалить" className="btn btnIcon btnDanger">✕</button>
    </div>
  );
}

export default function BudgetTable() {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const income = useSelector(selectIncome);
  const [newName, setNewName] = useState('Новая категория');
  const [newPercent, setNewPercent] = useState(1);

  const amounts = useMemo(() => items.map(i => selectItemAmount(income, i.percent)), [income, items]);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = items.findIndex(i => i.id === active.id);
    const newIndex = items.findIndex(i => i.id === over.id);
    const newOrder = arrayMove(items.map(i => i.id), oldIndex, newIndex);
    dispatch(setOrder(newOrder));
  }

  return (
    <div className="card table">
      <div className="tableHeader">
        <div />
        <div>Категория</div>
        <div>%</div>
        <div>Сумма</div>
        <div />
      </div>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
          {items.map((i, idx) => (
            <Row
              key={i.id}
              id={i.id}
              name={i.name}
              percent={i.percent}
              amount={amounts[idx]}
              onNameChange={(v) => dispatch(updateItem({ id: i.id, name: v }))}
              onPercentChange={(v) => dispatch(updateItem({ id: i.id, percent: v }))}
              onRemove={() => dispatch(removeItem(i.id))}
            />
          ))}
        </SortableContext>
      </DndContext>

      <div className="tableFooter">
        Итого: {amounts.reduce((a, b) => a + b, 0).toLocaleString('ru-RU')} ₽
      </div>

      <div className="addRow">
        <input className="input" value={newName} onChange={(e) => setNewName(e.target.value)} />
        <input className="input small" type="number" min={0} value={newPercent} onChange={(e) => setNewPercent(Number(e.target.value))} />
        <button className="btn btnPrimary" onClick={() => { dispatch(addItem(newName, newPercent)); }}>Добавить</button>
      </div>
    </div>
  );
} 