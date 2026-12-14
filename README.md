# react-l-13-pr

A learning/practice React project ("Lesson 13" style exercise) presenting an **Elzero Web School** course catalog.

This project demonstrates core React concepts — state, controlled inputs, filtering, and conditional rendering — by displaying a searchable, filterable list of courses with live statistics, course cards, and small interactive `useState` exercises.

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-~6.0.3-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3.6-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [Data](#data)
- [Available Scripts](#available-scripts)
- [Notes / Limitations](#notes--limitations)
- [License](#license)

## Features

- **Course catalog** — 17 courses rendered from `src/data/course.json` in a responsive grid.
- **Search** — filter courses by name (case-insensitive substring match).
- **Price filter** — `All` / `Free` / `Paid` select; free means `price` is `0`, paid means `price > 0`. Search and price filters combine (AND).
- **Reset** — clears the search text and resets the filter to `all`; disabled when there is nothing to reset.
- **Live stats** — counts computed from the *filtered* list: Total, Free, Special, and Paid courses.
- **Course cards** — name, lesson count (or "This course has no lessons" when `0`), price (`Free` or `$…`), and category.
- **Badges** — `special` (red) for Spring boot, MongoDB, and HTML; `free` (teal) when `isFree` is true.
- **Description toggle** — Show/Hide Description button, shown only when a course has a description.
- **Counter exercise** — `useState` counter with Increase/Decrease and a Show/Hide toggle; the value is colored green (positive), red (negative), or blue (zero).
- **Name preview exercise** — controlled input with a live `Hello, {name}` preview and a Clear button.
- **Layout** — header with brand and nav links, and a footer with the tagline "Learn. Practice. Build."

## Tech Stack

| Library / Tool | Version | Purpose |
| --- | --- | --- |
| React | 19.3.1 | UI library |
| React DOM | 19.3.1 | DOM rendering for React |
| TypeScript | ~6.0.3 | Static type checking |
| Vite | 8.3.6 | Dev server and build tool (`@vitejs/plugin-react`) |
| Tailwind CSS | 4.3.5 | Utility-first styling via `@tailwindcss/vite` |
| react-router | 8.5.4 | Routing (`BrowserRouter` in `src/main.tsx`; no routes defined yet) |
| lucide-react | 1.80.0 | Icon library (installed, not yet used in components) |
| ESLint | 10 | Linting (`typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |

## Project Structure

```text
react-l-13-pr/
├── public/
├── src/
│   ├── assets/            # empty
│   ├── components/
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   ├── navbar.tsx
│   │   │   ├── footer.tsx
│   │   │   └── filteration.tsx
│   │   ├── cards.tsx
│   │   ├── Counter.tsx
│   │   ├── courseStatus.tsx
│   │   ├── home.tsx
│   │   └── NamePreview.tsx
│   ├── context/           # empty
│   ├── data/
│   │   └── course.json
│   ├── pages/             # empty
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
├── package.json
└── pnpm-lock.yaml
```

## Getting Started

### Prerequisites

- Node.js >= 22.22.0 (required by react-router 8)
- pnpm (primary — `pnpm-lock.yaml` is present) or npm

### Installation

```bash
git clone <repository-url>
cd react-l-13-pr
pnpm install
# or
npm install
```

### Run the dev server

```bash
pnpm dev
# or
npm run dev
```

The app runs at the default Vite URL: http://localhost:5173

### Build

```bash
pnpm build
# or
npm run build
```

### Preview the production build

```bash
pnpm preview
# or
npm run preview
```

### Lint

```bash
pnpm lint
# or
npm run lint
```

## How It Works

Entry point: `index.html` → `src/main.tsx` → `src/App.tsx`, which renders `Header` + `Home` + `Footer` inside `<main>`.

Data flow:

```text
src/data/course.json
        │
        ▼
   Home (state: search, typeFilter)
        │  filtered list (name match AND price match)
        ├──► Stats (courseStatus.tsx) — counts from the filtered list
        └──► Cards (cards.tsx) — one card per filtered course
```

Filtering logic in `Home`: a course is shown when its name contains the search text (case-insensitive) **and** its price matches the selected filter (`all`, `free` = price `0`, `paid` = price `> 0`). `Stats` receives the filtered list, so its Total / Free / Paid counts reflect the current filter. "Special" courses are those named `Spring boot`, `MongoDB`, or `HTML` — the same rule drives the red `special` badge on cards.

| Component | File | Responsibility |
| --- | --- | --- |
| Header / Navbar | `src/components/layout/header.tsx`, `navbar.tsx` | "Elzero Web School" brand and Home / Courses / About links |
| Footer | `src/components/layout/footer.tsx` | Brand, tagline "Learn. Practice. Build.", © 2026 |
| Home | `src/components/home.tsx` | Holds `search` and `typeFilter` state; filters courses; composes the page |
| Stats | `src/components/courseStatus.tsx` | Total / Free / Special / Paid counts from the filtered list |
| FilterBar | `src/components/layout/filteration.tsx` | Search input, All/Free/Paid select, Reset button |
| Cards | `src/components/cards.tsx` | Course card with badges and optional description toggle |
| Counter | `src/components/Counter.tsx` | `useState` counter exercise (Increase/Decrease, Show/Hide, color by sign) |
| NamePreview | `src/components/NamePreview.tsx` | Controlled input with live `Hello, {name}` preview and Clear |

Styling uses Tailwind CSS v4 with custom component classes defined via `@apply` in `src/index.css` (`@layer components`: `.solid-header`, `.solid-footer`, `.card-style`, `.button-style`, `.status-box-style`, `.show-hide-button`, `.description`, `.conunter-main-style`, `.count-viewer-*`, `.box-basic-style`, `.filter-container`, `.search-*`), plus a dark variant via `custom-variant`. `src/App.css` is imported but is an essentially unused placeholder.

## Data

Courses live in `src/data/course.json` (17 courses: HTML, CSS, JS, ReactJs, Git, GitHub, TypeScript, GulpJs, Tailwind CSS, Next.js, Node.js, Express.js, MongoDB, PostgreSQL, Docker, Rest APIs, Spring boot).

Schema per course:

| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | Unique identifier |
| `name` | string | Course name |
| `description` | string | Optional — some courses have no description |
| `numberOfLessons` | number | Lesson count; `0` shows "This course has no lessons" |
| `price` | number | `0` means free |
| `category` | string | `frontend` / `backend` / `tools` / `database` |
| `isFree` | boolean | Drives the teal `free` badge |

Example (actual first entry from `course.json`):

```json
{
  "id": 1,
  "name": "HTML",
  "description": "Html course description",
  "numberOfLessons": 30,
  "price": 15,
  "category": "frontend",
  "isFree": false
}
```

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite` | Start the development server |
| `build` | `tsc -b && vite build` | Type-check and build for production |
| `lint` | `eslint .` | Run ESLint |
| `preview` | `vite preview` | Preview the production build locally |

## Notes / Limitations

- `BrowserRouter` from react-router wraps the app in `src/main.tsx`, but no routes or pages are defined yet — `src/pages/` is empty.
- Navbar links (Home / Courses / About) are placeholders (`href="#"`).
- `lucide-react` is installed but not yet used in any component.
- `src/context/` and `src/assets/` are empty; `src/App.css` is an unused placeholder.
- No tests yet — there is no test script in `package.json`.

## License

This project is licensed under the MIT License. See the LICENSE file for details.
Created by Ahmed.
