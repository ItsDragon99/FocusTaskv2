```mermaid
graph TD
    subgraph "Vue.js Client"
        vueAuth["useAuth Composable"]
        loginFn["login()"]
        googleLoginFn["loginWithGoogle()"]
        logoutFn["logout()"]
        registerFn["register()"]
        viteProxy["Vite Proxy /api"]
    end

    subgraph "Express Server"
        authRoutes["Auth Routes"]
        authController["Auth Controller"]
        middleware["Auth Middleware"]
        userModel["User Model"]
        
        subgraph "Cookie Management"
            setCookie["Set auth_token Cookie"]
            clearCookie["Clear auth_token Cookie"]
            verifyCookie["Verify Cookie Token"]
        end
    end

    %% Client-side flow
    loginFn -->|POST| viteProxy
    googleLoginFn -->|GET| viteProxy
    logoutFn -->|POST| viteProxy
    registerFn -->|POST| viteProxy
    
    %% Proxy handling
    viteProxy -->|Forward Request| authRoutes

    %% Server Routes
    authRoutes -->|/api/auth/| authController
    authRoutes -->|/api/auth/google| authController
    authRoutes -->|/api/auth/signout| authController
    authRoutes -->|/api/auth/register| authController

    %% Auth Controller Flow
    authController -->|Generate Token| userModel
    authController -->|Set Cookie| setCookie
    authController -->|Clear Cookie| clearCookie

    %% Middleware
    middleware -->|Verify Token| verifyCookie
    verifyCookie -->|Read| userModel

    %% Cookie flow back to client
    setCookie -->|HTTP Only Secure Cookie| vueAuth
    clearCookie -->|Remove Cookie| vueAuth
```