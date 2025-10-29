### **Story 2.1: Implement Product Selection Page**

**Status:** `Done`

**Story:**
**As a** user,
**I want** to select a gas cylinder size and delivery option,
**so that** I can begin the ordering process.

**Acceptance Criteria:**
1.  A new page is created at the `/order` route.
2.  The page displays a dropdown menu for cylinder size with options from 3kg to 50kg.
3.  Selecting a cylinder size dynamically updates a displayed image of a gas cylinder with the selected size clearly visible.
4.  The price is dynamically calculated and displayed based on the selected size at a rate of ₦1,650 per kg.
5.  Users are prompted to choose between "Standard Delivery" (₦1,500) and "Express Delivery" (₦2,000) via radio buttons.
6.  Users can specify the quantity of cylinders to order using an input field.
7.  An "Add to Cart" button is present, which, when clicked, should store the selected product details (size, quantity, delivery type, calculated price) in a client-side state management solution (e.g., React Context or local storage).

---

### **Dev Notes**

*This story focuses on building the UI and logic for the product selection page. It will involve dynamic UI updates based on user input.*

**Component Structure:**
*   Create a new page component at `apps/web/src/app/order/page.tsx`.
*   Create a reusable `Select` component in `apps/web/src/components/ui/select.tsx` for the cylinder size dropdown.
*   Utilize the existing `Input` and `Button` components.

**State Management:**
*   Use `useState` hooks to manage the selected cylinder size, quantity, delivery option, and calculated price.
*   Consider using `useContext` or a similar pattern for a simple client-side cart state to store selected items when the "Add to Cart" button is clicked. This will be further developed in Story 2.2.

**Dynamic Content:**
*   **Cylinder Image**: For now, use placeholder images that visually represent different cylinder sizes. These can be stored in `apps/web/public/images/cylinders/`.
*   **Pricing**: Implement the calculation `price = selected_size_in_kg * 1650`.

**Styling:**
*   Use Tailwind CSS for all styling, ensuring a responsive and mobile-first design.

---

### **Tasks / Subtasks**

*   [x] **Task 1: Create Reusable Select Component** (AC: #2)
    *   [x] Create `apps/web/src/components/ui/select.tsx`.
    *   [x] Implement a basic `Select` component that accepts `options` and handles `onChange`.

*   [x] **Task 2: Build Product Selection Page UI** (AC: #1, #2, #3, #4, #5, #6, #7)
    *   [x] Create the file `apps/web/src/app/order/page.tsx`.
    *   [x] Implement the layout for the product selection page.
    *   [x] Display a placeholder image that changes based on the selected cylinder size.
    *   [x] Display the dynamically calculated price.
    *   [x] Implement radio buttons for Standard/Express delivery options.
    *   [x] Integrate an `Input` component for quantity selection.
    *   [x] Add an "Add to Cart" button.

*   [x] **Task 3: Implement Dynamic Logic** (AC: #3, #4, #5, #6, #7)
    *   [x] Implement state management for cylinder size, quantity, delivery option, and calculated price.
    *   [x] Update the displayed image and price dynamically when cylinder size changes.
    *   [x] Implement logic to store selected item details (size, quantity, delivery type, calculated price) in a client-side state when "Add to Cart" is clicked.

*   [x] **Task 4: Write Unit Tests** (AC: #7)
    *   [x] Create `apps/web/src/app/order/page.test.tsx`.
    *   [x] Write unit tests for the page component, covering dynamic price calculation, image updates, and state management for selections.



---



### **File List**



*   **Created**: `apps/web/src/components/ui/select.tsx`

*   **Created**: `apps/web/src/app/order/page.tsx`

*   **Created**: `apps/web/src/app/order/page.test.tsx`



---



## QA Results



### Review Date: 2025-10-17



### Reviewed By: Quinn (Test Architect)



### Code Quality Assessment



The implementation of the product selection page is clean, well-structured, and adheres to the architectural guidelines. The dynamic calculations and UI updates are correctly implemented.



### Refactoring Performed



-   **File**: `apps/web/src/app/order/page.tsx`

    -   **Change**: Replaced `objectFit="contain"` with `className="object-contain"` on the `Image` component.

    -   **Why**: To resolve a React warning about unrecognized DOM props and ensure correct styling via Tailwind CSS.

    -   **How**: Modified the `Image` component's props.

-   **File**: `apps/web/src/app/order/page.test.tsx`

    -   **Change**: Refactored price and total comparison logic.

    -   **Why**: To make tests more robust by extracting numeric values from displayed text, preventing brittle DOM element comparisons.

    -   **How**: Introduced `extractPrice` helper function and updated assertions to compare numeric values.



### Compliance Check



-   Coding Standards: ✓

-   Project Structure: ✓

-   Testing Strategy: ✓

-   All ACs Met: ✓



### Improvements Checklist



-   [x] `objectFit` prop warning resolved.

-   [x] Price and total comparison tests refactored for robustness.



### Security Review



N/A for this story.



### Performance Considerations



N/A for this story.



### Files Modified During Review



*   **Modified**: `apps/web/src/app/order/page.tsx`

*   **Modified**: `apps/web/src/app/order/page.test.tsx`



### Gate Status



Gate: PASS



### Recommended Status



✓ Ready for Done
