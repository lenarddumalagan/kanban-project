import superjson from 'superjson';
import { create } from 'zustand';
import { persist, PersistStorage } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { UniqueIdentifier } from '@dnd-kit/core';

export interface KanbanColumn {
  id: UniqueIdentifier;
  label: string;
  cards: KanbanCard[];
}

export interface KanbanCard {
  id: UniqueIdentifier;
  label: string;
}

export interface KanbanState {
  columns: KanbanColumn[];
}

export interface KanbanActions {
  createColumn: () => void;
  updateColumn: (data: KanbanColumn) => void;
  sortColumns: (sortedColumns: KanbanColumn[]) => void;
  deleteColumn: (columnId: UniqueIdentifier) => void;

  createCard: (columnId: UniqueIdentifier) => void;
  updateCard: (columnId: UniqueIdentifier, data: KanbanCard) => void;
  deleteCard: (columnId: UniqueIdentifier, cardId: UniqueIdentifier) => void;
  moveCard: (
    columnId: UniqueIdentifier,
    newColumnId: UniqueIdentifier,
    data: KanbanCard
  ) => void;
}

const storage: PersistStorage<KanbanState> = {
  getItem: (name) => {
    const str = localStorage.getItem(name);
    if (!str) return null;
    return superjson.parse(str);
  },

  setItem: (name, value) => {
    localStorage.setItem(name, superjson.stringify(value));
  },

  removeItem: (name) => localStorage.removeItem(name),
};

const initialState: KanbanState = {
  columns: [],
};

export const useKanbanStore = create<KanbanState & KanbanActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      createColumn: () => {
        const prevColumns = get().columns;
        const newColumn = { id: uuidv4(), label: 'New Column', cards: [] };

        set({
          columns: [...prevColumns, newColumn],
        });
      },

      updateColumn: (data) => {
        const prevColumns = get().columns;
        const updatedColumns = prevColumns.map((column) =>
          column?.id === data?.id ? data : column
        );

        set({
          columns: updatedColumns,
        });
      },

      sortColumns: (sortedColumns) => {
        set({
          columns: sortedColumns,
        });
      },

      deleteColumn: (columnId) => {
        const prevColumns = get().columns;
        const updatedColumns = prevColumns.filter(
          (column) => column?.id !== columnId
        );

        set({
          columns: updatedColumns,
        });
      },

      createCard: (columnId) => {
        const prevColumns = get().columns;
        const updatedColumns = prevColumns.map((column) =>
          column?.id === columnId
            ? {
                ...column,
                cards: [...column.cards, { id: uuidv4(), label: 'New Card' }],
              }
            : column
        );

        set({
          columns: updatedColumns,
        });
      },

      updateCard: (columnId, data) => {
        const prevColumns = get().columns;
        const updatedColumns = prevColumns.map((column) =>
          column?.id === columnId
            ? {
                ...column,
                cards: column.cards.map((card) =>
                  card.id === data?.id ? data : card
                ),
              }
            : column
        );

        set({
          columns: updatedColumns,
        });
      },

      deleteCard: (columnId, cardId) => {
        const prevColumns = get().columns;
        const updatedColumns = prevColumns.map((column) =>
          column?.id === columnId
            ? {
                ...column,
                cards: column.cards.filter((card) => card.id !== cardId),
              }
            : column
        );

        set({
          columns: updatedColumns,
        });
      },

      moveCard: (columnId, newColumnId, data) => {
        const prevColumns = get().columns;

        const updatedColumns = prevColumns.map((column) => {
          if (column.id === columnId) {
            return {
              ...column,
              cards: column.cards.filter((card) => card.id !== data?.id),
            };
          }

          if (column.id === newColumnId) {
            return {
              ...column,
              cards: [
                ...column.cards,
                { id: data?.id || '', label: data?.label || '' },
              ],
            };
          }

          return column;
        });

        set({
          columns: updatedColumns,
        });
      },
    }),
    {
      name: 'kanban-storage',
      storage,
    }
  )
);
