### **Story 1.2: Implement Traccar API Client**

**Status:** `Done`

**Story:**
**As a** developer,
**I want** a robust, well-tested API client for the Traccar API,
**so that** I can reliably handle authentication and data fetching.

**Acceptance Criteria:**
1.  The client can authenticate against the Traccar API using the `application/x-www-form-urlencoded` content type.
2.  The client includes a method for user login (`/api/session`).
3.  The client includes a method for user registration (`/api/users`).
4.  The client is unit-tested with Jest.

---

### **Dev Notes**

*This story is foundational and has no UI component. The primary goal is to create a reliable and reusable interface for the Traccar API that will be used by all other services and UI components.* 

**API Specifications:**
*   **Authentication:** The Traccar API uses session-based authentication. A `POST` request to `/api/session` with `email` and `password` in a URL-encoded form is required. The server will respond with a `JSESSIONID` cookie that must be included in all subsequent requests. [Source: architecture.md#4.-Critical-Implementation-Details]
*   **User Registration**: A `POST` request to `/api/users` with the user's details (name, email, password) is required to create a new user. [Source: Traccar API Documentation]

**File Locations:**
*   **API Client**: Create the new client at `apps/web/src/utils/traccarApi.ts`. [Source: architecture.md#3.1.-Repository-and-Project-Structure]
*   **Tests**: Test files should be co-located with the client (e.g., `apps/web/src/utils/traccarApi.test.ts`).

**Testing Requirements:**
*   **Framework**: Jest is already installed and configured.
*   **Unit Tests**: All public methods of the API client (login, register, etc.) must have unit tests that mock the `fetch` API responses.

**Technical Constraints:**
*   **Error Handling**: The client must gracefully handle network errors and non-2xx responses from the Traccar API.
*   **Dependencies**: Do not add any new external runtime dependencies for this client. Use the browser's native `fetch` API.

---

### **Tasks / Subtasks**

*   [x] **Task 1: Create API Client Module** (AC: #1, #2, #3)
    *   [x] Create the new file `apps/web/src/utils/traccarApi.ts`.
    *   [x] Implement the `login(email, password)` method, ensuring it uses the `application/x-www-form-urlencoded` content type.
    *   [x] Implement the `register(name, email, password)` method.
    *   [x] Implement internal logic to handle the session cookie automatically for all subsequent authenticated requests.

*   [x] **Task 2: Write Unit Tests** (AC: #4)
    *   [x] Create the test file `apps/web/src/utils/traccarApi.test.ts`.
    *   [x] Write unit tests for the `login` and `register` methods, mocking the `fetch` API.
    *   [x] Ensure tests cover both success and failure scenarios.



---



### **File List**



*   **Created**: `apps/web/src/utils/traccarApi.ts`

*   **Created**: `apps/web/src/utils/traccarApi.test.ts`

*   **Modified**: `packages/shared-types/src/index.ts`

*   **Modified**: `apps/web/package.json`



---



## QA Results



### Review Date: 2025-10-17



### Reviewed By: Quinn (Test Architect)



### Code Quality Assessment



The implementation is excellent. The code is clean, well-structured, and directly adheres to the specifications in the PRD and architecture documents. The unit tests are comprehensive and cover both success and failure cases.



### Refactoring Performed



None required. The implementation is of high quality.



### Compliance Check



-   Coding Standards: ✓

-   Project Structure: ✓

-   Testing Strategy: ✓

-   All ACs Met: ✓



### Improvements Checklist



-   [x] All items completed and verified.



### Security Review



The authentication and registration methods are implemented as specified. No vulnerabilities were identified in the code.



### Performance Considerations



N/A for this story.



### Files Modified During Review



None.



### Gate Status



Gate: PASS



### Recommended Status



✓ Ready for Done
