```mermaid
graph TB
    %% Subgráficos
    subgraph Frontend
        Client[Client Vue.js]
        Router[Vue Router]
        Auth[Auth Composable]
        Views[Views]
        FrontMiddleware[Frontend Middleware]
        Components[Components]
        Layouts[Layouts]
        Composables[Composables]
    end

    subgraph Backend
        Server[Express Server]
        Routes[API Routes]
        Controllers[Controllers]
        BackMiddleware[Backend Middleware]
        AuthService[Auth Service]
    end

    subgraph Database
        MongoDB[(MongoDB)]
        Models[Mongoose Models]
    end

    %% Conexiones del Frontend
    Client --> Router
    Router --> Views
    Router --> FrontMiddleware
    Views --> Components
    Views --> Layouts
    Client --> Composables
    Composables --> Auth
    Auth --> Server

    %% Conexiones del Backend
    Server --> Routes
    Routes --> Controllers
    Routes --> BackMiddleware
    Controllers --> Models
    Server --> AuthService
    BackMiddleware --> AuthService

    %% Conexiones de la Base de Datos
    Models --> MongoDB
    Controllers --> MongoDB

    %% Flujo de Autenticación
    Auth --> AuthService
    AuthService --> BackMiddleware
    BackMiddleware --> Routes

    %% Flujo de Datos
    Views --> Auth
    Views --> Server
    Server --> MongoDB

```