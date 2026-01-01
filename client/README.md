# FocusTask client

> Only the `main` branch lives in this repository. The root [README](../README.md) explains why.

Vue 3 with `<script setup>`, Pinia, vue-router, Tailwind 3 and Vite 5. It also uses FullCalendar for the calendar, chrono-node to read dates in quick add, socket.io-client for live updates and vue-i18n for Spanish and English.

## Scripts

| Command | What it does |
|---|---|
| `npm run client` | Vite dev server on port 5173 |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serves the build |
| `npm test` | Node test runner over the `*.test.js` helpers |

Inside Docker, prefix them with `docker compose exec frontend`.

Vite proxies `/api` and `/socket.io` to the backend (`backend:3000` in Compose, `localhost:3000` outside), so the app and the API share one origin and the auth cookie works without CORS.

## Layout

```
src/
  api/            One axios module per resource, nothing else
  services/       Calls the api, handles errors and loading, returns data
  stores/         Pinia: user, projects, notifications, loading and errors
  router/         Landing, auth and workspace routes; the guard checks the session
  layouts/        Landing, blank (auth) and workspace shells
  views/
    Landing/      Public pages
    Authentication/
    WorkSpace/    Home, project board, my tasks, calendar, inbox, account, settings, subscription
      components/ Tasks, Projects, Focus, Invitations, SideBar, User
  components/     Shared: buttons, inputs, modal, command palette, page header, language switch
  composables/    Form validation and useOverlay for modals, drawer and focus mode
  helpers/        Pure functions with their tests next to them
  realtime/       The Socket.IO connection
  i18n/           es.json, en.json and the setup
  schemas/        Zod schemas for the forms
```

The split between `api` and `services` keeps components free of HTTP details: a component calls a service, gets data or `undefined`, and the service has already shown the error.

## The board

```mermaid
flowchart TD
    todo["TodoList.vue<br/>loads tasks, joins the project room"]
    radar["RadarStrip<br/>next 7 days of due dates and reminders"]
    quick["QuickAdd<br/>quickAddParser.js reads date, !priority, @nickname"]
    columns["TaskColumn x3<br/>drag and drop between columns"]
    card["TaskCard<br/>code, title, due time, assignee"]
    drawer["TaskDrawer<br/>edit, comments, attachments"]
    focus["FocusMode<br/>focusTimer.js"]
    insights["ProjectAnalytics"]
    socket(("socket"))

    todo --> radar
    todo --> quick
    todo --> columns --> card
    card -- "?task=id" --> drawer --> focus
    socket -- "task:changed" --> todo
    socket -- "task:changed" --> insights
```

The drawer also opens from a `?task=<id>` query on the project page, which is how the command palette and the home page jump straight to a task.

The logic worth testing lives in `helpers/` as plain functions with no Vue in them: the quick add parser, the radar layout, the task buckets for my tasks, the focus timer, the heatmap weeks and the activity and notification texts. Each has a `.test.js` beside it.

## Design

The layout follows the issue trackers people already know: a global top bar, a light sidebar with the projects, breadcrumbs, tabs on the project page (board, insights, activity) and white cards with a soft shadow, the title on top and the details underneath (priority bars, task code, due date, assignee). What makes it FocusTask comes from technical drawings: the top bar is brand blue with a fine white grid, the logo's "o" is a registration mark, task codes are set in mono, counts sit in round balloons and focus mode is a full blueprint sheet. Red is kept for overdue work and destructive actions. Dark mode is the same layout in navy, where the main button turns white.

| Token | Light / dark | Used for |
|---|---|---|
| `paper` | `#F5F7FB` / `#0B2350` | Sidebar, inputs, sunken areas |
| `sheet` | `#FFFFFF` / `#11306A` | Page canvas, cards, panels |
| `ink` | `#0F2347` | Text and strong borders |
| `rack` | `#EDF1F7` / `#0E2A5E` | Columns, quiet buttons, empty heatmap cells |
| `rule` | `#D6DEEA` / `#2D518E` | Borders and dividers |
| `muted` | `#5E6C84` / `#9DB4DA` | Secondary text |
| `signal` | `#246FE0` | Brand blue: actions, the blue grid, priority |
| `signal-deep` | `#174a96` | Hover, high priority, strong heatmap cells |
| `signal-light` | `#67acfa` | Low priority, accents in dark mode |
| `alert` | `#D3352B` | Overdue work and delete actions only |

Type is Archivo, a variable font with a width axis: normal width for the interface and stretched wide (`.font-wide`) for page titles, the logo, prices and the focus clock. IBM Plex Mono is only used for task codes. Both are bundled with `@fontsource`, so nothing loads from a CDN.

Buttons come from one place, `components/common/Buttons/buttonStyles.js`, which `Button.vue` and the links styled as buttons both use: solid blue for the main action, a light outline for the secondary one, and red text for deleting, which only turns solid red inside the confirmation.

Modals, the task drawer, focus mode and the command palette share `useOverlay`: the layer is teleported to `<body>`, the rest of the page becomes `inert`, focus moves into the layer and stays there, scrolling is locked and `Esc` closes it.

The theme and the language are chosen under Settings and saved in `localStorage`. The theme is applied to `<html>` before the app mounts, so there is no flash.

## Scope

- No offline support: every change goes through the API.
- The board loads the whole project at once, which is fine for hundreds of tasks, not thousands.
- Only Spanish and English. Adding a language means a new JSON file with the same keys and an entry in `LOCALES`.

## Future ideas

- Virtualized columns for very large projects.
- A list view with sorting and saved filters next to the board.
- Keyboard shortcuts to move the selected task between columns.
- An installable PWA with an offline queue for quick add.

## Languages

`src/i18n/index.js` sets up vue-i18n in composition mode. Spanish is the default and the choice is saved in `localStorage`. Changing it also updates `<html lang>`, the date locale used across the app and the `Accept-Language` header, so API errors switch language too.

Plural messages use the `zero | one | many` form and are called as `t(key, n)`. Nested keys only: a dot in a key is a path. Both files must keep the same keys.

## Keyboard

| Key | |
|---|---|
| `Ctrl K` / `Cmd K` | Command palette |
| `j` / `k` | Next and previous task on the board |
| `Enter` | Open the selected task |
| `Esc` | Close the palette, the drawer or a focus session that is not running |
