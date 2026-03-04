# DayBook — Project Management Dashboard

A modern, fully client-side project management dashboard simulating a production-grade SaaS product. Built with **React 19**, **TypeScript**, and **Vite**, this application uses strict data contracts, state-derived calculations, and persistent local storage to mimic real-world data flow without backend complexity.

## Features

- **Kanban Task Board** — Organize tasks visually into "To Do", "In Progress", and "Done" columns.
- **Relational Data Grouping** — Select a project from the sidebar to instantly load its specific tasks.
- **Real-Time Statistics** — Automatically calculated derived state for completion percentages, completed counts, and high-priority metrics.
- **Advanced Filtering & Sorting** — Instantly search by task title, filter by task status and priority, and sort your views.
- **Inline Edit & Manage** — Edit task titles inline with optimistic UI updates and easily change statuses via a sleek card interface.
- **Persistent State** — All tasks and updates survive page refreshes via the browser's `localStorage`.
- **Modern UI** — Responsive, ultra-modern SaaS design built completely with utility-first Tailwind CSS.

## Tech Stack

| Layer       | Technology                  |
| ----------- | --------------------------- |
| Framework   | React 19                    |
| Language    | TypeScript (strict)         |
| Bundler     | Vite                        |
| Styling     | Tailwind CSS v3             |
| Persistence | `localStorage` & Mock JSON  |

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** >= 9

### Install & Run

```bash
# Clone the repository
git clone [https://github.com/nafisadipra/DayBook.git](https://github.com/nafisadipra/DayBook.git)

# Navigate to the project directory
cd DayBook

# Install dependencies
npm install

# Start the development server
npm run dev

Open http://localhost:5173 in your browser.

#Build for Production & Type-Check
# Build the project
npm run build
npm run preview

# Run strict type-checking without emitting files
npx tsc -b --noEmit


# Project Structure
src/
├── components/
│   ├── Filters.tsx       # Search bar and dropdown filters
│   ├── Sidebar.tsx       # Project navigation list
│   ├── StatsPanel.tsx    # Derived statistics display
│   ├── TaskBoard.tsx     # Kanban-style columns (Todo, In Progress, Done)
│   ├── TaskCard.tsx      # Individual task UI with inline actions
│   └── TaskForm.tsx      # Quick-add task input form
├── data/
│   ├── projects.json     # Simulated backend project database
│   └── tasks.json        # Simulated backend task database
├── hooks/
│   └── useProjectData.ts # Core business logic, filtering, and persistence
├── types/
│   └── index.ts          # Relational data contracts (Project, Task, FilterState)
├── App.tsx               # Main layout composition
├── index.css             # Tailwind directives and custom scrollbars
└── main.tsx              # React entry point

#Author
"Nafisha Anzum Dipra"