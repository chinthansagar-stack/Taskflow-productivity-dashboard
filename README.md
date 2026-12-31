# TaskFlow

TaskFlow is a beginner-friendly personal productivity dashboard built with **React**, **TypeScript**, and **Tailwind CSS**. It runs entirely in the browser and uses `localStorage` to save your tasks automatically—no backend, database, login, or API keys required.

## Features

- Add new tasks using the input field or `Enter` key
- Mark tasks as completed or active with one click
- Delete individual tasks or clear all completed tasks
- Live summary cards for **Total**, **Completed**, and **Pending** tasks
- Dynamic progress bar showing daily completion percentage
- Filter tasks by **All**, **Active**, and **Completed**
- Automatic persistence with browser `localStorage` (includes 3 sample tasks on first visit)
- Responsive dark charcoal interface designed for desktop and mobile

## Project Structure

```text
src/
├── components/
│   ├── Header.tsx        # App title and today's date
│   ├── ProgressBar.tsx   # Dynamic completion progress bar
│   ├── SummaryCards.tsx  # Total, Completed, and Pending counters
│   ├── TaskFilters.tsx   # All, Active, and Completed filter tabs
│   ├── TaskForm.tsx      # Input field to create new tasks
│   ├── TaskItem.tsx      # Individual task row with toggle & delete
│   └── TaskList.tsx      # Task rows and empty states
├── data/
│   └── initialTasks.ts   # Three starter sample tasks
├── types/
│   └── task.ts           # TypeScript types for tasks and filters
├── utils/
│   ├── formatDate.ts     # Readable date formatting helpers
│   └── storage.ts        # Safe localStorage load and save helpers
├── App.tsx               # Main dashboard state and layout
├── index.css             # Tailwind CSS theme and minimal animations
└── main.tsx              # React entry point
```

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the local URL shown in your terminal (by default `http://localhost:3000`).

## Build for Production

```bash
npm run build
```

You can preview the production build locally with:

```bash
npm run preview
```
