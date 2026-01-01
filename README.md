<h1 align="center"><img src="logo.svg" alt="FocusTask" width="340"></h1>

![Vue 3](https://img.shields.io/badge/Vue_3-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white) ![Pinia](https://img.shields.io/badge/Pinia-F7D336?style=flat-square) ![Vue Router](https://img.shields.io/badge/Vue_Router-35495E?style=flat-square&logo=vuedotjs&logoColor=white) ![vue-i18n](https://img.shields.io/badge/vue--i18n-246FE0?style=flat-square&logo=vuedotjs&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![Zod](https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white) ![FullCalendar](https://img.shields.io/badge/FullCalendar-2C3E50?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white) ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat-square&logo=mongoose&logoColor=white) ![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socketdotio&logoColor=white) ![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white) ![Google Sign-In](https://img.shields.io/badge/Google_Sign--In-4285F4?style=flat-square&logo=google&logoColor=white) ![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white) ![Supertest](https://img.shields.io/badge/Supertest-C21325?style=flat-square) ![Mermaid](https://img.shields.io/badge/Mermaid-FF3670?style=flat-square&logo=mermaid&logoColor=white)

A task manager for small teams: a shared board where every task carries its code, due time and assignee, sorted into three columns by status. Changes show up live for everyone on the project, reminders fire on time, and a focus timer logs how long you actually worked on each task.

Vue 3 on the front, Express and MongoDB on the back, all of it running in Docker.

> [!NOTE]
> **Why this repository only has a `main` branch.** FocusTask was built in a first repository, `ItsDragon99/FocusTask`, across more than 15 branches: features, fixes, tests and docs, each merged into `develop` and released to `main`. Early on, a `.env` file with credentials was committed by mistake. The credentials were rotated and every branch was cleaned, but GitHub keeps hidden pull request references to the old commits until its support removes them.
>
> While that is pending, this is a temporary home for the project with only the clean `main` history. Every commit from those branches is here with its original date and message, and merge commits such as `Merge branch 'feat/i18n' into develop` show where each branch came in. `git log --first-parent main` lists the merges one by one.

![Project board](docs/screenshots/board.png)

## What it does

- **Board.** Pending, in progress and done columns with drag and drop. A radar strip above the board shows the next seven days of due dates and reminders, and overdue work stays red.
- **Quick add.** Type `Review PR tomorrow 5pm !high @ana` and the date, priority and assignee are read from the sentence, in Spanish or English.
- **Live collaboration.** Moves, comments and new members appear without reloading, with presence avatars for whoever has the project open.
- **Search.** `Ctrl K` opens a command palette over every task and project you can see. `j` and `k` walk the board.
- **Focus mode.** A full screen 15, 25 or 50 minute timer on a task. Sessions feed a year heatmap on the home page and the project insights.
- **Project insights.** Open and overdue work per person, completions per week and focus time per member.
- **Teams.** Invitations that expire after seven days, an inbox with notifications, an activity feed, attachments up to 10 MB and a calendar you can drag tasks around in.
- **Plans.** Free accounts get three projects and teams of five. Pro is a Stripe subscription in test mode, synced by a signed webhook.
- **Settings.** Language, light or dark theme, log out and account deletion live together under Settings.
- **Two languages.** The interface and the API errors come in Spanish or English.

## How it uses MongoDB

| Feature | Where |
|---|---|
| Change streams | Task, notification and activity changes are pushed to Socket.IO rooms, so every client stays in sync no matter which request made the change |
| Transactions | Accepting an invitation adds the member, closes the invitation and logs the activity in one transaction |
| Time series collection | `focussessions`, with the user, project and task as metadata |
| Aggregation pipelines | `$facet`, `$lookup`, `$dateTrunc` and `$dateToString` in the user's time zone for the heatmap and the insights |
| Text index | Ranked search over task titles and descriptions, with a prefix fallback |
| TTL index | Expired invitations remove themselves |
| GridFS | Task attachments |

Change streams and transactions need a replica set, so the Compose file starts MongoDB as a single node replica set.

## Architecture

```mermaid
flowchart LR
    browser["Browser<br/>Vue 3, Pinia, Tailwind"]
    subgraph docker["Docker Compose"]
        vite["frontend<br/>Vite dev server :5173"]
        api["backend<br/>Express :3000"]
        io["Socket.IO"]
        job["Reminder job"]
        mongo[("mongo<br/>replica set rs0")]
        cli["stripe CLI<br/>(payments profile)"]
    end
    stripe["Stripe"]
    google["Google OAuth"]

    browser -- "/api, /socket.io" --> vite
    vite -- proxy --> api
    vite -- proxy --> io
    api --> mongo
    job --> mongo
    mongo -- "change streams" --> io
    io -- "task, activity, notification events" --> browser
    api -- "Checkout, Portal" --> stripe
    stripe -- webhook --> cli
    cli -- forward --> api
    api -- "sign in" --> google
```

The client only talks to its own origin and Vite proxies the API and the socket, so the auth cookie stays first party. The details of each side are in [server/README.md](server/README.md) and [client/README.md](client/README.md).

## Run it

You need Docker with Compose.

```sh
cp server/.env.example server/.env
```

Fill in `AUTH_SECRET` in `server/.env`. Any long random string works:

```sh
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

The rest of the example already points at the Compose services. Google and Stripe are optional and can stay empty.

```sh
docker compose up --build -d
docker compose exec backend npm run seed
```

Open http://localhost:5173 and sign in with the demo account:

```
demo@focustask.dev
Demo12345
```

The seed wipes the database and creates the demo user with two projects of their own, membership in several more, a team, tasks across the week, comments, notifications, a pending invitation, two months of activity and eight months of focus sessions. One of the tasks has a reminder that fires two minutes after seeding.

### Google sign in (optional)

Create an OAuth client in the [Google Cloud console](https://console.cloud.google.com/apis/credentials) with `http://localhost:3000/api/v1/auth/google/callback` as the redirect URI, then set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

### Stripe payments (optional)

Use a Stripe account in test mode.

1. In the dashboard, create a product called FocusTask Pro with a monthly recurring price. Copy the price id (`price_...`) into `STRIPE_PRICE_ID_PRO`.
2. Copy the secret key (`sk_test_...`) from Developers, API keys into `STRIPE_SECRET_KEY`.
3. Log the Stripe CLI in once. The login is kept in a Docker volume:

   ```sh
   docker compose run --rm stripe login
   ```

4. Start the webhook forwarder and copy the `whsec_...` it prints into `STRIPE_WEBHOOK_SECRET`:

   ```sh
   docker compose --profile payments up -d stripe
   docker compose logs stripe
   ```

5. Restart the backend so it reads the new variables: `docker compose restart backend`.

Pay with the test card `4242 4242 4242 4242`, any future date and any CVC.

`server/.env` is ignored by git. Keep it that way.

## Tests

```sh
docker compose exec backend npm test
docker compose exec frontend npm test
```

The API tests run against the same MongoDB server but use a separate `focustask_test` database that is wiped on every run, so your demo data is safe.

## Scope

FocusTask is a portfolio project, so some limits are deliberate:

- It is built for small teams: one owner per project, members with the same rights and no roles or permissions beyond that.
- Payments only run in Stripe test mode. There are no invoices, taxes or multiple currencies.
- Reminders and notifications stay inside the app. Nothing is sent by email or push.
- Attachments live in MongoDB through GridFS, which is fine for files up to 10 MB but not for heavy storage.
- It runs locally with Docker Compose. There is no production deployment, CI pipeline or monitoring.
- The web app is responsive, but there is no native mobile app or offline mode.

## Future ideas

- Roles per project (owner, editor, viewer) and moving ownership to another member.
- Email digests and browser push for reminders, with quiet hours.
- Subtasks and checklists inside a task, and recurring tasks.
- Labels and saved filters on the board, plus a list view for long projects.
- Import from CSV and a public read only link for a project.
- A deployment recipe with CI that runs both test suites, and object storage for attachments.
- An installable PWA with an offline queue for quick add.

## Layout

```
client/   Vue 3 app (Vite, Tailwind, Pinia, vue-i18n)
server/   Express API, Mongoose models, Socket.IO, jobs, seed and tests
docs/     Screenshots used in these READMEs
```

## Screenshots

| | |
|---|---|
| ![Home with the focus heatmap](docs/screenshots/home.png) | ![Task drawer](docs/screenshots/drawer.png) |
| ![Focus mode](docs/screenshots/focus.png) | ![Project insights](docs/screenshots/analytics.png) |
| ![Command palette](docs/screenshots/palette.png) | ![Calendar](docs/screenshots/calendar.png) |
| ![Dark mode](docs/screenshots/board-dark.png) | ![Landing page](docs/screenshots/landing.png) |
