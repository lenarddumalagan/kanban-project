'use client';

import { CSS } from '@dnd-kit/utilities';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { useKanbanStore, type KanbanCard } from '../store/use-kanban-store';

import { Button } from '@/shared/components/ui/button';
import { CheckIcon, EllipsisVerticalIcon, GripIcon } from 'lucide-react';
import { UniqueIdentifier, useDraggable } from '@dnd-kit/core';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { Form } from '@/shared/components/ui/form';
import { InputField } from '@/shared/components/form';

import { formSchema } from '../validation';
import { cn } from '@/shared/lib/utils';

import type { FormValues } from '../types';

export interface KanbanCardProps {
  columnId: UniqueIdentifier;
  data: KanbanCard;
}

const KanbanCard = ({ data, columnId }: KanbanCardProps) => {
  const [edit, setEdit] = useState<boolean>(false);

  const { transform, setNodeRef, isDragging, attributes, listeners } =
    useDraggable({
      id: data.id,
      data: { ...data, columnId },
    });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      label: data?.label || '',
    },
  });

  const { updateCard, deleteCard } = useKanbanStore();

  const onSubmit = (values: FormValues) => {
    updateCard(columnId, { ...data, ...values });
    setEdit(false);
  };

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'p-4 bg-white rounded-lg border z-0 flex items-center gap-2',
        isDragging && 'z-10 opacity-80'
      )}
      style={{
        transform: CSS.Translate.toString(transform),
      }}
    >
      <Button
        {...attributes}
        {...listeners}
        type="button"
        size="icon-sm"
        variant="outline"
      >
        <GripIcon /> <span className="sr-only">Drop Card</span>
      </Button>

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
          <div className="text-sm font-medium">{data?.label}</div>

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
              <DropdownMenuItem onClick={() => deleteCard(columnId, data?.id)}>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      )}
    </div>
  );
};

export default KanbanCard;
