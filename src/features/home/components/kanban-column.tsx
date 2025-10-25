'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { CheckIcon, EllipsisVerticalIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';

import { useKanbanStore, type KanbanColumn } from '../store/use-kanban-store';

import { Button } from '@/shared/components/ui/button';
import { Form } from '@/shared/components/ui/form';
import { InputField } from '@/shared/components/form';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import KanbanCard from './kanban-card';

import { formSchema } from '../validation';

import type { FormValues } from '../types';

export interface KanbanColumnProps {
  data: KanbanColumn;
}

const KanbanColumn = ({ data }: KanbanColumnProps) => {
  const { setNodeRef } = useDroppable({
    id: data?.id,
    data,
  });

  const { createCard } = useKanbanStore();

  return (
    <div
      ref={setNodeRef}
      className="border p-4 rounded-lg w-96 bg-white space-y-6 h-fit"
    >
      <ColumnDetails data={data} />

      <div className="space-y-2">
        {data.cards.map((card) => (
          <KanbanCard key={card.id} columnId={data?.id} data={card} />
        ))}
      </div>

      <Button
        type="button"
        size="lg"
        variant="secondary"
        className="w-full"
        onClick={() => createCard(data?.id)}
      >
        <PlusIcon /> <span>New Card</span>
      </Button>
    </div>
  );
};

export default KanbanColumn;

interface ColumnDetailsProps {
  data: KanbanColumn;
}

const ColumnDetails = ({ data }: ColumnDetailsProps) => {
  const [edit, setEdit] = useState<boolean>(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      label: data?.label || '',
    },
  });

  const { updateColumn, deleteColumn } = useKanbanStore();

  const onSubmit = (values: FormValues) => {
    updateColumn({ ...data, ...values });
    setEdit(false);
  };

  return (
    <div className="flex items-center gap-2.5">
      {edit ? (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex items-center gap-2.5 justify-between"
          >
            <InputField name="label" className="flex-1" />
            <Button type="submit" size="icon-sm" variant="ghost">
              <CheckIcon /> <span className="sr-only">Save</span>
            </Button>
          </form>
        </Form>
      ) : (
        <>
          <div className="text-lg font-medium font-sans">
            {data?.label || 'New Column'}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                size="icon-sm"
                variant="secondary"
                className="ml-auto"
              >
                <EllipsisVerticalIcon />
                <span className="sr-only">Actions</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setEdit(true)}>
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => deleteColumn(data?.id)}>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      )}
    </div>
  );
};
