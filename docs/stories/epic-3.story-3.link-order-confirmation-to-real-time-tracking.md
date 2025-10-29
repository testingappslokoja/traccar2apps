### **Story 3.3: Link Order Confirmation to Real-Time Tracking**

**Status:** `Done`

**Story:**
**As a** user,
**I want** a button on the order confirmation page to directly access real-time tracking for my order,
**so that** I can immediately see my delivery status.

**Acceptance Criteria:**
1.  The `/order-received` page displays a prominent "Track My Order" button.
2.  Clicking this button navigates the user to the `/track/[orderId]` page, using the `orderId` from the current order.

---

### **Dev Notes**

*This story is a small but important enhancement to the user experience, connecting the order confirmation directly to the tracking page.*

**Component Structure:**
*   Modify the `OrderConfirmationContent` component in `apps/web/src/app/order-received/page.tsx`.
*   Utilize the existing `Button` component.

**Navigation:**
*   Use the `useRouter` hook from `next/navigation` to handle the navigation to the tracking page.

---

### **Tasks / Subtasks**

*   [x] **Task 1: Add "Track My Order" Button** (AC: #1)
    *   [x] In `apps/web/src/app/order-received/page.tsx`, add a new `Button` component with the text "Track My Order".

*   [x] **Task 2: Implement Navigation** (AC: #2)
    *   [x] Implement the `onClick` handler for the new button.
    *   [x] Use the `useRouter` hook to navigate to `/track/[orderId]`, passing the `orderId` from the URL query parameters.

*   [x] **Task 3: Write Unit Tests** (AC: #1, #2)
    *   [x] In `apps/web/src/app/order-received/page.test.tsx`, add a new test case to verify that the "Track My Order" button is rendered.
    *   [x] Add a test case to verify that clicking the button calls `router.push` with the correct path.



---



### **File List**



*   **Modified**: `apps/web/src/app/order-received/page.tsx`

*   **Modified**: `apps/web/src/app/order-received/page.test.tsx`



---



## QA Results



### Review Date: 2025-10-17



### Reviewed By: Quinn (Test Architect)



### Code Quality Assessment



The implementation of the "Track My Order" button is clean, well-structured, and adheres to the architectural guidelines. The navigation logic is correctly implemented.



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



N/A for this story.



### Performance Considerations



N/A for this story.



### Files Modified During Review



None.



### Gate Status



Gate: PASS



### Recommended Status



✓ Ready for Done
