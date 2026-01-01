# FocusTask server

> Only the `main` branch lives in this repository. The root [README](../README.md) explains why.

Express 4 API with Mongoose 8, Socket.IO for live updates and a small job that sends reminders. It runs on Node 22 and expects MongoDB 7 as a replica set.

## Scripts

| Command | What it does |
|---|---|
| `npm run server` | Starts the API with nodemon on `PORT` |
| `npm run seed` | Drops the database and loads the demo data |
| `npm test` | Unit tests next to the code in `app/` and API tests in `test/` |

Inside Docker, prefix them with `docker compose exec backend`.

## Layout

```
app.js                 Express app: middleware, routes and the error handler
index.js               Connects to MongoDB, starts the reminder job, Socket.IO and the change streams
app/
  config/              Environment and database connection
  controllers/         One file per resource
  helpers/             Access checks, plan limits, passwords, activity and notification writers
  i18n/                Spanish translations of the API errors
  jobs/                Reminder job
  middleware/          Auth, failed login limiter, error handler
  models/              Mongoose schemas
  realtime/            Socket.IO rooms and the change streams that feed them
  routes/api/          Routes mounted under /api/v1
  seeds/               Demo data
test/                  API tests with supertest
```

`app.js` holds only the HTTP app so the tests can load it without opening a port or starting jobs.

## Data model

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    USER }o--o{ PROJECT : "member of"
    PROJECT ||--o{ TASK : contains
    USER ||--o{ TASK : "assigned to"
    TASK ||--o{ COMMENT : has
    USER ||--o{ COMMENT : writes
    PROJECT ||--o{ INVITATION : "sends"
    USER ||--o{ INVITATION : receives
    USER ||--o{ NOTIFICATION : receives
    PROJECT ||--o{ ACTIVITY : logs
    TASK ||--o{ FOCUS_SESSION : "focused on"
    USER ||--o{ FOCUS_SESSION : logs

    USER {
        string email UK
        string password "scrypt hash"
        string plan "free or pro"
        string stripeCustomerId
        object subscription
    }
    PROJECT {
        string name
        ObjectId owner
        ObjectId[] members
    }
    TASK {
        string title "text index"
        string status "pending, in-progress, completed"
        string priority
        date due_date
        date remindAt
    }
    INVITATION {
        string status
        date expiresAt "TTL index"
    }
    ACTIVITY {
        string action
        string from
        string to
        date createdAt
    }
    FOCUS_SESSION {
        date startedAt "time field"
        int minutes
        object meta "user, project, task"
    }
```

Attachments live in a GridFS bucket called `attachments`, with the task id in the file metadata.

Deleting a project removes its tasks, comments, attachments, invitations, activity and focus sessions. Deleting a user removes their focus sessions and their own projects in the same way.

## Authentication

Email and password, or Google OAuth. Either way the server signs a JWT and sets it in the `auth_token` cookie (`httpOnly`, `secure`, `sameSite: strict`, seven days). Socket.IO reads the same cookie during the handshake.

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    participant M as MongoDB
    C->>A: POST /api/v1/auth {email, password}
    A->>M: find user by email
    A->>A: verify scrypt hash (timing safe)
    alt legacy SHA3 hash
        A->>M: rehash with scrypt
    end
    A-->>C: 200, Set-Cookie auth_token
    Note over A,C: wrong email or password answer the same 401
```

- Passwords are hashed with scrypt and a random salt. Old SHA3 hashes still log in once and are upgraded on that login.
- Credentials must be strings, so `{"$gt": ""}` style payloads get a 400 instead of reaching the query.
- Ten failed logins or signups from one IP within 15 minutes return 429 with `Retry-After`. Successful requests are not counted, so people behind the same proxy are not locked out by each other. The counter is in memory: with several API instances it would move to a shared store.
- Signup takes only the name, email, password and nickname. Plan and billing fields are written only by the Stripe webhook.

## Live updates

```mermaid
sequenceDiagram
    participant B1 as Browser A
    participant A as API
    participant M as MongoDB
    participant IO as Socket.IO
    participant B2 as Browser B
    B2->>IO: project:join
    B1->>A: PUT /api/v1/task/:id {status}
    A->>M: update task, insert activity
    M-->>IO: change stream events
    IO-->>B2: task:changed, activity
    IO-->>B1: task:changed, activity
```

Controllers never emit socket events themselves. They write to MongoDB and the change streams in `app/realtime/changeStreams.js` push task, activity and notification changes to the `project:<id>` and `user:<id>` rooms. Anything that changes the data, including the seed or a manual edit in Compass, reaches the open boards. Presence is tracked per project room.

The reminder job runs every minute and claims due tasks with `findOneAndUpdate` that unsets `remindAt`, so a reminder is sent once even with more than one instance running.

## Payments

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    participant S as Stripe
    C->>A: POST /api/v1/payments/checkout
    A->>S: create Checkout session
    A-->>C: session url
    C->>S: pay
    S->>A: POST /api/v1/payments/webhook (signed)
    A->>A: verify signature on the raw body
    A->>S: list the customer's subscriptions
    A->>A: set plan from the active one
    C->>A: POST /api/v1/payments/sync after the redirect
    A->>S: list the customer's subscriptions
    A-->>C: plan
```

The webhook route is registered before `express.json` because Stripe signs the raw body. It handles `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted` and `invoice.payment_failed`. The Customer Portal handles cancelling and changing the card.

The webhook is not the only path. Back from Checkout, and every time the subscription page opens, the client calls `/payments/sync`, which reads the customer's subscriptions from Stripe and sets the plan, so a webhook that never arrived (for example when the Stripe CLI session expired) still ends with the right plan. Checkout also asks Stripe first and refuses with 409 if there is already an active subscription, so a missed webhook cannot lead to paying twice. Every sync reads all of the customer's subscriptions and keeps the active one, so cancelling a duplicate does not downgrade the account.

Free accounts can own three projects and have teams of up to five people, pending invitations included. Going over returns 402 with the `PLAN_LIMIT` type.

## API

Everything is under `/api/v1` and needs the auth cookie unless noted. Errors look like `{ "error": { "message", "type" } }` and come in Spanish when the request asks for it with `Accept-Language`.

| Method | Path | |
|---|---|---|
| POST | `/auth` | Log in (no auth, rate limited) |
| POST | `/auth/register` | Sign up (no auth, rate limited) |
| GET | `/auth` | Start Google sign in (no auth) |
| GET | `/auth/google/callback` | Google redirect (no auth) |
| POST | `/auth/signout` | Clear the cookie |
| GET | `/auth/getUserFromCookies` | Current user |
| GET | `/user/search?q=` | Find people to invite |
| GET, PUT, DELETE | `/user/:id` | Profile, update it, delete the account |
| GET | `/project/user/my-projects` | Projects you own or belong to |
| POST | `/project` | Create a project |
| GET, PUT, DELETE | `/project/:id` | Read, update, delete (owner) |
| DELETE | `/project/:id/members/:userId` | Remove a member or leave |
| GET | `/project/:id/activity?before=` | Activity, 30 per page |
| GET | `/project/:id/analytics?tz=` | Work per person, weekly completions, focus per member |
| GET | `/task/user/my-tasks` | Tasks assigned to you |
| GET | `/task/project/:projectId` | Tasks of a project |
| POST | `/task` | Create a task |
| GET, PUT, DELETE | `/task/:id` | Read, update or move, delete |
| GET, POST | `/task/:id/attachments` | List, upload (10 MB) |
| GET, DELETE | `/task/:id/attachments/:fileId` | Download, delete |
| GET | `/comment/task/:taskId` | Comments of a task |
| POST | `/comment` | Comment |
| PUT, DELETE | `/comment/:id` | Edit, delete your comment |
| POST | `/invitation` | Invite someone (owner) |
| GET | `/invitation/me` | Your pending invitations |
| GET | `/invitation/project/:projectId` | Pending invitations of a project |
| POST | `/invitation/:id/accept` | Accept, in a transaction |
| POST | `/invitation/:id/decline` | Decline |
| DELETE | `/invitation/:id` | Cancel (owner) |
| GET | `/notification` | Your notifications |
| POST | `/notification/read` | Mark all as read |
| PATCH | `/notification/:id/read` | Mark one as read |
| GET | `/search?q=` | Tasks and projects you can see |
| POST | `/focus` | Log a focus session (1 to 180 minutes) |
| GET | `/focus/heatmap?tz=` | Focus minutes per day for the last year |
| POST | `/payments/checkout` | Stripe Checkout for Pro |
| POST | `/payments/portal` | Stripe Customer Portal |
| POST | `/payments/sync` | Read the plan from Stripe and save it |
| POST | `/payments/webhook` | Stripe events (signed, no auth) |

Time zone parameters take IANA names such as `America/Mexico_City`. Anything else falls back to UTC.

## Environment

Copy `.env.example` to `.env`. It documents every variable.

| Variable | Required | |
|---|---|---|
| `PORT`, `NODE_ENV`, `APP_FRONTEND_URL` | yes | The example values work with Compose |
| `MONGO_URI` | yes | Must point at a replica set |
| `AUTH_SECRET` | yes | Signs the JWT |
| `GOOGLE_*` | no | Google sign in |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_ID_PRO` | no | Pro plan |

Never commit `.env`.

## Tests

`npm test` runs the Node test runner over both folders, one file at a time. The API tests in `test/` change `MONGO_URI` to a `focustask_test` database on the same server, drop it at the start, recreate the time series collection and the indexes, and then sign up fresh users for every case. They cover authentication and its attacks, project access for outsiders, invitations, plan limits, cascading deletes of projects and accounts, task moves, search, focus sessions and the insights aggregations.

## Scope

- Sessions are a single JWT in an httpOnly cookie. There are no refresh tokens and no way to log out other devices.
- Rate limits and the presence list live in memory, so the API runs as a single instance.
- Change streams need a replica set; the compose file starts MongoDB as a one node `rs0`.
- Stripe runs in test mode, with one Pro price and the Customer Portal for changes and cancellation.

## Future ideas

- Move rate limits and presence to Redis and use the Socket.IO Redis adapter to run several instances.
- A notification worker that sends reminder emails, reading the same change stream.
- Refresh tokens with a session list per user.
- Roles per project checked in the same middleware that checks membership today.
- Object storage for attachments, keeping GridFS for small files.
