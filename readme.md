# Habit Flow

Habit Flow is a responsive personal habit tracker built with React, TypeScript, and
Vite. It helps users create habits, complete them each day, track streaks, and
review their recent consistency.

## Features

- Create habits with a category and color
- Mark habits complete or incomplete for the current day
- Track current and best streaks
- Filter habits by category or today's remaining items
- Review completion activity from the last seven days
- Save progress automatically in browser local storage
- Use an accessible, responsive interface on desktop and mobile

## Getting Started

### Requirements

- Node.js 20 or newer
- npm

### Install and run

```powershell
cd "C:\Users\User\Desktop\Davo Shahinyan\habbit tracker"
npm install
npm run dev
```

Open the local URL shown by Vite, normally:

```text
http://localhost:5173
```

## Available Scripts

```powershell
npm run dev       # Start the development server
npm run build     # Type-check and create a production build
npm run lint      # Run ESLint
npm test          # Run unit tests
npm run test:watch # Run unit tests in watch mode
```

## Project Structure

```text
habbit tracker/
|-- .github/
|   |-- agents/
|   |-- copilot-instructions.md
|-- public/
|   `-- favicon.svg
|-- src/
|   |-- components/
|   |-- hooks/
|   |-- test/
|   |-- utils/
|   |-- App.tsx
|   |-- main.tsx
|   |-- styles.css
|   `-- types.ts
|-- index.html
|-- package.json
|-- readme.md
`-- vite.config.ts
```

## Data and Privacy

Habit data is stored only in the browser's `localStorage`. It is not sent to a
server. Clearing browser storage removes the saved habits.

## Validation

The project uses Vitest for focused logic tests, ESLint for static checks, and
TypeScript plus Vite for production builds.
