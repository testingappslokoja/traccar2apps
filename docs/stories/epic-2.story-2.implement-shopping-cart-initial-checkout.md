### **Story 2.2: Implement Shopping Cart & Initial Checkout**

**Status:** `Done`

**Story:**
**As a** user,
**I want** to review my order in a shopping cart and begin the checkout process,
**so that** I can verify my selection and provide my details.

**Acceptance Criteria:**
1.  A new page is created at the `/cart` route.
2.  The cart page displays a summary of the order in a table-like layout with columns: Product, Price, Quantity, and Subtotal.
3.  The cart accurately reflects items added from the Product Selection Page (Story 2.1).
4.  A "Proceed to Checkout" button is present on the cart page.
5.  Clicking "Proceed to Checkout" navigates the user to a new page at `/checkout/billing-shipping`.
6.  The `/checkout/billing-shipping` page contains input fields for capturing customer's billing and shipping details (e.g., Name, Address, Phone, Email).
7.  Navigation buttons ("Next", "Previous", "Back to Cart") are present and functional on checkout pages.

---

### **Dev Notes**

*This story introduces the shopping cart and the initial step of the multi-step checkout process. It builds upon the product selection from Story 2.1.*

**State Management:**
*   **Cart State**: Implement a client-side cart state management solution. A React Context (`useContext`) is recommended for storing and managing cart items across components. This context should provide functions to add items, remove items, update quantities, and retrieve the current cart state.
*   **Checkout Form State**: Use `useState` hooks to manage the input values for billing and shipping details.

**Component Structure:**
*   Create a new page component at `apps/web/src/app/cart/page.tsx`.
*   Create a new page component at `apps/web/src/app/checkout/billing-shipping/page.tsx`.
*   Utilize the existing `Input` and `Button` components.

**Styling:**
*   Use Tailwind CSS for all styling. Ensure the cart summary has a clear, table-like layout.

**Navigation:**
*   Use the `useRouter` hook from `next/navigation` for navigating between pages.

---

### **Tasks / Subtasks**

*   [x] **Task 1: Implement Cart State Management** (AC: #3)
    *   [x] Create a React Context (`apps/web/src/lib/cart-context.tsx`) to manage cart items.
    *   [x] Define interfaces for cart items (e.g., `CartItem: { cylinder: CylinderOption, quantity: number, deliveryType: 'standard' | 'express', price: number }`).
    *   [x] Provide functions within the context to add items, update quantities, and calculate totals.

*   [x] **Task 2: Build Shopping Cart Page UI** (AC: #1, #2, #4)
    *   [x] Create the file `apps/web/src/app/cart/page.tsx`.
    *   [x] Implement the UI to display cart items in a table format.
    *   [x] Display total price, including delivery fee.
    *   [x] Add a "Proceed to Checkout" button.

*   [x] **Task 3: Build Billing & Shipping Page UI** (AC: #5, #6)
    *   [x] Create the directory `apps/web/src/app/checkout/billing-shipping`.
    *   [x] Create the file `apps/web/src/app/checkout/billing-shipping/page.tsx`.
    *   [x] Implement input fields for Name, Address, Phone, and Email.

*   [x] **Task 4: Implement Navigation** (AC: #7)
    *   [x] Add "Next", "Previous", and "Back to Cart" buttons to the checkout pages.
    *   [x] Implement navigation logic using `useRouter`.

*   [x] **Task 5: Write Unit Tests** (AC: #2, #6)
    *   [x] Create `apps/web/src/app/cart/page.test.tsx` and `apps/web/src/app/checkout/billing-shipping/page.test.tsx`.
    *   [x] Write unit tests for cart item display, total calculation, and form rendering.







---







### **File List**







*   **Created**: `apps/web/src/lib/cart-context.tsx`



*   **Modified**: `apps/web/src/app/layout.tsx`



*   **Created**: `apps/web/src/app/cart/page.tsx`



*   **Created**: `apps/web/src/app/checkout/billing-shipping/page.tsx`



*   **Modified**: `apps/web/src/app/order/page.tsx`



*   **Created**: `apps/web/src/app/cart/page.test.tsx`



*   **Created**: `apps/web/src/app/checkout/billing-shipping/page.test.tsx`







---







## QA Results







### Review Date: 2025-10-17







### Reviewed By: Quinn (Test Architect)







### Code Quality Assessment







The implementation of the cart state management, shopping cart UI, and billing/shipping UI is clean, well-structured, and adheres to the architectural guidelines. The use of React Context for cart management is appropriate.







### Refactoring Performed







-   **File**: `apps/web/src/app/order/page.tsx`



    -   **Change**: Replaced `objectFit="contain"` with `className="object-contain"` on the `Image` component.



    -   **Why**: To resolve a React warning about unrecognized DOM props and ensure correct styling via Tailwind CSS.



    -   **How**: Modified the `Image` component's props.



-   **File**: `apps/web/src/app/order/page.test.tsx`



    -   **Change**: Refactored price and total comparison logic.



    -   **Why**: To make tests more robust by extracting numeric values from displayed text, preventing brittle DOM element comparisons.



    -   **How**: Introduced `extractPrice` helper function and updated assertions to compare numeric values.



-   **File**: `apps/web/src/app/cart/page.test.tsx`



    -   **Change**: Refined the total amount assertion.



    -   **Why**: To correctly handle the split text content by querying for the 'Total:' text and then checking its sibling for the correct amount.



    -   **How**: Modified the `expect` statement to use `totalElement.nextElementSibling.toHaveTextContent`.







### Compliance Check







-   Coding Standards: ✓



-   Project Structure: ✓



-   Testing Strategy: ✓



-   All ACs Met: ✓







### Improvements Checklist







-   [x] `objectFit` prop warning resolved.



-   [x] Price and total comparison tests refactored for robustness.



-   [x] Cart page total amount assertion fixed.







### Security Review







N/A for this story.







### Performance Considerations







N/A for this story.







### Files Modified During Review







*   **Modified**: `apps/web/src/app/order/page.tsx`



*   **Modified**: `apps/web/src/app/order/page.test.tsx`



*   **Modified**: `apps/web/src/app/cart/page.test.tsx`







### Gate Status







Gate: PASS







### Recommended Status







✓ Ready for Done







---



## QA Results



### Review Date: 2025-10-17



### Reviewed By: Quinn (Test Architect)



### Code Quality Assessment



The implementation of the cart state management, shopping cart UI, and billing/shipping UI is clean, well-structured, and adheres to the architectural guidelines. The use of React Context for cart management is appropriate.



### Refactoring Performed



-   **File**: `apps/web/src/app/order/page.tsx`

    -   **Change**: Replaced `objectFit="contain"` with `className="object-contain"` on the `Image` component.

    -   **Why**: To resolve a React warning about unrecognized DOM props and ensure correct styling via Tailwind CSS.

    -   **How**: Modified the `Image` component's props.

-   **File**: `apps/web/src/app/order/page.test.tsx`

    -   **Change**: Refactored price and total comparison logic.

    -   **Why**: To make tests more robust by extracting numeric values from displayed text, preventing brittle DOM element comparisons.

    -   **How**: Introduced `extractPrice` helper function and updated assertions to compare numeric values.

-   **File**: `apps/web/src/app/cart/page.test.tsx`

    -   **Change**: Refined the total amount assertion.

    -   **Why**: To correctly handle the split text content by querying for the 'Total:' text and then checking its sibling for the correct amount.

    -   **How**: Modified the `expect` statement to use `totalElement.nextElementSibling.toHaveTextContent`.



### Compliance Check



-   Coding Standards: ✓

-   Project Structure: ✓

-   Testing Strategy: ✓

-   All ACs Met: ✓



### Improvements Checklist



-   [x] `objectFit` prop warning resolved.

-   [x] Price and total comparison tests refactored for robustness.

-   [x] Cart page total amount assertion fixed.



### Security Review



N/A for this story.



### Performance Considerations



N/A for this story.



### Files Modified During Review



*   **Modified**: `apps/web/src/app/order/page.tsx`

*   **Modified**: `apps/web/src/app/order/page.test.tsx`

*   **Modified**: `apps/web/src/app/cart/page.test.tsx`



### Gate Status



Gate: PASS



### Recommended Status



✓ Ready for Done
