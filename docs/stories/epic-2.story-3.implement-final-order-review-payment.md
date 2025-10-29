### **Story 2.3: Implement Final Order Review & Payment**

**Status:** `Done`

**Story:**
**As a** user,
**I want** to review my full order and select a payment method,
**so that** I can complete my purchase.

**Acceptance Criteria:**
1.  A new page is created at the `/checkout/order-info` route.
2.  The `/checkout/order-info` page displays a summary of all selected products, quantities, delivery type, subtotal, shipping fee, and the final total.
3.  A new page is created at the `/checkout/payment-info` route.
4.  The `/checkout/payment-info` page allows users to select between "Direct Bank Transfer (EFT)" and "Cash Payments" via radio buttons.
5.  A checkbox for "Terms & Conditions" is present and must be checked before placing an order.
6.  A prominent "PLACE ORDER" button is present on the payment info page.
7.  Clicking "PLACE ORDER" (with T&C checked) triggers a placeholder API call to submit the order.
8.  Navigation buttons ("Next", "Previous", "Back to Cart") are present and functional on checkout pages.

---

### **Dev Notes**

*This story completes the core checkout flow, allowing users to review their order and select a payment method. It will involve retrieving data from the cart context and displaying it clearly.*

**State Management:**
*   Retrieve cart items and billing/shipping details from the `CartContext`.
*   Use `useState` for managing the selected payment method and the T&C checkbox state.

**Component Structure:**
*   Create new page components at `apps/web/src/app/checkout/order-info/page.tsx` and `apps/web/src/app/checkout/payment-info/page.tsx`.
*   Create a reusable `Checkbox` component in `apps/web/src/components/ui/checkbox.tsx`.
*   Utilize existing `Input` and `Button` components.

**API Communication:**
*   For now, the "PLACE ORDER" button will trigger a placeholder function (e.g., `traccarApi.placeOrder()`) that logs the order details to the console and simulates a successful submission. Actual order submission logic will be refined in later stories if Traccar API supports it or a custom backend is introduced.

**Styling:**
*   Use Tailwind CSS for all styling. Ensure clear presentation of order details and payment options.

**Navigation:**
*   Use the `useRouter` hook from `next/navigation` for navigating between checkout steps.

---

### **Tasks / Subtasks**

*   [x] **Task 1: Create Reusable Checkbox Component** (AC: #5)
    *   [x] Create `apps/web/src/components/ui/checkbox.tsx`.
    *   [x] Implement a basic `Checkbox` component.

*   [x] **Task 2: Build Order Info Page UI** (AC: #1, #2, #8)
    *   [x] Create the directory `apps/web/src/app/checkout/order-info`.
    *   [x] Create the file `apps/web/src/app/checkout/order-info/page.tsx`.
    *   [x] Display a summary of cart items, delivery fee, subtotal, and total from `CartContext`.
    *   [x] Add "Next" and "Previous" navigation buttons.

*   [x] **Task 3: Build Payment Info Page UI** (AC: #3, #4, #5, #6, #8)
    *   [x] Create the directory `apps/web/src/app/checkout/payment-info`.
    *   [x] Create the file `apps/web/src/app/checkout/payment-info/page.tsx`.
    *   [x] Implement radio buttons for "Direct Bank Transfer" and "Cash Payments".
    *   [x] Integrate the `Checkbox` component for Terms & Conditions.
    *   [x] Add a "PLACE ORDER" button.
    *   [x] Add "Next" and "Previous" navigation buttons.

*   [x] **Task 4: Implement Order Submission Logic** (AC: #7)
    *   [x] In `traccarApi.ts`, add a placeholder `placeOrder()` method that logs order details.
    *   [x] On the payment info page, call `traccarApi.placeOrder()` when the "PLACE ORDER" button is clicked (after T&C check).
    *   [x] Redirect to the order confirmation page (`/order-received`) after successful submission.

*   [x] **Task 5: Write Unit Tests** (AC: #2, #4, #7)
    *   [x] Create `apps/web/src/app/checkout/order-info/page.test.tsx` and `apps/web/src/app/checkout/payment-info/page.test.tsx`.
    *   [x] Write unit tests covering order summary display, payment option selection, T&C interaction, and order submission.



---



### **File List**



*   **Created**: `apps/web/src/components/ui/checkbox.tsx`

*   **Created**: `apps/web/src/app/checkout/order-info/page.tsx`

*   **Created**: `apps/web/src/app/checkout/payment-info/page.tsx`

*   **Modified**: `apps/web/src/utils/traccarApi.ts`

*   **Created**: `apps/web/src/app/checkout/order-info/page.test.tsx`

*   **Created**: `apps/web/src/app/checkout/payment-info/page.test.tsx`



---



## QA Results



### Review Date: 2025-10-17



### Reviewed By: Quinn (Test Architect)



### Code Quality Assessment



The implementation of the final checkout pages is clean, well-structured, and adheres to the architectural guidelines. The use of reusable components and the handling of user interactions are well-executed.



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
