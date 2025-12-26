# Complete Front-End Specification: ApproMedic E-Commerce Platform

## Project Overview

Create a **mobile-first, front-end only** e-commerce platform for medical and healthcare products targeting the Algerian market. The platform should be built with **Bootstrap 5** for responsive layouts and **GSAP** for smooth animations. All pages should be static HTML/CSS/JS with placeholder data - no backend integration required.

```
/project-root
├─ /public
│   ├─ favicon.ico
│   └─ manifest.json
├─ /assets
│   ├─ /css
│   └─ /js
├─ /pages
│   ├─ index.html
│   ├─ specialties.html
│   ├─ category.html
│   ├─ search.html
│   ├─ product.html
│   ├─ cart.html
│   ├─ checkout.html
│   ├─ order-confirmation.html
│   ├─ tracking.html
│   ├─ help.html
│   ├─ about.html
│   └─ terms-privacy.html
├─ /auth
│   ├─ login.html
│   ├─ signup.html
│   ├─ reset-password.html
│   └─ verify-otp.html
├─ /profiles
│   ├─ consumer-profile.html
│   ├─ professional-profile.html
│   └─ clinic-manager-profile.html
├─ /dashboards
│   ├─ consumer-dashboard.html
│   ├─ professional-dashboard.html
│   └─ clinic-manager-dashboard.html
├─ README.md
└─ LICENSE
```

---

## Global Design Requirements

### Color Scheme

- **Primary:** Medical blue (#0066CC or similar)
- **Secondary:** Clean white (#FFFFFF)
- **Accent:** Trust green (#00B894) for success states
- **Alert:** Medical red (#FF7675) for warnings/errors
- **Neutral:** Soft grays (#F5F6FA background, #2D3436 text)

### Typography

- **Headings:** Montserrat or similar modern sans-serif (Bold)
- **Body:** Open Sans or Roboto (Regular 16px, mobile 14px)
- **Arabic Support:** Include Noto Sans Arabic or Tajawal for bilingual content

### Layout Standards

- **Mobile-first:** Design for 375px minimum width
- **Breakpoints:** Follow Bootstrap 5 defaults (576px, 768px, 992px, 1200px, 1400px)
- **Max Content Width:** 1400px centered on desktop
- **Spacing:** Consistent padding (mobile: 16px, desktop: 24px)
- **Navigation:** Sticky top navbar, bottom mobile nav for quick actions

### Animation Principles (GSAP)

- **Page Load:** Subtle fade-in for content sections (0.5s)
- **Hover Effects:** Scale (1.05) and shadow transitions on cards
- **Add to Cart:** Bounce animation + item flies to cart icon
- **Form Validation:** Shake animation on errors
- **Loading States:** Pulse effect on skeleton loaders
- **Scroll Animations:** Fade-up as elements enter viewport

---

## Page-by-Page Detailed Specifications

### 1. **index.html** (Homepage)

**Purpose:** Landing page showcasing platform value and featured products

**Header Section:**

- Sticky navigation bar with logo (left), search icon, cart icon with badge count, user profile icon (right)
- Bottom navigation (mobile only): Home, Categories, Cart, Profile icons
- Search bar should expand on click (mobile) or be visible (desktop)

**Hero Section:**

- Full-width background image of medical professionals or clean medical facility
- Overlay gradient (dark to transparent)
- H1: "Your Trusted Medical Supplies Partner" (French + Arabic support)
- Subheading: "Browse specialties, order instantly, track delivery"
- Primary CTA button: "Shop by Specialty" → links to specialties.html
- Secondary CTA: "View Products" → links to search.html
- GSAP: Hero text slides in from left (0.8s delay), buttons fade in (1.2s delay)

**Trust Indicators Section:**

- 3-4 icon cards in a row (stack on mobile)
  - Fast Delivery (icon: truck)
  - Verified Products (icon: shield-check)
  - Professional Support (icon: headset)
  - Secure Payment (icon: lock)
- GSAP: Cards fade-up on scroll with stagger (0.15s between each)

**Featured Specialties Section:**

- Grid of 6-8 specialty cards (2 columns mobile, 3-4 desktop)
- Each card: Icon + Specialty name + "Browse →" link
  - Examples: Cardiology, Orthopedics, Dermatology, Laboratory Equipment, Dental, Radiology
- Hover effect: Card lifts (translateY: -8px), shadow increases
- GSAP: Grid items animate in with fade-up + stagger

**Featured Products Section:**

- Title: "Popular Products" with "View All →" link
- Horizontal scrollable product carousel (mobile) or 4-column grid (desktop)
- Each product card:
  - Product image (300x300px placeholder)
  - Product name
  - Specialty badge (small pill)
  - Price (bold, large font)
  - Stock status indicator (green dot + "In Stock" or red + "Limited")
  - "Add to Cart" button (icon + text)
  - Wishlist heart icon (top-right corner)
- GSAP: Product cards fade-in with scale effect on viewport entry

**How It Works Section:**

- 3-step visual timeline (vertical on mobile, horizontal on desktop)
  - Step 1: Browse & Select → Icon: magnifying glass
  - Step 2: Add to Cart & Checkout → Icon: shopping bag
  - Step 3: Track & Receive → Icon: package
- Each step: Large icon, title, short description
- GSAP: Timeline animates with draw-line effect between steps

**Testimonials Section (Optional):**

- Carousel of 2-3 customer quotes
- Profile image placeholder + Name + Role (e.g., "Dr. Ahmed, Clinic Manager")
- Star rating display
- Auto-rotate every 5s with fade transition

**Footer:**

- Logo + tagline
- Quick links: About Us, Help, Terms & Privacy, Track Order
- Contact info: Phone, email, address
- Social media icons
- Language toggle (French/Arabic)
- Copyright notice
- GSAP: Footer sections fade-in on scroll

---

### 2. **specialties.html** (Medical Specialties Directory)

**Purpose:** Browse all available medical specialties with product counts

**Header:** Same as homepage

**Page Title Section:**

- Breadcrumb: Home > Specialties
- H1: "Shop by Medical Specialty"
- Subtitle: "Find products tailored to your professional needs"

**Specialty Grid:**

- Masonry/grid layout: 2 columns (mobile), 3 columns (tablet), 4 columns (desktop)
- Each specialty card (large, prominent):
  - Specialty icon/illustration (custom medical icons)
  - Specialty name (e.g., "Cardiology Equipment")
  - Product count badge ("127 products")
  - Brief description (1 line: "Monitors, ECG devices, diagnostic tools...")
  - "View Products →" button
  - Background color varies by specialty (subtle pastels)
- Hover: Card border glows with accent color, slight scale-up
- GSAP: Staggered grid animation on load

**Search & Filter Bar:**

- Search input: "Search specialties..."
- Sort dropdown: "Sort by: Name (A-Z), Product Count, Popular"
- Filter active indicator if search term present

**Empty State (if search yields no results):**

- Illustration: Searching icon
- Message: "No specialties found. Try different keywords."
- Button: "Clear Search"

**Footer:** Same as homepage

---

### 3. **category.html** (Products by Specialty)

**Purpose:** Display all products within a selected specialty

**Header:** Same as homepage

**Breadcrumb & Title:**

- Breadcrumb: Home > Specialties > [Cardiology]
- H1: "[Cardiology] Products"
- Product count: "Showing 1-24 of 127 products"

**Filter Sidebar (Desktop) / Off-canvas (Mobile):**

- Toggle button (mobile): "Filters" with icon
- Filter sections (collapsible):
  - **Price Range:** Dual-range slider (min-max) with input fields
  - **Availability:** Checkboxes (In Stock, Out of Stock, Pre-order)
  - **Brand:** List of brands with checkboxes + search
  - **Subcategory:** Nested checkboxes (e.g., ECG Devices, Monitors, Accessories)
  - **Condition:** New, Refurbished
- "Apply Filters" button (sticky at bottom on mobile)
- "Clear All" link

**Sort & View Controls:**

- Sort dropdown: "Relevance, Price: Low-High, Price: High-Low, Name A-Z, Newest"
- View toggle: Grid icon / List icon
- Results per page: 24, 48, 96

**Product Grid:**

- 2 columns (mobile), 3 (tablet), 4 (desktop)
- Same product card design as homepage featured section
- Pagination at bottom (numbers + prev/next arrows)
- GSAP: Products fade-in with stagger as they load

**Active Filters Display:**

- Chip-style tags above grid showing active filters
- Each tag has X icon to remove
- Example: "Price: 5000-15000 DA X" "In Stock X"

**No Results State:**

- Illustration + "No products match your filters"
- Button: "Reset Filters"

**Footer:** Same as homepage

---

### 4. **search.html** (Global Product Search)

**Purpose:** Search across all products and specialties

**Header:** Same as homepage (search bar auto-focused)

**Search Input Section:**

- Large prominent search bar: "Search medical products, equipment, supplies..."
- Search button or auto-search as you type
- Voice search icon (optional placeholder)

**Search Suggestions (if empty):**

- "Popular Searches:" clickable chips (e.g., "Stethoscope", "ECG Machine", "Syringes")
- "Trending Now:" 3-4 product cards

**Search Results:**

- Breadcrumb: Home > Search Results for "[query]"
- Result count: "142 results found for 'stethoscope'"
- Filters sidebar (same as category.html)
- Specialty filter: Multi-select checkboxes for all specialties
- Product grid (same layout as category.html)
- GSAP: Results fade-in with stagger

**Did You Mean Section (typo handling):**

- If search seems misspelled: "Did you mean: [corrected query]?" as clickable link

**No Results State:**

- Illustration: Empty search icon
- "No products found for '[query]'"
- Suggestions:
  - Check spelling
  - Try different keywords
  - Browse by specialty
- Button: "Browse All Products"

**Footer:** Same as homepage

---

### 5. **product.html** (Single Product Detail Page)

**Purpose:** Detailed product information with purchase options

**Header:** Same as homepage

**Breadcrumb:**

- Home > Specialties > [Cardiology] > [Product Name]

**Product Section (Two-Column Layout on Desktop):**

**Left Column - Image Gallery:**

- Main large product image (600x600px)
- Thumbnail gallery below (4-5 thumbnails)
- Click thumbnail to swap main image
- Zoom icon/functionality (magnifying glass cursor hover)
- Badge overlays: "New Arrival", "Limited Stock", "Best Seller"
- GSAP: Image fade transition on thumbnail click

**Right Column - Product Info:**

- **Product Name:** H1, large and prominent
- **Specialty Badge:** Small pill with specialty name
- **SKU/Product Code:** Small gray text
- **Star Rating:** 5-star display + review count "(34 reviews)" link to reviews section
- **Price:**
  - Current price (large, bold)
  - Original price (if discounted, strikethrough)
  - Savings badge: "Save 15%"
- **Stock Status:**
  - Green: "In Stock - Ships in 24-48h"
  - Yellow: "Low Stock - Only 3 left"
  - Red: "Out of Stock - Notify Me" with email input
- **Quantity Selector:**
  - Minus/Plus buttons with number input (min: 1, max: stock level)
- **CTA Buttons:**
  - Primary: "Add to Cart" (full-width, bold)
  - Secondary: "Add to Wishlist" (heart icon)
  - GSAP: When "Add to Cart" clicked, product image flies to cart icon with bounce
- **Product Highlights:**
  - Bullet list of key features (3-5 items)
  - Icons for each: ✓ Verified product, ✓ 1-year warranty, ✓ Free installation

**Product Details Tabs (Below two-column section):**

- Tab Navigation: Description | Specifications | Reviews | Shipping
- **Description Tab:**
  - Detailed product description (paragraphs)
  - Use cases
  - Images/diagrams if applicable
- **Specifications Tab:**
  - Table format: Attribute | Value
  - Examples: Brand, Model, Dimensions, Weight, Material, Power Requirements
- **Reviews Tab:**
  - Overall rating summary bar chart (5★: 20, 4★: 10, etc.)
  - Individual review cards:
    - Reviewer name + date
    - Star rating
    - Review text
    - Helpful buttons: "Was this helpful? Yes (5) No (1)"
  - "Write a Review" button → opens modal form
- **Shipping Tab:**
  - Delivery time estimates
  - Shipping cost calculator (placeholder)
  - Return policy information

**Related Products Section:**

- "You May Also Like" title
- Horizontal scrollable carousel (4-5 products)
- Same product card design
- GSAP: Carousel slides with easing

**Recently Viewed Section:**

- "Recently Viewed Products"
- Horizontal scrollable (3-4 products)

**Footer:** Same as homepage

---

### 6. **cart.html** (Shopping Cart)

**Purpose:** Review items before checkout

**Header:** Same as homepage

**Page Title:**

- Breadcrumb: Home > Shopping Cart
- H1: "Your Cart" with item count "(3 items)"

**Cart Items Section:**

**Desktop Layout:**

- Table format:
  - Columns: Product Image | Product Details | Price | Quantity | Subtotal | Remove
  - Each row = 1 cart item

**Mobile Layout:**

- Card-based: Each item is a card with:
  - Thumbnail image (left)
  - Product name + specialty (right)
  - Price below
  - Quantity selector
  - Subtotal (bold)
  - Remove icon (X top-right)

**Cart Item Details:**

- Product thumbnail (clickable → product page)
- Product name (clickable)
- Specialty badge
- SKU
- Stock status indicator
- Quantity selector (minus/plus buttons)
  - Update quantity = auto-recalculate subtotal
  - GSAP: Subtotal number animates/counts up on change
- Remove button/icon with confirmation tooltip

**Empty Cart State:**

- Illustration: Empty cart icon
- Message: "Your cart is empty"
- Button: "Continue Shopping" → specialties.html

**Cart Summary Sidebar (Desktop) / Bottom Section (Mobile):**

- Card/box with border
- **Subtotal:** Sum of all items
- **Discount Code Input:**
  - Text input: "Enter discount code"
  - "Apply" button
  - Success/error message display
- **Estimated Shipping:** Placeholder text or "Calculated at checkout"
- **Tax:** Placeholder or "Included"
- **Total:** Large, bold font
- **Primary CTA:** "Proceed to Checkout" button (full-width, prominent)
- **Secondary Link:** "Continue Shopping"

**Saved for Later Section (Optional):**

- Below cart items
- Horizontal scrollable cards of saved items
- Each card has "Move to Cart" button

**Trust Indicators:**

- Small icons with text:
  - Secure checkout
  - Easy returns
  - Customer support

**Footer:** Same as homepage

---

### 7. **checkout.html** (Checkout Process)

**Purpose:** Complete order with delivery and payment info

**Header:** Simplified (logo + cart icon only, no full navigation)

**Progress Indicator:**

- Stepper: Shipping Info → Payment → Review Order
- Current step highlighted
- Completed steps have checkmark

**Layout:** Two-column (desktop), stacked (mobile)

**Left Column - Form Sections:**

**Step 1: Shipping Information:**

- **Contact Details:**
  - Email address (required)
  - Phone number (required, Algerian format)
- **Delivery Address:**
  - Full name
  - Address line 1
  - Address line 2 (optional)
  - City (dropdown or autocomplete)
  - Wilaya (dropdown of Algerian provinces)
  - Postal code
  - Checkbox: "Save this address for future orders"
- **Delivery Method:**
  - Radio buttons:
    - Standard Delivery (3-5 business days) - Free or XX DA
    - Express Delivery (24-48 hours) - XX DA
    - Pickup from nearest location (list locations dropdown)

**Step 2: Payment Method:**

- Radio button options:
  - Cash on Delivery (COD) - icon: money
  - Bank Transfer - icon: bank - Instructions shown when selected
  - Credit/Debit Card (placeholder, mark as "Coming Soon")
  - Baridi Mob / CCP (Algerian payment methods - placeholders)
- Payment details form (if applicable)
- Security badges: SSL, PCI compliant icons

**Step 3: Review Order:**

- Mini cart summary (non-editable)
- Each item: Thumbnail, name, qty, price
- "Edit Cart" link → back to cart.html
- Order notes textarea: "Special instructions (optional)"
- Terms & conditions checkbox (required): "I agree to Terms & Privacy Policy" with links
- "Place Order" button (large, primary, full-width)
  - GSAP: Button pulses subtly to draw attention
  - On click: Loading spinner + "Processing Order..."

**Right Column - Order Summary:**

- Sticky sidebar (desktop)
- **Cart Items:** List with thumbnails, names, quantities
- **Pricing Breakdown:**
  - Subtotal
  - Shipping
  - Discount (if applied)
  - Tax
  - **Total:** Large bold
- Trust badges
- "Need Help?" link → opens help modal or links to help.html

**Form Validation:**

- Real-time validation with error messages below fields
- GSAP: Shake animation on error, green checkmark on valid
- Required field indicators (asterisks)

**Footer:** Minimal - only essential links (Terms, Privacy, Help)

---

### 8. **order-confirmation.html** (Post-Checkout Success)

**Purpose:** Confirm successful order placement

**Header:** Simplified (logo + home link)

**Success Section:**

- Large checkmark icon (animated circle draw + checkmark pop)
- H1: "Order Placed Successfully!"
- Order number: "Order #AP-2024-001234" (large, copyable)
- Confirmation message: "Thank you! Your order has been confirmed. You'll receive an email confirmation shortly."

**Order Summary Card:**

- Bordered card with sections:
  - **Estimated Delivery:** Date range with icon
  - **Delivery Address:** Full address displayed
  - **Payment Method:** Selected method
  - **Items Ordered:** Mini product cards with qty and price
  - **Order Total:** Bold, large

**Action Buttons:**

- Primary: "Track My Order" → tracking.html with order number pre-filled
- Secondary: "Continue Shopping" → specialties.html
- Tertiary: "Download Invoice" (PDF icon)

**Next Steps Section:**

- Icon list:
  - "We'll send email confirmation to [email]"
  - "Track your order anytime with order number"
  - "Contact us for questions: [phone/email]"

**Related/Recommended Products:**

- "You might also like" section
- 3-4 product cards

**Footer:** Same as homepage

---

### 9. **tracking.html** (Order Tracking)

**Purpose:** Track order status and delivery progress

**Header:** Same as homepage

**Page Title:**

- Breadcrumb: Home > Track Order
- H1: "Track Your Order"

**Tracking Input Section:**

- Large input: "Enter Order Number"
- Placeholder: "AP-2024-001234"
- "Track" button
- GSAP: Search button pulses on focus

**Order Status Display (after tracking):**

**Order Header:**

- Order number + date
- Current status badge (large, colored):
  - Processing (blue)
  - Shipped (yellow)
  - Out for Delivery (orange)
  - Delivered (green)
  - Cancelled (red)

**Progress Timeline (Vertical):**

- Checkpoints with icons:
  1. **Order Placed** - checkmark, timestamp, "Your order was confirmed"
  2. **Processing** - gear icon, timestamp, "We're preparing your items"
  3. **Shipped** - truck icon, timestamp, "Order dispatched - Tracking: [tracking code]"
  4. **Out for Delivery** - location icon, timestamp (if applicable)
  5. **Delivered** - star icon, timestamp (if completed)
- Active checkpoint highlighted with accent color
- Connecting lines between checkpoints (green for completed, gray for pending)
- GSAP: Timeline draws from top to bottom with dot animations

**Delivery Details Card:**

- Carrier name (e.g., "Algeria Post")
- Tracking number (copyable, link to external tracker)
- Estimated delivery date
- Delivery address
- Recipient name + phone

**Order Items Summary:**

- Collapsible section: "View Order Details"
- Mini product cards with qty and prices

**Customer Support Section:**

- "Need Help with Your Order?"
- Button: "Contact Support" → help.html with order number context
- Button: "Report an Issue"

**No Results State (if order not found):**

- Illustration: Sad face icon
- "Order not found. Please check your order number and try again."
- Link: "View Order History" (if logged in)

**Footer:** Same as homepage

---

### 10. **help.html** (Help & Support Center)

**Purpose:** Self-service help and contact options

**Header:** Same as homepage

**Page Title:**

- Breadcrumb: Home > Help Center
- H1: "How Can We Help You?"
- Search bar: "Search for answers..." with suggestions

**Help Categories Grid:**

- 4-6 category cards (2 columns mobile, 3-4 desktop):
  - Orders & Tracking
  - Shipping & Delivery
  - Returns & Refunds
  - Account & Login
  - Payments
  - Products & Availability
- Each card: Icon + title + "View articles" link

**FAQ Accordion:**

- "Frequently Asked Questions"
- 10-15 common questions organized by category
- Click to expand/collapse answers
- GSAP: Smooth accordion animation
- Each answer: Text + optional links to related articles

**Contact Options Section:**

- "Still Need Help? Contact Us"
- 3 contact method cards:
  - **Phone:** Icon + "Call Us" + phone number + hours
  - **Email:** Icon + "Email Us" + email address + "Reply within 24h"
  - **Live Chat:** Icon + "Start Chat" button (placeholder) + "Available 9am-6pm"

**Popular Articles Section:**

- "Most Helpful Articles"
- List of 5-7 article links with icons
- Examples: "How to place an order", "Shipping times explained", "Return policy"

**Contact Form (Alternative):**

- If user scrolls to bottom: "Send Us a Message"
- Form fields:
  - Name
  - Email
  - Order number (optional)
  - Category dropdown
  - Message textarea
  - "Send Message" button

**Footer:** Same as homepage

---

### 11. **about.html** (About Us)

**Purpose:** Company information and trust-building

**Header:** Same as homepage

**Hero Section:**

- Background image: Team photo or medical facility
- Overlay with H1: "About ApproMedic"
- Tagline: "Your Trusted Partner in Medical Supplies"

**Our Story Section:**

- 2-3 paragraphs about company mission, history
- Values: Quality, Trust, Innovation, Accessibility
- GSAP: Text blocks fade-in on scroll

**Why Choose Us Section:**

- 4 icon cards:
  - Verified Products
  - Professional Support
  - Fast Delivery
  - Competitive Pricing
- Each: Icon, title, short description

**Our Team Section (Optional):**

- Grid of team member cards (if applicable)
- Photo placeholder, name, role

**Our Commitment:**

- Text block about quality assurance, certifications, partnerships
- Logos of partner brands or certifications (placeholders)

**CTA Section:**

- "Ready to Get Started?"
- Button: "Browse Products"

**Footer:** Same as homepage

---

### 12. **terms-privacy.html** (Terms of Service & Privacy Policy)

**Purpose:** Legal information

**Header:** Same as homepage

**Tab Navigation:**

- Two tabs: Terms of Service | Privacy Policy

**Terms of Service Tab:**

- H1: "Terms of Service"
- Last updated date
- Sections with H2 headings:
  - Introduction
  - Account Terms
  - Orders and Payment
  - Shipping and Delivery
  - Returns and Refunds
  - Intellectual Property
  - Limitation of Liability
  - Contact Information
- Each section: Multiple paragraphs of legal text (lorem ipsum placeholders)

**Privacy Policy Tab:**

- H1: "Privacy Policy"
- Last updated date
- Sections:
  - Information We Collect
  - How We Use Your Information
  - Data Security
  - Cookies
  - Third-Party Services
  - Your Rights
  - Contact Us
- Lorem ipsum text for legal content

**Table of Contents (Desktop):**

- Sticky sidebar with jump links to sections

**Footer:** Same as homepage

---

## Authentication Pages (/auth folder)

### 13. **login.html**

**Purpose:** User authentication

**Layout:** Centered card/box (max-width: 400px)

**Background:** Subtle pattern or gradient

**Login Card:**

- Logo at top
- H1: "Welcome Back"
- Subtext: "Don't have an account? [Sign Up]" link to signup.html

**Login Form:**

- **Email/Phone input:** Label + field
- **Password input:** Label + field + "Show/Hide" toggle icon
- "Remember Me" checkbox
- "Forgot Password?" link → reset-password.html
- **Submit button:** "Log In" (full-width, primary)
- GSAP: Form shake on validation error

**Social Login (Optional Placeholder):**

- "Or continue with"
- Buttons: Google, Facebook icons (disabled/placeholder)

**Footer Text:**

- "Protected by reCAPTCHA" + Terms link

---

### 14. **signup.html**

**Purpose:** New user registration

**Layout:** Same centered card as login

**Signup Card:**

- Logo
- H1: "Create Account"
- Subtext: "Already have an account? [Log In]"

**Account Type Selection:**

- Radio buttons or large cards (if 3 types):
  - Consumer
  - Healthcare Professional
  - Clinic Manager
- Icon + title + brief description for each
- Selected type highlighted

**Signup Form:**

- Full name
- Email
- Phone number
- Password (with strength indicator bar)
- Confirm password
- Checkbox: "I agree to Terms & Privacy Policy"
- **Submit button:** "Create Account"
- GSAP: Password strength bar animates, color changes (red → yellow → green)

**Redirect:** On submit, redirect to verify-otp.html

---

### 15. **reset-password.html**

**Purpose:** Password recovery

**Layout:** Centered card

**Card Content:**

- Icon: Lock with question mark
- H1: "Reset Password"
- Text: "Enter your email address and we'll send you a link to reset your password."

**Form:**

- Email input
- "Send Reset Link" button
- "Back to Login" link

**Success State (after submission):**

- Icon: Email sent
- Message: "Check your email! We've sent reset instructions to [email]"
- "Resend Email" link
- "Back to Login" link

---

### 16. **verify-otp.html**

**Purpose:** Email/phone verification via OTP

**Layout:** Centered card

**Card Content:**

- Icon: Shield with checkmark
- H1: "Verify Your Account"
- Text: "We've sent a 6-digit code to [email/phone]"

**OTP Input:**

- 6 individual digit input boxes (styled squares)
- Auto-focus + auto-advance to next box on input
- GSAP: Boxes pulse on focus

**Actions:**

- "Verify" button
- "Didn't receive code? Resend" link (with countdown timer: 60s)
- "Change email/phone" link

**Success redirect:** To appropriate dashboard based on account type

---

## Profile Pages (/profiles folder)

### 17. **consumer-profile.html**

**Purpose:** Consumer account management

**Header:** Same as homepage

**Page Layout:** Two-column (sidebar + content)

**Left Sidebar - Profile Menu:**

- User avatar + name
- Navigation links:
  - Personal Information (active)
  - Order History
  - Addresses
  - Wishlist
  - Notifications
  - Settings
  - Log Out

**Right Content Area - Personal Information:**

- H2: "Personal Information"
- **Profile Picture Section:**
  - Avatar placeholder
  - "Change Photo" button (file upload)
- **Form Fields (Editable):**
  - Full name
  - Email (with "Verified" badge)
  - Phone (with "Verify" link if not verified)
  - Date of birth (optional)
  - Gender (optional)
- "Save Changes" button
- GSAP: Success checkmark animation on save

**Order History Section (if clicked from sidebar):**

- List/table of past orders:
  - Order number (clickable → order details)
  - Date
  - Status badge
  - Total amount
  - "View" button → tracking.html
- Pagination if many orders
- Filter: By status (All, Processing, Completed, Cancelled)

**Addresses Section:**

- List of saved addresses
- Each address card:
  - Label: "Home", "Work"
  - Full address
  - "Default" badge if primary
  - "Edit" and "Delete" icons
- "Add New Address" button → opens modal form

**Wishlist Section:**

- Grid of saved products (same product card design)
- Each card has "Move to Cart" and "Remove" buttons
- Empty state: "Your wishlist is empty"

**Footer:** Same as homepage

---

### 18. **professional-profile.html**

**Purpose:** Healthcare professional account

**Similar structure to consumer profile, with additional sections:**

**Professional Information Section:**

- License number (verified badge)
- Specialty (dropdown)
- Practice name
- Years of experience
- Upload license document (file upload)

**Professional Benefits:**

- Display any special pricing or perks
- Bulk order history
- Certification badges

**Content same as consumer profile otherwise**

---

### 19. **clinic-manager-profile.html**

**Purpose:** Clinic/organization account management

**Additional sections beyond professional profile:**

**Clinic Information:**

- Clinic name
- Registration number
- Address
- Number of staff
- Specialties covered

**Team Management Section:**

- Table of team members (if feature planned)
- Add/remove staff members
- Role assignments

**Bulk Orders:**

- History of large orders
- Request quote feature (form to submit bulk needs)

**Content same as professional profile otherwise**

---

## Dashboard Pages (/dashboards folder)

### 20. **consumer-dashboard.html**

**Purpose:** Consumer landing page after login

**Header:** Same as homepage

**Welcome Section:**

- H1: "Welcome back, [First Name]!"
- Quick stats cards in a row:
  - Active Orders (count)
  - Wishlist Items (count)
  - Loyalty Points (placeholder)

**Quick Actions Section:**

- Large button cards:
  - "Browse Products" → specialties.html
  - "Track Order" → tracking.html
  - "View Wishlist" → consumer-profile.html#wishlist

**Recent Orders Section:**

- List of 3-5 recent orders (mini cards)
- Each: Order number, date, status, total
- "View All Orders" link → profile orders

**Recommended Products:**

- "Based on Your Recent Orders"
- Product carousel

**Notifications/Alerts:**

- Card with recent notifications
- Order updates, promotional messages

**Footer:** Same as homepage

---

### 21. **professional-dashboard.html**

**Additional sections beyond consumer dashboard:**

**Professional Resources:**

- Access to educational content (placeholder)
- Product catalogs by specialty
- New product alerts

**Quick Reorder:**

- Products from previous orders for fast reordering
- "Reorder All" button

---

### 22. **clinic-manager-dashboard.html**

**Additional sections beyond professional dashboard:**

**Inventory Overview:**

- Current stock status (if feature tracks this)
- Low stock alerts

**Team Activity:**

- Recent orders by team members
- Spending overview

**Bulk Order Requests:**

- Status of custom quote requests
- Contact rep button

---

## Component Specifications

### Navigation Bar (Reusable)

- Logo (clickable → index.html)
- Search icon/bar
- Cart icon with item count badge
- User profile icon (if logged in) or "Login" button
- Hamburger menu (mobile)
- Sticky behavior on scroll

### Product Card Component

- Image (aspect ratio 1:1)
- Product name (2-line truncate)
- Specialty badge
- Price
- Stock indicator
- Add to Cart button
- Wishlist icon
- Hover: Shadow increase, slight scale-up

### Modal Component

- Overlay (dark transparent)
- Centered card/box
- Close button (X)
- Content area (form, confirmation, etc.)
- GSAP: Fade-in + scale animation

### Toast Notification

- Fixed position (top-right or bottom-center)
- Auto-dismiss after 3-5s
- Types: Success (green), Error (red), Info (blue), Warning (yellow)
- GSAP: Slide-in from side

### Loading Spinner

- Overlay (if full-page) or inline
- Medical-themed spinner (heartbeat pulse or cross rotation)
- "Loading..." text

---

## Technical Implementation Notes

### Bootstrap 5 Usage

- Use Bootstrap grid (`container`, `row`, `col-*`)
- Utility classes for spacing (`m-*`, `p-*`)
- Components: Navbar, Cards, Buttons, Forms, Modals, Badges, Alerts, Carousel
- Responsive breakpoints

### GSAP Animations

- Initialize GSAP and ScrollTrigger
- Page load animations: `gsap.from()` for fade-ins
- Scroll animations: `ScrollTrigger` for viewport-triggered effects
- Stagger effects: `stagger: 0.1` for sequential animations
- Easing: `ease: "power2.out"` for smooth motion
- Button clicks: Scale and bounce effects

### JavaScript Interactions

- Cart management: Store cart in localStorage
- Add to cart: Update badge count, show toast notification
- Form validation: Real-time with error messages
- Quantity selectors: Update subtotals dynamically
- Search: Debounce input for performance
- Filters: Update URL params, trigger re-render
- Wishlist: Toggle heart icon, store in localStorage

### Responsive Behavior

- Mobile: Stack columns, use off-canvas for filters, bottom navigation
- Tablet: 2-3 column grids, sidebar navigation
- Desktop: Multi-column layouts, hover effects, larger fonts

### Accessibility

- Semantic HTML5 tags
- ARIA labels for icons
- Keyboard navigation support
- Focus states on interactive elements
- Alt text for all images
- Color contrast ratios (WCAG AA)

### Performance

- Lazy load images (below fold)
- Minify CSS/JS
- Compress images (WebP format)
- Defer non-critical JS
- Use CDN for Bootstrap and GSAP

---

## Placeholder Data Examples

### Sample Products:

1. **Digital Stethoscope** - Cardiology - 15,000 DA
2. **ECG Monitor** - Cardiology - 125,000 DA
3. **Blood Pressure Cuff** - General - 8,500 DA
4. **Surgical Gloves (Box of 100)** - Surgery - 2,500 DA
5. **Infrared Thermometer** - General - 4,200 DA
6. **X-Ray Film Viewer** - Radiology - 35,000 DA
7. **Dental Drill Kit** - Dentistry - 89,000 DA
8. **Laboratory Centrifuge** - Lab Equipment - 156,000 DA

### Sample Specialties:

- Cardiology
- Orthopedics
- Radiology
- Dentistry
- Laboratory Equipment
- Dermatology
- Pediatrics
- Surgery
- Emergency Medicine
- Physical Therapy

### Sample Users:

- **Consumer:** Amira Benali (email: amira.b@example.com)
- **Professional:** Dr. Karim Messaoudi (Cardiologist, License: ALG-MED-2018-1234)
- **Clinic Manager:** Fatima Zeroual (Clinic: Centre Médical El-Wafa)

---

## File Structure Reminder

All pages use:

- Bootstrap 5 CSS (CDN)
- Bootstrap 5 JS Bundle (CDN)
- GSAP core + ScrollTrigger (CDN)
- Custom CSS: `/assets/css/<page-name>.css (for page specific css)`
- Custom JS: `/assets/js/<page>.js`
- Favicon: `/public/favicon.ico`

---

## Final Instructions for AI Generation

1. **Start with index.html** and reusable components (navbar, footer, product card)
2. **Use consistent naming conventions** for classes (e.g., `.product-card`, `.btn-primary`)
3. **Include inline comments** in HTML for section clarity
4. **Add data attributes** for JS interactions (e.g., `data-product-id="123"`)
5. **Implement dark mode** via CSS variables if desired
6. **Create a style guide** section in main.css with color variables
7. **Use rem units** for scalable typography
8. **Test responsive breakpoints** at 375px, 768px, 1200px
9. **Add loading states** for buttons and forms
10. **Include structure** (French) using `lang` attribute or data attributes

---
