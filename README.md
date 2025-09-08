
# Kanban Task Management System

## Setup Instructions
1. Install dependencies: `npm i` or `yarn`
2. Run the dev server: `npm run dev`
3. Visit `http://localhost:3000` and you'll be redirected to `/tasks`.

## Architecture Overview
- Next.js App Router with routes:
  - `/tasks` — Kanban board 
  - `/tasks/[id]` — Task detail page 
- State is kept in component state and persisted to local storage.
- Initial data seeded from `public/tasks.json` on first load.
- Tailwind CSS for styling.

## Key Decisions & Tradeoffs
- LocalStorage for simplicity (no backend). In a production-grade scenario this would be replaced with an API.
- Drag initiated with a small handle so normal clicks open the detail view without accidental drags.
- Minimal form controls to keep the UI simple; uses a `prompt` for quick task creation.

## Accessibility & Performance Notes
- Keyboard focusable controls and readable contrast with Tailwind defaults.
- List rendering keyed by id; derived filters are memoized where useful.

## Testing Approach
- I used Vitest over Jest because I didn't want to waste time dealing with the testing config. Additionally, Vitest lends itself better to the import aliases.

## Time Spent
Estimated: 4 hours

## If I Had More Time...
- Add a new task modal.
- Add reorder within a column with drag handles.
- Persist filters to localStorage; add search highlight.
- Export/import JSON.
- Have a `/` route with a formal landing page, authentication.
