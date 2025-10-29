# GazHub Mobile Application Product Requirements Document (PRD)

### **1. Goals and Background Context**

#### **1.1. Goals**

*   Develop a user-friendly mobile application for ordering and tracking cooking gas cylinder refills.
*   Provide a clean, intuitive, and efficient user experience for GazHub customers.
*   Implement a complete end-to-end user flow, including user registration, product selection, dynamic pricing, a multi-step checkout process, and multiple payment options.
*   Enable real-time order tracking using Traccar's open-source technology to display driver locations on a map.

#### **1.2. Background Context**

The goal of this project is to create the "GazHub" mobile application, a dedicated platform for streamlining the process of ordering cooking gas refills. The application will provide a seamless digital experience, from selecting a cylinder size and delivery option to making a payment and tracking the order in real-time. By leveraging the Traccar open-source GPS tracking platform, the app will offer transparency and peace of mind to customers awaiting their delivery.

---

### **2. Requirements**

#### **2.1. Functional Requirements**

*   **FR1: User Management**
    *   **FR1.1**: Users MUST be able to register with their name, email, phone number, and password.
    *   **FR1.2**: Registered users MUST be able to log in.
    *   **FR1.3**: Users MUST be able to reset a forgotten password.

*   **FR2: Product & Ordering**
    *   **FR2.1**: Users MUST be able to select a cylinder size from a dropdown menu (3kg to 50kg).
    *   **FR2.2**: The application MUST display a dynamic image corresponding to the selected cylinder size.
    *   **FR2.3**: The price MUST be dynamically calculated based on the selected size at a rate of ₦1,650 per kg.
    *   **FR2.4**: Users MUST be prompted to choose between "Standard Delivery" (₦1,500) and "Express Delivery" (₦2,000).
    *   **FR2.5**: Users MUST be able to specify the quantity of cylinders to order.

*   **FR3: Checkout Process**
    *   **FR3.1**: The application MUST have a multi-step checkout process including: Login, Billing & Shipping, Order Info, and Payment Info.
    *   **FR3.2**: The cart MUST display a summary of the order including product, price, quantity, and subtotal.
    *   **FR3.3**: The "Order Info" step MUST show a final summary with product details (including cylinder size), subtotal, shipping fee, and the final total.
    *   **FR3.4**: Users MUST be able to select a payment method via radio buttons (Direct Bank Transfer or Cash Payments).
    *   **FR3.5**: Users MUST agree to the terms and conditions before placing an order.
    *   **FR3.6**: A prominent "PLACE ORDER" button MUST be the final action to complete the order.

*   **FR4: Order Confirmation & Tracking**
    *   **FR4.1**: Upon successful order placement, an "Order Received" page MUST be displayed with a thank you message and order summary (Order #, Date, Email, Total, Payment Method).
    *   **FR4.2**: For "Direct Bank Transfer" orders, bank account details MUST be displayed on the confirmation page.
    *   **FR4.3**: Users MUST be able to track their order's status in real-time using their unique order confirmation number.
    *   **FR4.4**: The app MUST display the following order statuses: "Driver on the way to pick up," "Cylinder at gas branch," "Cylinder on the way back," and "Delivered."
    *   **FR4.5**: The real-time tracking feature MUST display the driver's live location on a map using Traccar technology.

#### **2.2. Non-Functional Requirements**

*   **NFR1**: The application MUST be a responsive mobile web application, providing a seamless experience on all mobile devices.
*   **NFR2**: The application MUST use the Traccar Server v6.10.0 REST API for all tracking and device data.
*   **NFR3**: All Leaflet map components MUST be loaded using dynamic imports (`ssr: false`) to prevent server-side rendering errors in the Next.js application.
*   **NFR4**: The Traccar API client MUST use `application/x-www-form-urlencoded` for authentication requests.

---

### **3. User Interface Design Goals**

*   **Overall UX Vision**: A clean, intuitive, and efficient user experience that makes ordering and tracking gas refills as simple as possible.
*   **Key Interaction Paradigms**: The app will use standard mobile e-commerce patterns, including a multi-step checkout flow, clear navigation, and a real-time map interface for tracking.
*   **Core Screens and Views**:
    *   Login / Registration Screen
    *   Product Selection Page (Cylinder size, delivery options)
    *   Shopping Cart
    *   Multi-Step Checkout (Billing, Shipping, Order Info, Payment)
    *   Order Confirmation Page
    *   Real-Time Order Tracking Map
*   **Accessibility**: WCAG AA
*   **Branding**: No specific branding guidelines provided. The focus is on a clean and modern UI.
*   **Target Device and Platforms**: Web Responsive (Mobile-First)

---

### **4. Technical Assumptions**

#### **4.1. Repository Structure**

*   **Repository Structure**: Monorepo

#### **4.2. Service Architecture**

*   **Service Architecture**: The application will be a monolith, with the Next.js frontend communicating directly with the Traccar backend.

#### **4.3. Testing Requirements**

*   **Testing Requirements**: The project will use the Jest framework for unit and integration tests.

#### **4.4. Additional Technical Assumptions and Requests**

*   **Frontend Framework**: Next.js 15.5.4 with React 19.1.0
*   **UI Library**: Tailwind CSS v4
*   **Mapping**: Leaflet 1.9.4 with React-Leaflet v5.0.0
*   **State Management**: Standard React hooks (`useState`, `useEffect`, `useCallback`).
*   **API Communication**: A custom-built Traccar API client is required.
*   **Type Safety**: TypeScript with a shared types package.
*   **Database**: The application will use Traccar's built-in H2 database via the Traccar API. No direct database connection from the frontend is permitted.
*   **Traccar Server Version**: The application must be compatible with Traccar Server v6.10.0.
*   **SSR Issue Mitigation**: All Leaflet components MUST be loaded using dynamic imports with `ssr: false` to prevent "window is not defined" errors.
*   **Authentication Fix**: The Traccar API client MUST use the `application/x-www-form-urlencoded` content type for login requests.
*   **Icon Path Fix**: Leaflet marker icon paths must be properly configured for Next.js.

---

### **5. Epic and Story Structure**

#### **Epic 1: Foundation & User Onboarding**

*   **Epic Goal**: To establish the foundational Next.js application, set up the core project structure, and implement user registration and login functionality.

#### **Stories:**

*   **Story 1.1: Greenfield Project Setup**
    *   **As a** developer, **I want** a new Next.js project initialized with the specified technology stack, **so that** I have a clean foundation to begin development.
    *   **Acceptance Criteria**:
        1.  A new Next.js 15.5.4 application is created.
        2.  TypeScript, Tailwind CSS v4, and Jest are installed and configured.
        3.  The project structure includes `apps/web` and `packages/shared-types` workspaces.
        4.  A basic "Hello World" page is visible when running the development server.

*   **Story 1.2: Implement Traccar API Client**
    *   **As a** developer, **I want** a robust, well-tested API client for the Traccar API, **so that** I can reliably handle authentication and data fetching.
    *   **Acceptance Criteria**:
        1.  The client can authenticate against the Traccar API using the `application/x-www-form-urlencoded` content type.
        2.  The client includes methods for user registration and login.
        3.  The client is unit-tested with Jest.

*   **Story 1.3: Implement User Registration & Login UI**
    *   **As a** user, **I want** to be able to register for a new account and log in to the application, **so that** I can access my profile and place orders.
    *   **Acceptance Criteria**:
        1.  A registration page with fields for name, email, phone, and password exists.
        2.  A login page with fields for email and password exists.
        3.  Users can successfully register and log in using the Traccar API client.
        4.  Basic form validation is implemented on both pages.

---

#### **Epic 2: Core Ordering Workflow**

*   **Epic Goal**: To implement the complete product selection and checkout process, from choosing a cylinder size to placing a final order.

#### **Stories:**

*   **Story 2.1: Implement Product Selection Page**
    *   **As a** user, **I want** to select a gas cylinder size and delivery option, **so that** I can begin the ordering process.
    *   **Acceptance Criteria**:
        1.  A page displays a dropdown for cylinder size (3kg-50kg).
        2.  Selecting a size dynamically updates the displayed image and price (at ₦1,650/kg).
        3.  Users are prompted to choose between Standard (₦1,500) and Express (₦2,000) delivery.
        4.  Users can specify a quantity.
        5.  An "Add to Cart" button is present.

*   **Story 2.2: Implement Shopping Cart & Initial Checkout**
    *   **As a** user, **I want** to review my order in a shopping cart and begin the checkout process, **so that** I can verify my selection and provide my details.
    *   **Acceptance Criteria**:
        1.  A cart page displays the selected items in a table with Product, Price, Quantity, and Subtotal.
        2.  The checkout flow begins with a "Billing & Shipping" step to capture customer details.
        3.  Navigation buttons ("Next", "Previous", "Back to Cart") are functional.

*   **Story 2.3: Implement Final Order Review & Payment**
    *   **As a** user, **I want** to review my full order and select a payment method, **so that** I can complete my purchase.
    *   **Acceptance Criteria**:
        1.  An "Order Info" step displays the final summary including subtotal, shipping, and total.
        2.  A "Payment Info" step allows users to select "Direct Bank Transfer" or "Cash Payments".
        3.  Users must accept the terms and conditions.
        4.  The "PLACE ORDER" button successfully submits the order.

*   **Story 2.4: Implement Order Confirmation Page**
    *   **As a** user, **I want** to receive a confirmation after placing my order, **so that** I know my order was successful and how to proceed with payment.
    *   **Acceptance Criteria**:
        1.  An "Order Received" page is displayed after a successful order.
        2.  The page shows a thank you message and a summary including Order Number, Date, Email, and Total.
        3.  For "Direct Bank Transfer" orders, bank details are displayed on this page.

---

#### **Epic 3: Order Tracking & Fulfillment**

*   **Epic Goal**: To implement the real-time order tracking map using Traccar, display order status updates, and provide users with a complete post-order experience.

#### **Stories:**

*   **Story 3.1: Implement Order Status Display**
    *   **As a** user, **I want** to view the current status of my order, **so that** I know what stage of the fulfillment process it is in.
    *   **Acceptance Criteria**:
        1.  An order details page displays the unique order number.
        2.  The page shows the current status of the order.
        3.  The status updates correctly through the key stages: "Driver on the way to pick up," "Cylinder at gas branch," "Cylinder on the way back," and "Delivered."

*   **Story 3.2: Implement Real-Time Map Tracking**
    *   **As a** user, **I want** to see my delivery driver's location on a live map, **so that** I can accurately track my delivery.
    *   **Acceptance Criteria**:
        1.  The order details page includes a Leaflet map.
        2.  The map displays a marker representing the driver's current location.
        3.  The marker's position updates in near real-time by polling the Traccar API.
        4.  The map component is loaded dynamically to prevent SSR issues.
        5.  Leaflet marker icons are correctly configured and displayed.