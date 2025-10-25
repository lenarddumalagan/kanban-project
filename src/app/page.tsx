import { KanbanBoard } from '@/features/home';

const HomePage = () => {
  return (
    <>
      <header className="px-6 py-6 md:py-10 md:px-20">
        <h1 className="text-4xl font-semibold font-sans uppercase">
          Kanban Project
        </h1>
      </header>
      <main className="px-6 md:px-20">
        <KanbanBoard />
      </main>
    </>
  );
};

export default HomePage;
