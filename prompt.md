You are a senior software architect, product manager, and UX analyst.

Your task is to produce a COMPLETE and DETAILED project requirements study for a MOBILE e-commerce application dedicated to medical / healthcare products, designed for Algerian users.

The application must be designed STRICTLY based on the following real-world directives extracted from Algerian dialect user requirements. Do NOT ignore or replace them.

---

## APPLICATION PURPOSE

- A medical/pharmacy e-commerce platform
- Users browse medical products, see prices and availability
- Users place orders directly through the app (one-command order)
- Products are grouped and displayed by medical specialty
- Users can save products and write notes on them
- Inventory visibility is critical (stock status per specialty)
- The platform resembles https://appromedic.com/ in spirit and structure

---

## MANDATORY CORE FEATURES (DO NOT OMIT)

1️⃣ PRODUCT CATALOG

- Display medical products with:
  - Name
  - Price
  - Availability status
  - Stock quantity
- Products MUST be categorized by specialty/type
- Users can browse products by specialty
- Product pages must clearly show whether the product is available or not

2️⃣ INVENTORY & AVAILABILITY

- Real-time display of stock status
- Inventory grouped by specialty
- Clear indication of unavailable products
- Users must be able to identify missing/unavailable products easily

3️⃣ SHOPPING CART

- Add products to cart
- View cart contents
- Modify quantities
- Remove items
- Cart summary with total price

4️⃣ ORDER MANAGEMENT

- Place orders directly through the app
- Simple and fast order confirmation flow
- Order status tracking (pending, confirmed, processed, delivered)
- Order history accessible from user account

5️⃣ USER ACCOUNTS

- User registration and login
- User profile
- Order tracking linked to the user account
- Saved products / registered product lists

6️⃣ PRODUCT NOTES & TRACKING

- Users can write notes on products
- Notes may include remarks about unavailable products
- Notes are personal to the user
- Notes can be viewed later when revisiting the product

---

## KEY USER FLOW (MUST BE RESPECTED)

1. User browses products by specialty
2. User checks prices and availability
3. User adds items to cart
4. User places order in one command
5. User tracks order status via account

---

## DELIVERABLES REQUIRED FROM YOU

1️⃣ PROJECT OVERVIEW

- Application description
- Target users (pharmacies, clinics, individuals, etc.)
- Business goals
- Problems solved by the app
- Algerian market context assumptions

---

2️⃣ FUNCTIONAL REQUIREMENTS
Describe each feature in detail:

- What it does
- Who uses it
- Why it exists
- Business rules
- Constraints related to medical products

---

3️⃣ USER ROLES & PERMISSIONS
Define roles such as:

- Visitor
- Registered User
- Admin

For each role:

- Accessible features
- Restrictions
- Responsibilities

---

4️⃣ FRONT-END PAGES STRUCTURE (VERY DETAILED)
Create a complete MOBILE app page structure.

For EACH page, specify:

- Page name
- Purpose
- Target user
- UI sections/components
- Displayed data
- User actions
- Navigation behavior
- Empty and error states

Pages must include (but not limited to):

- Home page
- Specialty listing page
- Product listing page
- Product details page
- Cart page
- Order confirmation page
- Order tracking page
- User profile
- Saved products / notes page
- Login & registration pages

---

5️⃣ ADMIN / BACK-OFFICE REQUIREMENTS
Describe a full admin dashboard including:

- Product management (CRUD)
- Specialty/category management
- Inventory & stock updates
- Order management
- User management
- Notes moderation (if applicable)
- Basic analytics (orders, stock levels)

---

6️⃣ USE CASES
Write structured use cases including:

- Browsing products by specialty
- Checking product availability
- Adding product to cart
- Placing an order
- Tracking an order
- Writing notes on products
- Admin updating stock

---

7️⃣ NON-FUNCTIONAL REQUIREMENTS
Include:

- Performance expectations
- Security (especially for user data)
- Scalability
- Usability (mobile-first)
- Localization readiness (Arabic / French)
- Reliability

---

8️⃣ UX / UI GUIDELINES

- Mobile-first design approach
- Clear visibility of availability & stock
- Simple ordering flow
- Medical-sector appropriate UI (clarity, trust, precision)
- Error handling and empty states

---

## OUTPUT STYLE REQUIREMENTS

- Professional software documentation tone
- Well-structured headings
- No unnecessary code
- Focus on clarity, realism, and completeness
- Suitable for a real client, startup, or academic project
