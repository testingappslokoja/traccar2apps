### **Story 1.1: Greenfield Project Setup**

**Status:** `Ready for Review`

**Story:**
**As a** developer,
**I want** a new Next.js project initialized with the specified technology stack,
**so that** I have a clean foundation to begin development.

**Acceptance Criteria:**
1.  A new Next.js 15.5.4 application is created.
2.  TypeScript, Tailwind CSS v4, and Jest are installed and configured.
3.  The project structure includes `apps/web` and `packages/shared-types` workspaces.
4.  A basic "Hello World" page is visible when running the development server.

---

### **Dev Notes**

*This is a foundational story to set up the project structure and install all core dependencies. There is no feature development in this story.* 

**Project Structure:**
*   The project will be a monorepo. You will need to create a root `package.json` and configure npm workspaces for `apps/*` and `packages/*`. [Source: architecture.md#3.1.-Repository-and-Project-Structure]
*   The Next.js application will reside in the `apps/web` directory.
*   A `packages/shared-types` directory will be created for shared TypeScript interfaces.

**Technology Stack:**
*   **Next.js**: Use `npx create-next-app@15.5.4` to initialize the project. [Source: architecture.md#2.2.-Technology-Stack]
*   **Styling**: Follow the official Next.js with Tailwind CSS integration guide. [Source: architecture.md#2.2.-Technology-Stack]
*   **Testing**: Jest will be installed and configured for the `apps/web` workspace. [Source: architecture.md#2.2.-Technology-Stack]

**Configuration:**
*   Ensure the `tsconfig.json` in `apps/web` is configured to recognize the `shared-types` workspace for imports.

---

### **Tasks / Subtasks**

*   [x] **Task 1: Initialize Monorepo Structure** (AC: #3)
    *   [x] Create a root directory for the project (e.g., `gazhub-app`).
    *   [x] In the root, create a `package.json` file and configure npm workspaces for `apps/*` and `packages/*`.
    *   [x] Create the `apps` and `packages` directories.

*   [x] **Task 2: Create Next.js Application** (AC: #1)
    *   [x] Navigate into the `apps` directory.
    *   [x] Run `npx create-next-app@15.5.4 web` to create the Next.js application in a `web` sub-directory.
    *   [x] When prompted, select options for TypeScript and Tailwind CSS.

*   [x] **Task 3: Create Shared Types Package** (AC: #3)
    *   [x] Navigate into the `packages` directory.
    *   [x] Create a `shared-types` directory with a `src/index.ts` file and its own `package.json`.

*   [x] **Task 4: Install & Configure Testing** (AC: #2)
    *   [x] In the `apps/web` directory, install `jest`, `jest-environment-jsdom`, `@testing-library/react`, and `@testing-library/jest-dom`.
    *   [x] Create and configure `jest.config.js` and `jest.setup.js` in the `apps/web` directory.

*   [x] **Task 5: Verify Setup** (AC: #4)
    *   [x] From the root directory, run `npm install` to link the workspaces.
    *   [x] Run the development server for the `web` app.
    *   [x] Confirm that the default Next.js welcome page is visible in the browser.

---

### **File List**

*   **Created**: `gazhub-app/package.json`
*   **Created**: `gazhub-app/apps/web/` (and all sub-contents)
*   **Created**: `gazhub-app/packages/shared-types/` (and all sub-contents)
*   **Modified**: `gazhub-app/apps/web/package.json`
*   **Created**: `gazhub-app/apps/web/jest.config.js`
*   **Created**: `gazhub-app/apps/web/jest.setup.js`