'use client';

import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  UniqueIdentifier,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { PlusIcon } from 'lucide-react';

import { useKanbanStore } from '../store/use-kanban-store';

import { Button } from '@/shared/components/ui/button';
import KanbanColumn from './kanban-column';
import KanbanCard from './kanban-card';

const KanbanBoard = () => {
  const mouseSensor = useSensor(MouseSensor);
  const touchSensor = useSensor(TouchSensor);
  const keyboardSensor = useSensor(KeyboardSensor);

  const sensors = useSensors(mouseSensor, touchSensor, keyboardSensor);
  const { columns, createColumn } = useKanbanStore();

  const { moveCard } = useKanbanStore();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    const data = active.data?.current as KanbanCard & {
      columnId: UniqueIdentifier;
    };

    if (active && over && data?.columnId !== over.id) {
      const data = active.data?.current as KanbanCard & {
        columnId: UniqueIdentifier;
      };

      moveCard(data?.columnId, over.id, data);
    }
  };

  return (
    <DndContext
      collisionDetection={closestCenter}
      sensors={sensors}
      onDragEnd={handleDragEnd}
    >
      <div className="flex items-center justify-end">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => {
            createColumn();
          }}
        >
          <PlusIcon /> <span>New Column</span>
        </Button>
      </div>

      <div className="flex flex-wrap gap-6 mt-10">
        {columns.map((column) => (
          <KanbanColumn key={column.id} data={column} />
        ))}
      </div>
    </DndContext>
  );
};

export default KanbanBoard;
