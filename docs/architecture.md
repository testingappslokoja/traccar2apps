# GazHub Mobile Application Architecture

## 1. Introduction

This document outlines the full-stack architecture for the GazHub Mobile Application, a greenfield project. It is based on the requirements and technical assumptions defined in the `prd.md`.

This architecture is designed to be simple, modern, and maintainable, leveraging a monolithic frontend that communicates directly with the Traccar backend API.

### Change Log

| Date       | Version | Description                 | Author    |
|------------|---------|-----------------------------|-----------|
| 2025-10-17 | 1.0     | Initial greenfield architecture | Architect |

## 2. High-Level Architecture

### 2.1. System Overview

The system consists of two main components:
1.  **Traccar Server**: A pre-existing, configured Traccar instance (v6.10.0) that manages GPS devices, user accounts, and serves data via its REST API.
2.  **GazHub Frontend**: A Next.js responsive web application that acts as the user-facing client for ordering and tracking.

The architecture is a classic client-server model where the Next.js application is the client and the Traccar server is the backend. There is no intermediary backend service.

### 2.2. Technology Stack

This section confirms the technology stack mandated by the PRD.

| Category      | Technology            | Version  | Notes                                      |
|---------------|-----------------------|----------|--------------------------------------------|
| Frontend      | Next.js / React       | 15.5.4   |                                            |
| UI Library    | Tailwind CSS          | v4       | For utility-first styling.                 |
| Mapping       | Leaflet / React-Leaflet | 1.9.4    | For map rendering.                         |
| State Mgmt    | React Hooks           | 19.1.0   | `useState`, `useEffect`, `useContext`, etc. |
| API Client    | Custom Fetch Client   | -        | A dedicated module for Traccar API calls.  |
| Type Safety   | TypeScript            | ^5       |                                            |
| Testing       | Jest                  | -        | For unit and integration tests.            |
| Backend       | Traccar Server        | v6.10.0  | Provides all data and authentication.      |
| Database      | H2 (via Traccar)      | -        | No direct access from the frontend.        |

## 3. Frontend Architecture

### 3.1. Repository and Project Structure

The project will be a **monorepo** managed with npm workspaces, as specified in the PRD.

```text
gazhub-app/
├── apps/
│   └── web/                # The main Next.js application
│       ├── src/
│       │   ├── app/          # Next.js App Router: pages, layouts, components
│       │   ├── components/   # Shared UI components (Buttons, Inputs, etc.)
│       │   ├── hooks/        # Custom React hooks (e.g., useAuth, useDevices)
│       │   ├── lib/          # Library code, context providers
│       │   └── utils/        # Utility functions, including traccarApi.ts
│       ├── public/           # Static assets (images, icons)
│       └── ...             # Config files (next.config.js, tailwind.config.ts)
├── packages/
│   └── shared-types/       # TypeScript types shared between packages
│       └── src/index.ts
└── ...                     # Root config files (package.json)
```

### 3.2. Component Architecture

The application will follow a standard component-based architecture.

*   **App Router (`app/`)**: Will contain page-level components, layouts, and route-specific components.
*   **Shared Components (`components/`)**: Will contain reusable, generic UI components like `Button`, `Input`, `Modal`, and `Map`. This promotes consistency and reusability.
*   **Hooks (`hooks/`)**: Custom hooks will encapsulate business logic and data fetching (e.g., `useAuth` for managing user sessions, `useOrder` for fetching order data).

### 3.3. State Management

For simplicity and to align with the PRD, state will be managed primarily with **React Hooks**.
*   **Local State**: `useState` and `useReducer` for component-level state.
*   **Shared/Global State**: `useContext` will be used for sharing application-wide state like the current user session and authentication status.

### 3.4. API Communication

A custom **Traccar API Client** will be created at `src/utils/traccarApi.ts`. This client will be a singleton class or object responsible for:
*   **Authentication**: Handling login/logout and managing the session cookie.
*   **Data Fetching**: Providing methods to fetch data (devices, positions, orders) from the Traccar API.
*   **Error Handling**: Centralizing error handling for all API requests.

## 4. Critical Implementation Details

This section reiterates the critical technical constraints from the PRD that developers MUST follow.

*   **SSR and Leaflet**: All components that import or use Leaflet **MUST** be loaded using `next/dynamic` with the `ssr: false` option. This is non-negotiable to prevent build failures.
    ```typescript
    const Map = dynamic(() => import('../components/Map'), { ssr: false });
    ```
*   **Traccar Authentication**: The `login` method in the API client **MUST** send its request with the `Content-Type` header set to `application/x-www-form-urlencoded`.
*   **Real-time Updates**: Since the Traccar API does not provide WebSockets for clients, real-time map updates **MUST** be implemented using a **polling mechanism** (e.g., `setInterval` within a React hook) that periodically calls the `/api/positions` endpoint.

## 5. Testing Strategy

*   **Unit Tests**: Jest will be used to write unit tests for all critical components, hooks, and utility functions. The Traccar API client must have comprehensive unit test coverage, with API calls mocked.
*   **Integration Tests**: Integration tests should be written for key user flows, such as the login process and order placement, to ensure components and services work together correctly.