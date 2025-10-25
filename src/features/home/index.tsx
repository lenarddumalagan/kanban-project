'use client';

import dynamic from 'next/dynamic';

export const KanbanBoard = dynamic(
  async () => (await import('./components/kanban-board')).default,
  { ssr: false }
);
