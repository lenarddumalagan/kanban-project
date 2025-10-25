# Kanban Project Management Tool

## Overview

The project involves creating a Kanban-style project management tool that allows users to generate columns and tasks. The frontend will be developed using either ReactJS or NextJS, incorporating a suitable ReactJS library for drag-and-drop functionality. User data will be persisted using local storage.

---

## Features

- The application allows users to create, edit, and delete columns and tasks.
- Drag-and-drop functionality is operational for tasks within and between columns.
- All data is saved and retrieved from local storage upon refresh.
- The application meets basic styling and usability standards.

---

## Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/lenarddumalagan/kanban-project
   cd kanban-project
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Run the development server**

   ```bash
   pnpm dev
   ```

4. Open your browser and go to:

   ```
   http://localhost:3000
   ```

## Tech Stack

- **Framework:** Next.js
- **Styling:** Tailwind CSS, Shadcn
- **State Management:** React useState, useEffect
- **Other tools:** axios, tanstack query, zustand
