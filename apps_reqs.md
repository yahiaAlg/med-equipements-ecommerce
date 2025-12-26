## 📋 PROJECT OVERVIEW

### Application Description

A comprehensive mobile e-commerce platform dedicated to medical and healthcare products for the Algerian market. The application serves as a digital pharmaceutical marketplace connecting healthcare professionals, medical facilities, and individuals with verified medical product suppliers.

### Target Users

- **Primary Users:**
  - Pharmacies and pharmacy owners
  - Private clinics and medical centers
  - Hospitals and healthcare facilities
  - Individual healthcare practitioners (doctors, nurses)
- **Secondary Users:**
  - Individual consumers purchasing OTC products
  - Medical equipment procurement officers
  - Healthcare facility administrators

### Business Goals

1. **Market Accessibility:** Provide 24/7 access to medical products with real-time inventory visibility
2. **Supply Chain Efficiency:** Streamline ordering processes reducing procurement time from days to minutes
3. **Inventory Transparency:** Eliminate uncertainty around product availability and stock levels
4. **Specialty-Based Organization:** Enable users to quickly find products relevant to their medical field
5. **Market Intelligence:** Track product demand and availability patterns across specialties
6. **Digital Transformation:** Modernize traditional medical supply procurement in Algeria

### Problems Solved

- **Stock Visibility Crisis:** Medical facilities often call multiple suppliers to check availability
- **Time-Consuming Procurement:** Traditional ordering involves phone calls, faxes, and manual paperwork
- **Specialty Fragmentation:** Difficulty finding specialized products across different medical fields
- **Inventory Planning:** Lack of historical data makes it hard to predict and plan inventory needs
- **Price Transparency:** Inconsistent pricing information across different suppliers
- **Order Tracking Gaps:** No visibility into order status after placement

### Algerian Market Context

**Market Characteristics:**

- Mixed French/Arabic language preference requiring bilingual support
- Mobile-first user base with high smartphone penetration (75%+)
- Limited e-commerce infrastructure for B2B medical supplies
- Cash-on-delivery remains dominant payment method
- Regional distribution challenges across 48 wilayat
- Strong personal relationships in business transactions
- Regulatory environment requiring pharmacy licensing verification

**Key Considerations:**

- Internet connectivity varies by region (urban vs rural)
- Traditional procurement habits need gradual digital transition
- Trust in online transactions requires verification mechanisms
- Local currency (DZD) pricing with no foreign exchange
- Delivery logistics concentrated in major cities
- Regulatory compliance with Algerian pharmaceutical laws

---

## 🏗️ FOLDER STRUCTURE

```
medcare-ecommerce-mobile/
├── index.html                     # Landing/Marketing page
├── login.html                     # Authentication page
├── register.html                  # User registration page
├── home.html                      # Main app home after login
├── specialties.html               # Medical specialty listing
├── specialty-products.html        # Products by specialty
├── product-detail.html            # Individual product page
├── search-results.html            # Product search results
├── cart.html                      # Shopping cart page
├── checkout.html                  # Order checkout page
├── order-confirmation.html        # Order success page
├── orders.html                    # Order history & tracking
├── order-detail.html              # Single order details
├── saved-products.html            # Saved/favorite products
├── product-notes.html             # User notes on products
├── profile.html                   # User account & settings
├── notifications.html             # Notification center
│
├── admin/
│   ├── admin-login.html          # Admin authentication
│   ├── admin-dashboard.html      # Admin main dashboard
│   ├── products-management.html  # Product CRUD
│   ├── inventory-management.html # Stock updates
│   ├── orders-management.html    # Order processing
│   ├── users-management.html     # User accounts
│   ├── specialties-management.html # Category management
│   ├── analytics.html            # Business analytics
│   └── reports.html              # Generated reports
│
├── css/
│   ├── variables.css             # Colors, medical theme
│   ├── reset.css                 # Browser normalization
│   ├── typography.css            # Medical-appropriate fonts
│   ├── components.css            # Reusable components
│   ├── animations.css            # Subtle transitions
│   ├── landing.css               # Marketing page styles
│   ├── home.css                  # Home page specific
│   ├── products.css              # Product listing styles
│   ├── cart.css                  # Cart page styles
│   ├── admin.css                 # Admin interface styles
│   └── responsive.css            # Mobile-first breakpoints
│
├── js/
│   ├── auth.js                   # Authentication logic
│   ├── home.js                   # Home page interactions
│   ├── products.js               # Product browsing logic
│   ├── cart.js                   # Cart management
│   ├── checkout.js               # Order placement
│   ├── orders.js                 # Order tracking
│   ├── notes.js                  # Product notes feature
│   ├── search.js                 # Search functionality
│   ├── favorites.js              # Saved products
│   ├── notifications.js          # Push notifications
│   ├── admin.js                  # Admin operations
│   ├── utils.js                  # Helper functions
│   └── api.js                    # Backend API calls
│
├── assets/
│   ├── icons/                    # Medical & UI icons
│   ├── specialty-icons/          # Specialty illustrations
│   ├── product-placeholders/     # Product image placeholders
│   └── logos/                    # Brand assets
│
└── data/
    ├── specialties.json          # Medical specialties
    ├── products-sample.json      # Sample product data
    ├── inventory-status.json     # Stock level codes
    └── order-statuses.json       # Order status definitions
```

---

## 📱 DETAILED PAGE BREAKDOWN

### 1. index.html - Landing/Marketing Page

**Purpose:** Attract and convert visitors into registered users

**Target Audience:**

- Pharmacy owners researching digital solutions
- Medical facility procurement officers
- Healthcare professionals exploring online ordering

**Key Sections:**

```
┌─────────────────────────────────────────┐
│ Navigation Bar                          │
│ [Logo] [Features] [Pricing] [Login]    │
├─────────────────────────────────────────┤
│                                         │
│ Hero Section                            │
│ ┌─────────────────────────────────┐   │
│ │   [Medical Icon Illustration]   │   │
│ │                                 │   │
│ │ "Commandez vos produits        │   │
│ │  médicaux en un clic"          │   │
│ │                                 │   │
│ │ Real-time inventory visibility  │   │
│ │ 5000+ medical products          │   │
│ │ Same-day delivery in major cities│  │
│ │                                 │   │
│ │ [Créer un compte] [En savoir plus]│ │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Problem Statement                       │
│ "Still calling 10 suppliers to check   │
│  if a product is in stock?"            │
│                                         │
│ ┌────────┐ ┌────────┐ ┌────────┐      │
│ │   ❌   │ │   ❌   │ │   ❌   │      │
│ │ Wasted │ │  No    │ │ Manual │      │
│ │  Time  │ │Visibility│ │ Orders │      │
│ └────────┘ └────────┘ └────────┘      │
├─────────────────────────────────────────┤
│ How It Works                            │
│                                         │
│ ┌──────┐    ┌──────┐    ┌──────┐      │
│ │  1️⃣  │ ➜  │  2️⃣  │ ➜  │  3️⃣  │      │
│ │Browse│    │ Check│    │ Order│      │
│ │by    │    │Stock │    │in 1  │      │
│ │Field │    │Live  │    │Click │      │
│ └──────┘    └──────┘    └──────┘      │
│                                         │
├─────────────────────────────────────────┤
│ Features Grid                           │
│ ┌─────────────┐ ┌─────────────┐       │
│ │ 🏥 Organized │ │ 📊 Live     │       │
│ │ by Specialty│ │ Inventory   │       │
│ │             │ │             │       │
│ │ Cardiology, │ │ See exactly │       │
│ │ Orthopedics,│ │ what's in   │       │
│ │ Pediatrics..│ │ stock now   │       │
│ └─────────────┘ └─────────────┘       │
│                                         │
│ ┌─────────────┐ ┌─────────────┐       │
│ │ 🚚 Fast     │ │ 📝 Order    │       │
│ │ Delivery    │ │ Tracking    │       │
│ │             │ │             │       │
│ │ Same-day in │ │ Real-time   │       │
│ │ Algiers,    │ │ status      │       │
│ │ Oran, Annaba│ │ updates     │       │
│ └─────────────┘ └─────────────┘       │
│                                         │
├─────────────────────────────────────────┤
│ Specialty Preview                       │
│ "Browse by your medical field"         │
│                                         │
│ [Cardio] [Ortho] [Pediatric] [+20]    │
│                                         │
├─────────────────────────────────────────┤
│ Trust Indicators                        │
│ ✓ Licensed pharmaceutical suppliers    │
│ ✓ Verified product authenticity        │
│ ✓ Secure transactions                  │
│ ✓ 500+ active healthcare facilities    │
│                                         │
├─────────────────────────────────────────┤
│ Testimonials                            │
│ ┌─────────────────────────────────┐   │
│ │ "Reduced ordering time from 2   │   │
│ │  hours to 10 minutes"           │   │
│ │  - Dr. Amira, Pharmacie Centrale│   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ CTA Section                             │
│ "Join 500+ medical facilities"         │
│ [Commencer maintenant →]               │
│                                         │
├─────────────────────────────────────────┤
│ Footer                                  │
│ [About] [Contact] [Terms] [Privacy]    │
│ Support: +213 XXX XXX XXX              │
│ Email: support@medcare-dz.com          │
└─────────────────────────────────────────┘
```

**Visual Elements:**

- Clean, medical-professional color scheme (blues, whites, subtle greens)
- High-quality medical iconography
- Subtle animations on scroll (fade-in, slide-up)
- Trust badges and certification logos
- Responsive image grids

**Interactions:**

- Smooth scroll navigation to sections
- Hover effects on feature cards (lift + shadow)
- Specialty preview carousel (horizontal scroll)
- Animated counter for user statistics
- CTA button pulse animation
- Mobile hamburger menu

**Mobile Considerations:**

- Stacked layout for mobile
- Touch-friendly button sizes (min 44px)
- Simplified navigation menu
- Click-to-call phone number
- Reduced animations for performance

---

### 2. register.html - User Registration

**Purpose:** Collect user information and create verified accounts

**Target Users:** New pharmacy owners, clinic administrators, healthcare professionals

**Form Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back to Login]                       │
│                                         │
│         Créer votre compte              │
│     [Medical Cross Illustration]        │
│                                         │
├─────────────────────────────────────────┤
│ Registration Progress: ● ○ ○            │
│ Step 1 of 3: Basic Information         │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ Type de compte *                │   │
│ │ ○ Pharmacie                     │   │
│ │ ○ Clinique/Hôpital             │   │
│ │ ○ Professionnel de santé       │   │
│ │ ○ Particulier                   │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Nom complet *                          │
│ ┌─────────────────────────────────┐   │
│ │ [Text input]                    │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Email *                                 │
│ ┌─────────────────────────────────┐   │
│ │ [Email input]                   │   │
│ │ ✓ Format valide                 │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Numéro de téléphone *                  │
│ ┌────────────────────────────────┐    │
│ │ +213 │ [Number input]          │    │
│ └────────────────────────────────┘    │
│                                         │
│ Mot de passe *                         │
│ ┌─────────────────────────────────┐   │
│ │ [Password input]          [👁]  │   │
│ └─────────────────────────────────┘   │
│ Force: ▓▓▓▒▒ Moyen                    │
│                                         │
│ Confirmer mot de passe *               │
│ ┌─────────────────────────────────┐   │
│ │ [Password input]          [👁]  │   │
│ │ ✓ Les mots de passe correspondent│  │
│ └─────────────────────────────────┘   │
│                                         │
│ [Continuer →]                          │
│                                         │
│ Déjà inscrit? [Se connecter]          │
└─────────────────────────────────────────┘
```

**Step 2: Professional Information** (if applicable)

```
┌─────────────────────────────────────────┐
│ Registration Progress: ● ● ○            │
│ Step 2 of 3: Professional Information   │
│                                         │
│ Nom de l'établissement *               │
│ ┌─────────────────────────────────┐   │
│ │ [Text input]                    │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Wilaya *                                │
│ ┌─────────────────────────────────┐   │
│ │ [Dropdown: 48 wilayat]         ▼│   │
│ └─────────────────────────────────┘   │
│                                         │
│ Commune *                               │
│ ┌─────────────────────────────────┐   │
│ │ [Dropdown: Based on wilaya]    ▼│   │
│ └─────────────────────────────────┘   │
│                                         │
│ Adresse complète *                     │
│ ┌─────────────────────────────────┐   │
│ │ [Textarea]                      │   │
│ │                                 │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Numéro d'agrément (si pharmacie) *     │
│ ┌─────────────────────────────────┐   │
│ │ [Text input]                    │   │
│ │ ℹ Requis pour validation        │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Spécialités médicales d'intérêt       │
│ ┌─────────────────────────────────┐   │
│ │ [Multi-select dropdown]        ▼│   │
│ │ ✓ Cardiologie                   │   │
│ │ ✓ Orthopédie                    │   │
│ │ ☐ Pédiatrie                     │   │
│ │ ☐ Dermatologie...               │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [← Retour]  [Continuer →]             │
└─────────────────────────────────────────┘
```

**Step 3: Verification & Terms**

```
┌─────────────────────────────────────────┐
│ Registration Progress: ● ● ●            │
│ Step 3 of 3: Verification              │
│                                         │
│ Vérification du compte                 │
│                                         │
│ Un code de vérification a été envoyé à:│
│ +213 XXX XXX 789                        │
│                                         │
│ Code de vérification *                 │
│ ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐ │
│ │ 1 │ │ 2 │ │ 3 │ │ 4 │ │ 5 │ │ 6 │ │
│ └───┘ └───┘ └───┘ └───┘ └───┘ └───┘ │
│                                         │
│ [Renvoyer le code] (00:45)             │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ ☐ J'accepte les [Conditions           │
│   générales d'utilisation]             │
│                                         │
│ ☐ J'accepte la [Politique de          │
│   confidentialité]                     │
│                                         │
│ ☐ Je souhaite recevoir les             │
│   actualités et promotions             │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ [← Retour]  [Créer mon compte]        │
│                                         │
└─────────────────────────────────────────┘
```

**Success State:**

```
┌─────────────────────────────────────────┐
│                                         │
│         [✓ Success Animation]           │
│                                         │
│     Compte créé avec succès!           │
│                                         │
│ Votre compte est en cours de           │
│ vérification. Vous recevrez un email   │
│ sous 24-48h.                           │
│                                         │
│ En attendant, vous pouvez explorer     │
│ le catalogue.                           │
│                                         │
│ [Accéder à l'application →]            │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Progress indicator at top showing current step
- Step-by-step wizard interface
- Inline validation with green checkmarks/red errors
- Password strength meter with color coding
- Clear error messages in French/Arabic
- Verification code with auto-focus on next input

**Interactions:**

- Real-time email format validation
- Password strength calculation
- Phone number formatting (+213 prefix)
- Wilaya selection populates commune dropdown
- SMS verification code auto-detection
- Multi-select specialty tags
- Terms acceptance required to proceed

**Validation Rules:**

- All required fields marked with \*
- Email format validation
- Phone number: 10 digits after +213
- Password: Min 8 chars, 1 uppercase, 1 number, 1 special
- Professional license verification for pharmacies
- Address minimum 10 characters

**Business Logic:**

- Account status: "Pending Verification"
- Pharmacy accounts require manual approval
- Individual accounts auto-approved
- Welcome email sent after registration
- SMS verification code expires in 10 minutes

---

### 3. login.html - User Authentication

**Purpose:** Secure user login to access account and ordering features

**Form Layout:**

```
┌─────────────────────────────────────────┐
│                                         │
│         [App Logo]                      │
│         MedCare DZ                      │
│                                         │
│    [Medical Stethoscope Illustration]   │
│                                         │
│         Connexion                       │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ Email ou numéro de téléphone *         │
│ ┌─────────────────────────────────┐   │
│ │ [Input]                         │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Mot de passe *                         │
│ ┌─────────────────────────────────┐   │
│ │ [Password input]          [👁]  │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ☐ Se souvenir de moi                   │
│                                         │
│ [Se connecter]                         │
│                                         │
│ [Mot de passe oublié?]                 │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│ Pas encore de compte?                  │
│ [Créer un compte →]                    │
│                                         │
├─────────────────────────────────────────┤
│ Besoin d'aide?                         │
│ ☎ +213 XXX XXX XXX                     │
│ ✉ support@medcare-dz.com               │
└─────────────────────────────────────────┘
```

**Error States:**

```
┌─────────────────────────────────────────┐
│ Email ou numéro de téléphone *         │
│ ┌─────────────────────────────────┐   │
│ │ user@example.com                │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Mot de passe *                         │
│ ┌─────────────────────────────────┐   │
│ │ ••••••••                        │   │
│ └─────────────────────────────────┘   │
│ ⚠ Email ou mot de passe incorrect     │
│                                         │
│ [Se connecter]                         │
└─────────────────────────────────────────┘
```

**Forgot Password Flow:**

```
┌─────────────────────────────────────────┐
│ [← Retour à la connexion]               │
│                                         │
│    Réinitialisation du mot de passe    │
│                                         │
│ Entrez votre email ou numéro de        │
│ téléphone pour recevoir un lien de     │
│ réinitialisation.                      │
│                                         │
│ Email ou téléphone *                    │
│ ┌─────────────────────────────────┐   │
│ │ [Input]                         │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Envoyer le lien]                      │
│                                         │
└─────────────────────────────────────────┘
```

**Success:**

```
┌─────────────────────────────────────────┐
│         [✓ Email Icon]                  │
│                                         │
│    Email envoyé!                       │
│                                         │
│ Vérifiez votre boîte email pour le    │
│ lien de réinitialisation.              │
│                                         │
│ [Retour à la connexion]                │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Centered card layout
- Medical-themed illustration above form
- Clean input fields with icons
- Password visibility toggle
- Remember me checkbox styled
- Primary action button prominent

**Interactions:**

- Form validation on submit
- Loading spinner during authentication
- Error shake animation on failed login
- Success checkmark animation
- Auto-redirect to home.html on success
- "Remember me" stores session token

**Security Features:**

- Password masked by default
- Rate limiting after 5 failed attempts
- Session timeout after 30 minutes of inactivity
- Secure token storage
- HTTPS required

**Business Logic:**

- Check if account is verified before allowing login
- Redirect pending accounts to verification notice
- Track last login timestamp
- Log login attempts for security
- Support login via email OR phone number

---

### 4. home.html - Main Application Home

**Purpose:** Central hub for navigation and quick access to key features

**Target Users:** All authenticated users

**Layout:**

```
┌─────────────────────────────────────────┐
│ Header (Fixed)                          │
│ ┌──────┐                 [🔔] [👤]     │
│ │ Logo │ [🔍 Rechercher...]           │
│ └──────┘                                │
├─────────────────────────────────────────┤
│                                         │
│ Welcome Banner                          │
│ ┌─────────────────────────────────┐   │
│ │ Bonjour, Dr. Amina             │   │
│ │ Pharmacie Centrale - Alger      │   │
│ │                                 │   │
│ │ [Commande rapide →]             │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Quick Actions                           │
│ ┌────────┐ ┌────────┐ ┌────────┐      │
│ │   🏥   │ │   🛒   │ │   📦   │      │
│ │Browse  │ │  Cart  │ │Orders  │      │
│ │Products│ │  (3)   │ │        │      │
│ └────────┘ └────────┘ └────────┘      │
│                                         │
│ ┌────────┐ ┌────────┐ ┌────────┐      │
│ │   ⭐   │ │   📝   │ │   📊   │      │
│ │ Saved  │ │ Notes  │ │ Reports│      │
│ │ (12)   │ │ (5)    │ │        │      │
│ └────────┘ └────────┘ └────────┘      │
│                                         │
├─────────────────────────────────────────┤
│ Browse by Specialty                     │
│ ┌─────────────────────────────────┐   │
│ │ [View All Specialties →]        │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌──────────┐ ┌──────────┐             │
│ │    ❤️    │ │    🦴    │             │
│ │Cardio-   │ │Orthopédie│             │
│ │ logie    │ │          │             │
│ │245 items │ │189 items │             │
│ └──────────┘ └──────────┘             │
│                                         │
│ ┌──────────┐ ┌──────────┐             │
│ │    👶    │ │    🧠    │             │
│ │Pédiatrie │ │Neurologie│             │
│ │312 items │ │167 items │             │
│ └──────────┘ └──────────┘             │
│                                         │
│ [Horizontal scroll for more...]        │
│                                         │
├─────────────────────────────────────────┤
│ Recent Orders                           │
│ ┌─────────────────────────────────┐   │
│ │ Order #MC-2024-1234            │   │
│ │ 15 Dec 2024 • 12 items         │   │
│ │ Status: 🚚 En livraison         │   │
│ │ [Voir détails →]                │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ Order #MC-2024-1233            │   │
│ │ 12 Dec 2024 • 8 items          │   │
│ │ Status: ✅ Livrée               │   │
│ │ [Voir détails →]                │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Voir tous les commandes →]            │
│                                         │
├─────────────────────────────────────────┤
│ Low Stock Alerts (For saved products)   │
│ ⚠ 3 produits sauvegardés sont en      │
│   rupture de stock                     │
│ [Voir les produits →]                  │
│                                         │
├─────────────────────────────────────────┤
│ Promotions / Announcements              │
│ ┌─────────────────────────────────┐   │
│ │ 🎉 Promotion spéciale           │   │
│ │ -15% sur tous les équipements   │   │
│ │ de protection                    │   │
│ │ [En savoir plus →]              │   │
│ └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
│ Bottom Navigation (Fixed)               │
│ [🏠 Home] [🔍 Search] [🛒 Cart]       │
│ [⭐ Saved] [👤 Profile]                │
└─────────────────────────────────────────┘
```

**Visual Elements:**

- Card-based layout with subtle shadows
- Specialty cards with icon + item count
- Status badges with color coding
  - Green: Delivered
  - Blue: In transit
  - Orange: Processing
  - Red: Issue
- Counter badges on cart and saved items
- Alert banners for important notifications

**Interactions:**

- Pull-to-refresh gesture
- Tap specialty card → Navigate to specialty-products.html
- Tap order card → Navigate to order-detail.html
- Search bar auto-complete suggestions
- Notification bell shows unread count
- Profile icon opens dropdown menu
- Bottom navigation highlight current page
- Horizontal scroll for specialties
- Swipe gestures for card navigation

**Dynamic Content Loading:**

- Load user's recent orders (last 3)
- Display cart item count
- Show saved products count
- Check for low stock on saved items
- Load active promotions
- Fetch specialty list with item counts

**Empty States:**

```
┌─────────────────────────────────────────┐
│ Recent Orders                           │
│                                         │
│      [📦 Empty Box Icon]                │
│                                         │
│  Aucune commande récente                │
│                                         │
│  Commencez à parcourir nos produits     │
│  et passez votre première commande!     │
│                                         │
│  [Explorer les produits →]              │
│                                         │
└─────────────────────────────────────────┘
```

**Performance Considerations:**

- Lazy load specialty images
- Cache specialty list locally
- Paginate orders (show 3, load more)
- Optimize icon SVGs
- Preload critical above-fold content

---

### 5. specialties.html - Medical Specialty Listing

**Purpose:** Display all medical specialties for browsing organization

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Spécialités médicales  [🔍]  │
├─────────────────────────────────────────┤
│                                         │
│ Search Specialties                      │
│ ┌─────────────────────────────────┐   │
│ │ 🔍 [Search input...]            │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Filter Options                          │
│ [Tous] [Favoris] [Récents]             │
│                                         │
├─────────────────────────────────────────┤
│ Specialty Grid                          │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │  ❤️  Cardiologie               │   │
│ │                                 │   │
│ │  245 produits disponibles       │   │
│ │  89% en stock                   │   │
│ │                                 │   │
│ │  [Parcourir →]                  │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │  🦴  Orthopédie                 │   │
│ │                                 │   │
│ │  189 produits disponibles       │   │
│ │  92% en stock                   │   │
│ │                                 │   │
│ │  [Parcourir →]                  │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │  👶  Pédiatrie                  │   │
│ │                                 │   │
│ │  312 produits disponibles       │   │
│ │  94% en stock                   │   │
│ │                                 │   │
│ │  [Parcourir →]                  │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │  🧠  Neurologie                 │   │
│ │                                 │   │
│ │  167 produits disponibles       │   │
│ │  88% en stock                   │   │
│ │                                 │   │
│ │  [Parcourir →]                  │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Load More...]                         │
│                                         │
└─────────────────────────────────────────┘
│ Bottom Navigation                       │
│ [🏠 Home] [🔍 Search] [🛒 Cart]       │
│ [⭐ Saved] [👤 Profile]                │
└─────────────────────────────────────────┘
```

**Complete Specialty List:**

1. **❤️ Cardiologie** (Cardiology)
2. **🦴 Orthopédie** (Orthopedics)
3. **👶 Pédiatrie** (Pediatrics)
4. **🧠 Neurologie** (Neurology)
5. **👁️ Ophtalmologie** (Ophthalmology)
6. **🦷 Dentisterie** (Dentistry)
7. **🩺 Médecine Générale** (General Medicine)
8. **💉 Anesthésiologie** (Anesthesiology)
9. **🔬 Laboratoire** (Laboratory)
10. **🏥 Urgences** (Emergency Medicine)
11. **🤰 Gynécologie-Obstétrique** (OB-GYN)
12. **🫁 Pneumologie** (Pulmonology)
13. **🦠 Infectiologie** (Infectious Disease)
14. **🩸 Hématologie** (Hematology)
15. **💊 Oncologie** (Oncology)
16. **🧬 Génétique** (Genetics)
17. **🦵 Chirurgie Générale** (General Surgery)
18. **🌡️ Endocrinologie** (Endocrinology)
19. **🧪 Immunologie** (Immunology)
20. **🏃 Médecine du Sport** (Sports Medicine)

**Visual Design:**

- Large, touch-friendly specialty cards
- Medical icon for each specialty
- Stock availability percentage with visual indicator
- Product count badge
- Color-coded stock levels:
  - Green: >80% in stock
  - Yellow: 50-80% in stock
  - Red: <50% in stock

**Interactions:**

- Search filters list in real-time
- Filter tabs: All / Favorites / Recent
- Tap card to navigate to specialty-products.html
- Long-press to mark as favorite
- Pull-to-refresh to update counts
- Infinite scroll or "Load More" button
- Sort options: Alphabetical, Most products, Best stock

**Data Display:**

- Product count per specialty
- Real-time stock percentage
- Last updated timestamp
- Favorite indicator (star icon)

**Empty State (Search):**

```
┌─────────────────────────────────────────┐
│      [🔍 Magnifying Glass Icon]         │
│                                         │
│  Aucun résultat trouvé                 │
│                                         │
│  Essayez une autre recherche           │
│                                         │
└─────────────────────────────────────────┘
```

---

### 6. specialty-products.html - Products by Specialty

**Purpose:** Display all products within a selected medical specialty

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Cardiologie           [🔍]    │
├─────────────────────────────────────────┤
│ 245 produits • 89% en stock             │
│                                         │
├─────────────────────────────────────────┤
│ Search & Filters                        │
│ ┌─────────────────────────────────┐   │
│ │ 🔍 Rechercher dans Cardiologie  │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Tous] [En stock] [Rupture] [Promo]   │
│                                         │
│ Sort: [Plus récent ▼]                  │
│                                         │
├─────────────────────────────────────────┤
│ Product List                            │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ ┌──────┐                        │   │
│ │ │[Img] │ Stéthoscope Littmann   │   │
│ │ │      │ Classic III             │   │
│ │ └──────┘                        │   │
│ │          3,450 DZD              │   │
│ │          ✅ En stock (45 unités)│   │
│ │                                 │   │
│ │          [⭐ Save] [➕ Panier]   │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ ┌──────┐                        │   │
│ │ │[Img] │ Tensiomètre Digital    │   │
│ │ │      │ OMRON M3               │   │
│ │ └──────┘                        │   │
│ │          8,900 DZD              │   │
│ │          ✅ En stock (12 unités)│   │
│ │                                 │   │
│ │          [⭐ Save] [➕ Panier]   │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ ┌──────┐                        │   │
│ │ │[Img] │ ECG Portable 12 canaux │   │
│ │ │      │                         │   │
│ │ └──────┘                        │   │
│ │          245,000 DZD            │   │
│ │          ⏳ Stock faible (2)    │   │
│ │                                 │   │
│ │          [⭐ Save] [➕ Panier]   │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ ┌──────┐                        │   │
│ │ │[Img] │ Électrodes ECG         │   │
│ │ │      │ jetables (boîte 100)   │   │
│ │ └──────┘                        │   │
│ │          1,200 DZD              │   │
│ │          ❌ Rupture de stock    │   │
│ │          📝 M'avertir            │   │
│ │                                 │   │
│ │          [⭐ Save] [🔔 Notify]  │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Load More...]                         │
│                                         │
└─────────────────────────────────────────┘
│ Bottom Navigation                       │
│ [🏠 Home] [🔍 Search] [🛒 Cart]       │
│ [⭐ Saved] [👤 Profile]                │
└─────────────────────────────────────────┘
```

**Filter Options Details:**

```
┌─────────────────────────────────────────┐
│ Filtres                        [✕ Close] │
├─────────────────────────────────────────┤
│                                         │
│ Disponibilité                          │
│ ☐ En stock                             │
│ ☐ Stock faible                         │
│ ☐ Rupture de stock                     │
│                                         │
│ Prix (DZD)                             │
│ Min: [____] Max: [____]                │
│ ├────────────────┤                     │
│ 0              500,000                  │
│                                         │
│ Marque                                  │
│ ☐ Littmann                             │
│ ☐ OMRON                                │
│ ☐ 3M                                   │
│ ☐ Philips                              │
│ [Voir plus...]                         │
│                                         │
│ État                                    │
│ ☐ Nouveau                              │
│ ☐ En promotion                         │
│                                         │
│ [Réinitialiser] [Appliquer]           │
│                                         │
└─────────────────────────────────────────┘
```

**Sort Options:**

- Plus récent (Newest)
- Prix croissant (Price: Low to High)
- Prix décroissant (Price: High to Low)
- Nom (A-Z)
- Disponibilité (Availability)
- Plus populaire (Most Popular)

**Product Card States:**

**In Stock:**

```
┌─────────────────────────────────┐
│ [Product Image]                 │
│ Product Name                    │
│ 1,500 DZD                      │
│ ✅ En stock (120 unités)       │
│ [⭐] [➕ Ajouter au panier]     │
└─────────────────────────────────┘
```

**Low Stock:**

```
┌─────────────────────────────────┐
│ [Product Image]                 │
│ Product Name                    │
│ 1,500 DZD                      │
│ ⏳ Stock faible (3 unités)     │
│ [⭐] [➕ Ajouter au panier]     │
└─────────────────────────────────┘
```

**Out of Stock:**

```
┌─────────────────────────────────┐
│ [Product Image - Grayscale]     │
│ Product Name                    │
│ 1,500 DZD                      │
│ ❌ Rupture de stock            │
│ [⭐] [🔔 M'avertir]            │
└─────────────────────────────────┘
```

**Visual Design:**

- Product image thumbnail (150x150px)
- Clear product name (2 lines max)
- Price prominently displayed
- Stock status with icon and color
- Action buttons at bottom of card
- Save button (heart/star icon)
- Add to cart button (prominent)

**Interactions:**

- Tap card → Navigate to product-detail.html
- Tap save icon → Add to saved products (toggle)
- Tap add to cart → Quick add (quantity 1)
- Long press → Quick view modal
- Pull-to-refresh → Update inventory
- Infinite scroll or pagination
- Filter button opens filter modal
- Sort dropdown selection

**Stock Status Indicators:**

- ✅ Green: In stock (50+ units)
- ⏳ Yellow: Low stock (<10 units)
- ❌ Red: Out of stock
- 📦 Blue: Pre-order available
- 🔜 Gray: Coming soon

**Quick Add Animation:**

- Product image flies to cart icon
- Cart badge increments
- Success toast message
- Haptic feedback (mobile)

**Empty State:**

```
┌─────────────────────────────────────────┐
│      [🏥 Medical Icon]                  │
│                                         │
│  Aucun produit disponible               │
│                                         │
│  Essayez d'ajuster vos filtres ou      │
│  parcourez d'autres spécialités        │
│                                         │
│  [Réinitialiser les filtres]           │
│  [Voir toutes les spécialités]         │
│                                         │
└─────────────────────────────────────────┘
```

---

### 7. product-detail.html - Individual Product Page

**Purpose:** Display complete product information and enable ordering

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  [⭐ Save]  [⋮ More]          │
├─────────────────────────────────────────┤
│                                         │
│ Product Images                          │
│ ┌─────────────────────────────────┐   │
│ │                                 │   │
│ │     [Main Product Image]        │   │
│ │                                 │   │
│ └─────────────────────────────────┘   │
│ [•][○][○][○] Image indicators         │
│ Swipe for more images                   │
│                                         │
├─────────────────────────────────────────┤
│ Product Information                     │
│                                         │
│ Stéthoscope Littmann Classic III       │
│                                         │
│ ⭐⭐⭐⭐⭐ 4.8 (124 avis)              │
│                                         │
│ 3,450 DZD                              │
│ TVA incluse                             │
│                                         │
│ Disponibilité                          │
│ ✅ En stock                            │
│ 45 unités disponibles                   │
│                                         │
│ Livraison estimée: 24-48h (Alger)     │
│ 3-5 jours (autres wilayas)             │
│                                         │
├─────────────────────────────────────────┤
│ Description                             │
│ ┌─────────────────────────────────┐   │
│ │ Stéthoscope de haute qualité   │   │
│ │ avec technologie acoustique     │   │
│ │ brevetée. Double pavillon pour  │   │
│ │ adultes et pédiatrie.           │   │
│ │                                 │   │
│ │ Caractéristiques:               │   │
│ │ • Diaphragme accordable         │   │
│ │ • Tube en latex sans latex      │   │
│ │ • Longueur: 69 cm               │   │
│ │ • Garantie: 2 ans               │   │
│ │ • Marque: 3M Littmann           │   │
│ └─────────────────────────────────┘   │
│ [Lire plus...]                         │
│                                         │
├─────────────────────────────────────────┤
│ Spécifications Techniques               │
│ ┌─────────────────────────────────┐   │
│ │ Marque:         3M Littmann     │   │
│ │ Modèle:         Classic III     │   │
│ │ Type:           Binaural        │   │
│ │ Matériau:       Acier inoxydable│   │
│ │ Poids:          150g            │   │
│ │ Origine:        USA             │   │
│ │ Certification:  CE, ISO 13485   │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Quantity Selector                       │
│ Quantité                               │
│ ┌─────┐                                │
│ │ [-] │ [  5  ] │ [+] │               │
│ └─────┘                                │
│ Minimum: 1 unité                       │
│ Maximum: 45 unités (stock disponible)  │
│                                         │
├─────────────────────────────────────────┤
│ Actions                                 │
│ [🛒 Ajouter au panier]                 │
│                                         │
│ [📝 Ajouter une note]                  │
│                                         │
├─────────────────────────────────────────┤
│ Product Notes Section                   │
│ Mes Notes                              │
│ ┌─────────────────────────────────┐   │
│ │ [+] Ajouter une note personnelle│   │
│ │                                 │   │
│ │ Note existante (si applicable): │   │
│ │ "Commander 20 unités le mois    │   │
│ │  prochain pour stock hiver"     │   │
│ │                                 │   │
│ │ Ajoutée le: 10 Dec 2024         │   │
│ │ [✏️ Modifier] [🗑️ Supprimer]    │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Related Products                        │
│ Produits similaires                    │
│                                         │
│ ┌───────┐ ┌───────┐ ┌───────┐         │
│ │ [Img] │ │ [Img] │ │ [Img] │         │
│ │ Item  │ │ Item  │ │ Item  │         │
│ │ 2,500 │ │ 4,200 │ │ 3,100 │         │
│ └───────┘ └───────┘ └───────┘         │
│ [Horizontal scroll...]                 │
│                                         │
└─────────────────────────────────────────┘
│ Sticky Bottom Bar                       │
│ 3,450 DZD  [🛒 Ajouter au panier]     │
└─────────────────────────────────────────┘
```

**Add Note Modal:**

```
┌─────────────────────────────────────────┐
│ Ajouter une note          [✕ Close]    │
├─────────────────────────────────────────┤
│                                         │
│ Note personnelle pour:                 │
│ Stéthoscope Littmann Classic III       │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [Textarea]                      │   │
│ │                                 │   │
│ │ Ex: "Commander pour stock       │   │
│ │      de fin d'année"            │   │
│ │                                 │   │
│ │                                 │   │
│ │                                 │   │
│ └─────────────────────────────────┘   │
│ 0/500 caractères                       │
│                                         │
│ ☐ M'avertir quand ce produit est en    │
│   rupture de stock                     │
│                                         │
│ [Annuler] [Enregistrer]                │
│                                         │
└─────────────────────────────────────────┘
```

**Out of Stock Variation:**

```
┌─────────────────────────────────────────┐
│ Disponibilité                          │
│ ❌ Rupture de stock                    │
│                                         │
│ Prévision de réapprovisionnement:      │
│ 2-3 semaines                            │
│                                         │
│ [🔔 M'avertir quand disponible]        │
│                                         │
│ Alternatives disponibles:              │
│ [Voir les alternatives →]              │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Image gallery with swipe gesture
- Image zoom on tap
- Clear stock status banner
- Price prominently displayed
- Delivery estimate based on user's wilaya
- Collapsible description sections
- Technical specs in table format
- Related products carousel

**Interactions:**

- Swipe image gallery
- Pinch to zoom on image
- Tap save icon → Toggle saved state
- Quantity selector with +/- buttons
- Add to cart → Animate to cart icon
- Add note button → Open note modal
- Share button → Share product link
- Report button → Flag incorrect info
- Tap related product → Navigate to detail

**Stock Display Logic:**

- Show exact quantity if >0 and <50
- Show "En stock" if >50
- Show "Stock faible" if <10
- Show "Rupture" if 0
- Show estimated restock date if available

**Business Rules:**

- Max quantity = current stock level
- Min quantity = 1 (or minimum order quantity)
- Price includes TVA (19% in Algeria)
- Delivery estimate based on user's registered address
- Notes are private to user
- Save button toggles favorite status

---

### 8. search-results.html - Product Search Results

**Purpose:** Display search results with filters and sorting

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]                                │
│                                         │
│ Search Bar                              │
│ ┌─────────────────────────────────┐   │
│ │ 🔍 [Search query...]      [✕]   │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Results: 47 produits trouvés           │
│ Recherche: "tensiomètre"               │
│                                         │
│ [🔽 Filtres] [↕️ Trier]                │
│                                         │
├─────────────────────────────────────────┤
│ Quick Filters                           │
│ [Tous] [En stock] [<5000 DZD]         │
│                                         │
├─────────────────────────────────────────┤
│ Search Results                          │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [Img] Tensiomètre OMRON M3     │   │
│ │       Digital                   │   │
│ │       8,900 DZD                 │   │
│ │       ✅ En stock (12)          │   │
│ │       Cardiologie               │   │
│ │       [⭐] [➕ Panier]          │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [Img] Tensiomètre Manuel       │   │
│ │       avec Stéthoscope          │   │
│ │       4,500 DZD                 │   │
│ │       ✅ En stock (28)          │   │
│ │       Médecine Générale         │   │
│ │       [⭐] [➕ Panier]          │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [Img] Tensiomètre Pédiatrique  │   │
│ │       Digital                   │   │
│ │       12,300 DZD                │   │
│ │       ⏳ Stock faible (3)      │   │
│ │       Pédiatrie                 │   │
│ │       [⭐] [➕ Panier]          │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Load More...]                         │
│                                         │
└─────────────────────────────────────────┘
```

**Search Suggestions (Active Typing):**

```
┌─────────────────────────────────────────┐
│ 🔍 [tens...]                      [✕]   │
│                                         │
│ Suggestions:                            │
│ 🔍 tensiomètre                         │
│ 🔍 tensiomètre digital                 │
│ 🔍 tensiomètre omron                   │
│ 🔍 tensiomètre manuel                  │
│                                         │
│ Recherches récentes:                   │
│ 🕐 stéthoscope                         │
│ 🕐 gants chirurgicaux                  │
│                                         │
└─────────────────────────────────────────┘
```

**No Results State:**

```
┌─────────────────────────────────────────┐
│      [🔍 Search Icon]                   │
│                                         │
│  Aucun résultat pour "xyz"             │
│                                         │
│  Suggestions:                          │
│  • Vérifiez l'orthographe              │
│  • Utilisez des mots-clés généraux     │
│  • Parcourez par spécialité            │
│                                         │
│  [Parcourir les spécialités]           │
│  [Effacer la recherche]                │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Persistent search bar at top
- Result count badge
- Specialty tag on each result
- Quick filter chips
- Sort dropdown
- Loading skeleton during search

**Interactions:**

- Auto-complete suggestions
- Search on enter or button tap
- Filter button opens filter modal
- Sort dropdown selection
- Clear search button (X)
- Recent searches clickable
- Save search option
- Voice search (optional)

---

### 9. cart.html - Shopping Cart

**Purpose:** Review selected items before checkout

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Panier (3 articles)          │
├─────────────────────────────────────────┤
│                                         │
│ Cart Items                              │
│ ┌─────────────────────────────────┐   │
│ │ [✓] [Img] Stéthoscope Littmann │   │
│ │           Classic III           │   │
│ │           3,450 DZD             │   │
│ │           [-] 2 [+]             │   │
│ │           Sous-total: 6,900 DZD │   │
│ │           ✅ En stock           │   │
│ │                                 │   │
│ │           [📝 Note] [🗑️]        │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [✓] [Img] Tensiomètre OMRON    │   │
│ │           8,900 DZD             │   │
│ │           [-] 1 [+]             │   │
│ │           Sous-total: 8,900 DZD │   │
│ │           ✅ En stock           │   │
│ │                                 │   │
│ │           [📝 Note] [🗑️]        │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [✓] [Img] Gants Latex (Boîte)  │   │
│ │           1,200 DZD             │   │
│ │           [-] 5 [+]             │   │
│ │           Sous-total: 6,000 DZD │   │
│ │           ⏳ Stock faible (6)   │   │
│ │                                 │   │
│ │           [📝 Note] [🗑️]        │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Saved for Later (2)                    │
│ [Voir les produits sauvegardés →]     │
│                                         │
├─────────────────────────────────────────┤
│ Order Summary                           │
│ ┌─────────────────────────────────┐   │
│ │ Sous-total:        21,800 DZD   │   │
│ │ TVA (19%):          4,142 DZD   │   │
│ │ Frais de livraison:   500 DZD   │   │
│ │ ────────────────────────────    │   │
│ │ Total:            26,442 DZD   │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Code Promo                             │
│ ┌─────────────────────────────────┐   │
│ │ [Enter code...]      [Appliquer]│   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ [Commander →]                          │
│                                         │
│ [🛍️ Continuer mes achats]              │
│                                         │
└─────────────────────────────────────────┘
```

**Item Actions Modal:**

```
┌─────────────────────────────────────────┐
│ Actions                        [✕ Close]│
├─────────────────────────────────────────┤
│                                         │
│ Stéthoscope Littmann Classic III       │
│                                         │
│ [📝 Ajouter une note]                  │
│                                         │
│ [⭐ Sauvegarder pour plus tard]        │
│                                         │
│ [🔔 M'avertir des changements de prix] │
│                                         │
│ [🗑️ Retirer du panier]                 │
│                                         │
└─────────────────────────────────────────┘
```

**Stock Warning Alert:**

```
┌─────────────────────────────────────────┐
│ ⚠ Attention                            │
├─────────────────────────────────────────┤
│                                         │
│ Gants Latex (Boîte) a un stock limité. │
│ Seulement 6 unités disponibles.        │
│                                         │
│ Quantité dans votre panier: 5          │
│                                         │
│ [Modifier la quantité] [Continuer]     │
│                                         │
└─────────────────────────────────────────┘
```

**Empty Cart State:**

```
┌─────────────────────────────────────────┐
│                                         │
│      [🛒 Empty Cart Icon]               │
│                                         │
│  Votre panier est vide                 │
│                                         │
│  Parcourez nos produits et ajoutez     │
│  ce dont vous avez besoin              │
│                                         │
│  [Parcourir les produits →]            │
│                                         │
│  ──────────────────                    │
│                                         │
│  Produits sauvegardés (5)              │
│  [Voir mes produits sauvegardés]       │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Checkbox to select/deselect items
- Product thumbnail image
- Quantity controls with +/- buttons
- Real-time subtotal updates
- Stock status indicators
- Delete confirmation
- Promo code input section
- Sticky bottom checkout button

**Interactions:**

- Checkbox select for bulk actions
- Quantity +/- updates subtotal instantly
- Delete swipe gesture (mobile)
- Long press for quick actions menu
- Pull-to-refresh updates prices
- Tap product → Navigate to detail page
- Apply promo code validation
- Save for later moves to separate list

**Business Rules:**

- Max quantity = available stock
- Automatic stock check before checkout
- Cart expires after 30 minutes
- Prices subject to change (warning shown)
- TVA calculation: 19%
- Delivery fee based on wilaya
- Minimum order: 1000 DZD
- Free delivery over 50,000 DZD

**Calculation Logic:**

```
Subtotal = Sum(Item Price × Quantity)
TVA = Subtotal × 0.19
Delivery = Based on wilaya and subtotal
Total = Subtotal + TVA + Delivery
```

---

### 10. checkout.html - Order Checkout

**Purpose:** Collect delivery and payment information

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Commande                     │
├─────────────────────────────────────────┤
│ Progress: ● ○ ○ ○                      │
│ Étape 1/4: Vérification du panier      │
│                                         │
├─────────────────────────────────────────┤
│ Order Summary (3 items)                │
│ ┌─────────────────────────────────┐   │
│ │ • Stéthoscope Littmann (×2)     │   │
│ │ • Tensiomètre OMRON (×1)        │   │
│ │ • Gants Latex (×5)              │   │
│ │                                 │   │
│ │ Total: 26,442 DZD               │   │
│ │ [Modifier le panier →]          │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Continuer →]                          │
│                                         │
└─────────────────────────────────────────┘
```

**Step 2: Delivery Information**

```
┌─────────────────────────────────────────┐
│ [← Back]  Commande                     │
├─────────────────────────────────────────┤
│ Progress: ● ● ○ ○                      │
│ Étape 2/4: Adresse de livraison        │
│                                         │
├─────────────────────────────────────────┤
│ Addresses Saved                         │
│                                         │
│ ○ Adresse principale                   │
│   Pharmacie Centrale                    │
│   15 Rue Didouche Mourad               │
│   Alger Centre, Alger 16000            │
│   +213 XXX XXX XXX                      │
│   [Modifier]                            │
│                                         │
│ ○ Succursale Bab Ezzouar              │
│   Pharmacie Centrale - Annexe          │
│   Centre Commercial Ardis              │
│   Bab Ezzouar, Alger 16200             │
│   +213 XXX XXX XXX                      │
│   [Modifier]                            │
│                                         │
│ [+ Ajouter une nouvelle adresse]       │
│                                         │
├─────────────────────────────────────────┤
│ Instructions de livraison (optionnel)   │
│ ┌─────────────────────────────────┐   │
│ │ [Textarea]                      │   │
│ │ Ex: "Livrer entre 9h-12h"       │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Estimation de livraison                │
│ 📦 24-48 heures (Alger)                │
│                                         │
│ [Continuer →]                          │
│                                         │
└─────────────────────────────────────────┘
```

**Add New Address Modal:**

```
┌─────────────────────────────────────────┐
│ Nouvelle adresse          [✕ Close]    │
├─────────────────────────────────────────┤
│                                         │
│ Nom du destinataire *                  │
│ ┌─────────────────────────────────┐   │
│ │ [Text input]                    │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Wilaya *                                │
│ ┌─────────────────────────────────┐   │
│ │ [Dropdown]                     ▼│   │
│ └─────────────────────────────────┘   │
│                                         │
│ Commune *                               │
│ ┌─────────────────────────────────┐   │
│ │ [Dropdown]                     ▼│   │
│ └─────────────────────────────────┘   │
│                                         │
│ Adresse complète *                     │
│ ┌─────────────────────────────────┐   │
│ │ [Textarea]                      │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Téléphone *                            │
│ ┌─────────────────────────────────┐   │
│ │ +213 │ [Input]                 │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ☐ Définir comme adresse par défaut     │
│                                         │
│ [Annuler] [Enregistrer]                │
│                                         │
└─────────────────────────────────────────┘
```

**Step 3: Payment Method**

```
┌─────────────────────────────────────────┐
│ [← Back]  Commande                     │
├─────────────────────────────────────────┤
│ Progress: ● ● ● ○                      │
│ Étape 3/4: Mode de paiement            │
│                                         │
├─────────────────────────────────────────┤
│ Sélectionnez votre mode de paiement    │
│                                         │
│ ○ Paiement à la livraison (Cash)      │
│   Payez en espèces lors de la          │
│   réception de votre commande          │
│                                         │
│ ○ Virement bancaire                    │
│   Recevez les coordonnées bancaires    │
│   par email                             │
│   ⏱ Délai de traitement: 24-48h        │
│                                         │
│ ○ CIB (Carte bancaire)                 │
│   Paiement sécurisé par carte          │
│   [🔒 Paiement sécurisé]               │
│   ⚠ Disponible prochainement           │
│                                         │
│ ○ Compte crédit client                 │
│   Utilisez votre crédit établissement  │
│   ℹ Crédit disponible: 150,000 DZD     │
│   ⚠ Nécessite validation préalable     │
│                                         │
├─────────────────────────────────────────┤
│ Montant total à payer                  │
│ 26,442 DZD                             │
│                                         │
│ [Continuer →]                          │
│                                         │
└─────────────────────────────────────────┘
```

**Step 4: Order Confirmation**

```
┌─────────────────────────────────────────┐
│ [← Back]  Commande                     │
├─────────────────────────────────────────┤
│ Progress: ● ● ● ●                      │
│ Étape 4/4: Confirmation                │
│                                         │
├─────────────────────────────────────────┤
│ Récapitulatif de la commande           │
│                                         │
│ 📦 Articles (3)                        │
│ • Stéthoscope Littmann (×2)            │
│ • Tensiomètre OMRON (×1)               │
│ • Gants Latex (×5)                     │
│                                         │
│ 📍 Livraison                           │
│ Pharmacie Centrale                      │
│ 15 Rue Didouche Mourad                 │
│ Alger Centre, Alger 16000              │
│ +213 XXX XXX XXX                        │
│                                         │
│ 💳 Paiement                            │
│ Paiement à la livraison (Cash)         │
│                                         │
│ 💰 Montant                             │
│ Sous-total:        21,800 DZD          │
│ TVA (19%):          4,142 DZD          │
│ Livraison:            500 DZD          │
│ ────────────────────────────           │
│ Total:            26,442 DZD           │
│                                         │
│ 📅 Livraison estimée                   │
│ 26-27 Décembre 2024                    │
│                                         │
├─────────────────────────────────────────┤
│ Notes pour cette commande              │
│ ┌─────────────────────────────────┐   │
│ │ [Textarea - Optional]           │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ ☑ J'accepte les [Conditions de vente] │
│                                         │
│ ☐ Envoyer une copie par email          │
│                                         │
├─────────────────────────────────────────┤
│ [Confirmer la commande →]              │
│                                         │
│ En confirmant, vous acceptez nos       │
│ conditions générales de vente          │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Step progress indicator
- Collapsible order summary
- Radio buttons for selection
- Saved addresses with edit option
- Payment method icons
- Order total sticky display
- Confirmation checkbox required

**Interactions:**

- Step navigation (back/forward)
- Edit buttons return to relevant step
- Address selection radio buttons
- Add new address modal
- Payment method selection
- Terms acceptance required
- Loading animation during submission
- Confirmation modal before final submit

**Validation:**

- All required fields filled
- Valid phone number format
- Address minimum length
- Payment method selected
- Terms accepted

**Business Rules:**

- Cash on delivery: No advance payment
- Bank transfer: 48h processing time
- Credit account: Verification required
- Delivery fee varies by wilaya
- Free delivery over 50,000 DZD
- Order confirmation email sent
- SMS notification sent

---

### 11. order-confirmation.html - Order Success

**Purpose:** Confirm successful order placement

**Layout:**

```
┌─────────────────────────────────────────┐
│                                         │
│      [✅ Success Animation]             │
│                                         │
│    Commande confirmée!                 │
│                                         │
│  Votre commande a été enregistrée      │
│  avec succès                            │
│                                         │
├─────────────────────────────────────────┤
│ Numéro de commande                     │
│ #MC-2024-1234                          │
│                                         │
│ Un email de confirmation a été envoyé  │
│ à: user@example.com                     │
│                                         │
├─────────────────────────────────────────┤
│ Détails de la commande                 │
│ ┌─────────────────────────────────┐   │
│ │ 3 articles • 26,442 DZD         │   │
│ │                                 │   │
│ │ Livraison estimée:              │   │
│ │ 26-27 Décembre 2024             │   │
│ │                                 │   │
│ │ Mode de paiement:               │   │
│ │ Paiement à la livraison         │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Prochaines étapes                      │
│                                         │
│ 1️⃣ Nous préparons votre commande      │
│    (dans les 2-4 heures)               │
│                                         │
│ 2️⃣ Expédition                         │
│    (sous 24h)                           │
│                                         │
│ 3️⃣ Livraison                          │
│    (24-48h à Alger)                    │
│                                         │
│ Vous recevrez des notifications par    │
│ SMS à chaque étape                     │
│                                         │
├─────────────────────────────────────────┤
│ [Suivre ma commande]                   │
│                                         │
│ [Télécharger la facture PDF]           │
│                                         │
│ [Retour à l'accueil]                   │
│                                         │
├─────────────────────────────────────────┤
│ Besoin d'aide?                         │
│ ☎ +213 XXX XXX XXX                     │
│ ✉ support@medcare-dz.com               │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Large success checkmark animation
- Order number prominently displayed
- Timeline visualization of next steps
- Action buttons clearly labeled
- Contact information readily available

**Interactions:**

- Success animation plays on load
- Copy order number button
- Download invoice as PDF
- Track order button → Navigate to order-detail.html
- Return home button
- Share order confirmation (optional)

---

### 12. orders.html - Order History & Tracking

**Purpose:** View all past and current orders

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Mes Commandes          [🔍]  │
├─────────────────────────────────────────┤
│                                         │
│ Filter Tabs                             │
│ [Tous] [En cours] [Livrées] [Annulées]│
│                                         │
├─────────────────────────────────────────┤
│ Search Orders                           │
│ ┌─────────────────────────────────┐   │
│ │ 🔍 [Search by order #...]       │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Order List                              │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ Order #MC-2024-1234            │   │
│ │ 25 Décembre 2024                │   │
│ │                                 │   │
│ │ 🚚 En livraison                 │   │
│ │ Arrivée prévue: Aujourd'hui     │   │
│ │                                 │   │
│ │ 3 articles • 26,442 DZD         │   │
│ │                                 │   │
│ │ [Suivre] [Détails →]            │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ Order #MC-2024-1233            │   │
│ │ 20 Décembre 2024                │   │
│ │                                 │   │
│ │ ✅ Livrée                       │   │
│ │ Le 22 Décembre 2024             │   │
│ │                                 │   │
│ │ 8 articles • 15,600 DZD         │   │
│ │                                 │   │
│ │ [Facturesources] [Commander à nouveau] │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ Order #MC-2024-1232            │   │
│ │ 15 Décembre 2024                │   │
│ │                                 │   │
│ │ ❌ Annulée                      │   │
│ │ Annulée le 16 Décembre          │   │
│ │                                 │   │
│ │ 5 articles • 12,300 DZD         │   │
│ │                                 │   │
│ │ [Détails →]                     │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Load More...]                         │
│                                         │
└─────────────────────────────────────────┘
```

**Order Status Colors:**

- 🟦 Blue: En préparation (Processing)
- 🟨 Yellow: Expédiée (Shipped)
- 🟩 Green: Livrée (Delivered)
- 🟥 Red: Annulée (Cancelled)
- 🟧 Orange: Problème (Issue)

**Empty State:**

```
┌─────────────────────────────────────────┐
│      [📦 Box Icon]                      │
│                                         │
│  Aucune commande                       │
│                                         │
│  Vous n'avez pas encore passé de       │
│  commande                               │
│                                         │
│  [Commencer mes achats →]              │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Status badges with icons and colors
- Order card layout
- Date and order number prominent
- Item count and total amount
- Quick action buttons
- Filter tabs at top

**Interactions:**

- Tab filtering by status
- Search by order number
- Tap order → Navigate to order-detail.html
- Swipe for quick actions (mobile)
- Pull-to-refresh updates status
- Reorder button copies items to cart
- Download invoice PDF

---

### 13. order-detail.html - Single Order Details

**Purpose:** Display complete order information and tracking

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Order #MC-2024-1234          │
├─────────────────────────────────────────┤
│                                         │
│ Order Status                            │
│ ┌─────────────────────────────────┐   │
│ │   🚚 En livraison               │   │
│ │                                 │   │
│ │   Arrivée prévue: Aujourd'hui   │   │
│ │   Entre 14h00 - 18h00           │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Tracking Timeline                       │
│                                         │
│ ● Commande confirmée                   │
│   25 Déc, 10:30                        │
│   Votre commande a été enregistrée     │
│   │                                     │
│ ● En préparation                       │
│   25 Déc, 11:15                        │
│   Préparation en cours                 │
│   │                                     │
│ ● Expédiée                             │
│   25 Déc, 14:00                        │
│   Colis confié au transporteur         │
│   │                                     │
│ ○ En livraison                         │
│   Aujourd'hui                           │
│   Le livreur est en route              │
│   │                                     │
│ ○ Livrée                               │
│   En attente                            │
│                                         │
├─────────────────────────────────────────┤
│ Delivery Information                    │
│ ┌─────────────────────────────────┐   │
│ │ 📍 Adresse de livraison         │   │
│ │ Pharmacie Centrale              │   │
│ │ 15 Rue Didouche Mourad          │   │
│ │ Alger Centre, Alger 16000       │   │
│ │ +213 XXX XXX XXX                │   │
│ │                                 │   │
│ │ [📞 Contacter le livreur]       │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Order Items                             │
│ ┌─────────────────────────────────┐   │
│ │ [Img] Stéthoscope Littmann     │   │
│ │       Classic III               │   │
│ │       Quantité: 2               │   │
│ │       3,450 DZD × 2 = 6,900 DZD│   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [Img] Tensiomètre OMRON        │   │
│ │       Quantité: 1               │   │
│ │       8,900 DZD                 │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [Img] Gants Latex (Boîte)      │   │
│ │       Quantité: 5               │   │
│ │       1,200 DZD × 5 = 6,000 DZD│   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Payment Summary                         │
│ ┌─────────────────────────────────┐   │
│ │ Sous-total:        21,800 DZD   │   │
│ │ TVA (19%):          4,142 DZD   │   │
│ │ Livraison:            500 DZD   │   │
│ │ ────────────────────────────    │   │
│ │ Total:            26,442 DZD   │   │
│ │                                 │   │
│ │ Mode de paiement:               │   │
│ │ Paiement à la livraison         │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Actions                                 │
│ [📄 Télécharger la facture]            │
│                                         │
│ [🔁 Commander à nouveau]               │
│                                         │
│ [❌ Annuler la commande]               │
│ (Disponible si pas encore expédiée)    │
│                                         │
│ [📞 Contacter le support]              │
│                                         │
└─────────────────────────────────────────┘
```

**Delivered Order View:**

```
┌─────────────────────────────────────────┐
│ Order Status                            │
│ ┌─────────────────────────────────┐   │
│ │   ✅ Livrée                     │   │
│ │                                 │   │
│ │   Livrée le 22 Décembre 2024    │   │
│ │   Reçue par: Dr. Amina          │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ⭐ Comment s'est passée votre          │
│    livraison?                          │
│                                         │
│ [⭐⭐⭐⭐⭐]                           │
│                                         │
│ [Laisser un avis]                      │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Status banner at top with color coding
- Timeline with completed/pending states
- Product thumbnails with quantities
- Payment summary breakdown
- Action buttons clearly labeled

**Interactions:**

- Call delivery driver button
- Download PDF invoice
- Reorder all items
- Cancel order (if applicable)
- Leave rating/review
- Contact support
- Real-time tracking updates

---

### 14. saved-products.html - Saved/Favorite Products

**Purpose:** Access quickly saved products for future orders

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Produits Sauvegardés   [🔍]  │
├─────────────────────────────────────────┤
│ 12 produits sauvegardés                │
│                                         │
│ [Tous] [Disponibles] [Rupture]         │
│                                         │
├─────────────────────────────────────────┤
│ ⚠ Stock Alerts                         │
│ 3 produits sont actuellement en rupture │
│ [Voir les produits →]                  │
│                                         │
├─────────────────────────────────────────┤
│ Quick Actions                           │
│ [+ Tout ajouter au panier]             │
│ [✕ Effacer tout]                       │
│                                         │
├─────────────────────────────────────────┤
│ Saved Products List                     │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ ⭐ [Img] Stéthoscope Littmann  │   │
│ │          Classic III            │   │
│ │          3,450 DZD              │   │
│ │          ✅ En stock (45)       │   │
│ │                                 │   │
│ │          [➕ Panier] [📝 Notes] │   │
│ │          Sauvegardé: 15 Déc     │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ ⭐ [Img] Tensiomètre Digital   │   │
│ │          8,900 DZD              │   │
│ │          ✅ En stock (12)       │   │
│ │          📝 Note: "Commander en │   │
│ │             janvier"            │   │
│ │          [➕ Panier] [📝 Notes] │   │
│ │          Sauvegardé: 10 Déc     │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ ⭐ [Img] Gants Latex           │   │
│ │          1,200 DZD              │   │
│ │          ❌ Rupture de stock    │   │
│ │          🔔 Notification activée│   │
│ │          [🔔] [📝 Notes]        │   │
│ │          Sauvegardé: 5 Déc      │   │
│ └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

**Empty State:**

```
┌─────────────────────────────────────────┐
│      [⭐ Star Icon]                     │
│                                         │
│  Aucun produit sauvegardé              │
│                                         │
│  Marquez vos produits favoris pour     │
│  les retrouver facilement              │
│                                         │
│  [Parcourir les produits →]            │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Star icon to indicate saved status
- Product thumbnails
- Stock status badges
- Note preview if exists
- Date saved timestamp
- Bulk action buttons

**Interactions:**

- Tap star to unsave
- Add single item to cart
- Add all available to cart
- Filter by stock status
- Quick view notes
- Stock alert notification toggle
- Swipe to unsave (mobile)

---

### 15. product-notes.html - User Notes on Products

**Purpose:** Manage personal notes on products

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Mes Notes               [🔍]  │
├─────────────────────────────────────────┤
│ 5 notes enregistrées                   │
│                                         │
│ Search: [Search notes...]              │
│                                         │
├─────────────────────────────────────────┤
│ Notes List                              │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [Img] Stéthoscope Littmann     │   │
│ │       Classic III               │   │
│ │                                 │   │
│ │  📝 "Commander 20 unités pour   │   │
│ │      stock de fin d'année.      │   │
│ │      Vérifier disponibilité     │   │
│ │      début décembre"            │   │
│ │                                 │   │
│ │ Ajoutée le: 15 Nov 2024         │   │
│ │ Modifiée: 20 Nov 2024           │   │
│ │                                 │   │
│ │ [Voir produit] [✏️] [🗑️]        │   │
│ └─────────────────────────────────┘   │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [Img] Tensiomètre Digital      │   │
│ │                                 │   │
│ │  📝 "Préféré par nos clients.   │   │
│ │      Garder en stock permanent" │   │
│ │                                 │   │
│ │ Ajoutée le: 10 Nov 2024         │   │
│ │                                 │   │
│ │ [Voir produit] [✏️] [🗑️]        │   │
│ └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

**Edit Note Modal:**

```
┌─────────────────────────────────────────┐
│ Modifier la note          [✕ Close]    │
├─────────────────────────────────────────┤
│                                         │
│ Note pour:                             │
│ Stéthoscope Littmann Classic III       │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ [Textarea]                      │   │
│ │ Commander 20 unités pour stock  │   │
│ │ de fin d'année...               │   │
│ │                                 │   │
│ └─────────────────────────────────┘   │
│ 85/500 caractères                      │
│                                         │
│ [Annuler] [Enregistrer]                │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Product thumbnail with note
- Note preview (truncated if long)
- Timestamp of creation/modification
- Edit and delete buttons
- Search functionality

**Interactions:**

- Tap note → Expand full text
- Edit button → Open modal
- Delete with confirmation
- Search filters notes
- Tap product → Navigate to detail
- Sort by date or product name

- Sort by date or product name

---

### 16. profile.html - User Account & Settings

**Purpose:** Manage account information and preferences

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Mon Profil                   │
├─────────────────────────────────────────┤
│                                         │
│ Profile Header                          │
│ ┌─────────────────────────────────┐   │
│ │  [👤 Avatar Icon]               │   │
│ │                                 │   │
│ │  Dr. Amina Boudiaf              │   │
│ │  Pharmacie Centrale             │   │
│ │  Membre depuis: Janvier 2024    │   │
│ │                                 │   │
│ │  [Modifier le profil]           │   │
│ └─────────────────────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│ Account Statistics                      │
│ ┌────────┐ ┌────────┐ ┌────────┐      │
│ │   34   │ │  12    │ │  5     │      │
│ │Commands│ │ Saved  │ │ Notes  │      │
│ └────────┘ └────────┘ └────────┘      │
│                                         │
├─────────────────────────────────────────┤
│ Menu Sections                           │
│                                         │
│ 📋 Compte                              │
│   › Informations personnelles          │
│   › Addresses de livraison             │
│   › Changer le mot de passe            │
│   › Préférences de communication       │
│                                         │
│ 🏥 Établissement                       │
│   › Informations de l'établissement    │
│   › Documents légaux                   │
│   › Spécialités d'intérêt             │
│                                         │
│ 🔔 Notifications                       │
│   › Alertes de stock                   │
│   › Mises à jour de commande           │
│   › Promotions et nouveautés           │
│   › Notifications push                 │
│                                         │
│ 💳 Paiement & Facturation              │
│   › Modes de paiement                  │
│   › Historique des factures            │
│   › Crédit client                      │
│                                         │
│ 🌐 Préférences                         │
│   › Langue (Français/العربية)         │
│   › Devise (DZD)                       │
│   › Unités de mesure                   │
│                                         │
│ 📄 Légal                               │
│   › Conditions générales               │
│   › Politique de confidentialité       │
│   › Politique de retour                │
│                                         │
│ ❓ Aide & Support                      │
│   › Centre d'aide                      │
│   › Contacter le support               │
│   › FAQ                                │
│   › À propos                           │
│                                         │
├─────────────────────────────────────────┤
│ Account Actions                         │
│ [🚪 Déconnexion]                       │
│                                         │
│ ⚠ Zone dangereuse                     │
│ [Supprimer le compte]                  │
│                                         │
└─────────────────────────────────────────┘
```

**Edit Profile Sub-page:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Informations personnelles    │
├─────────────────────────────────────────┤
│                                         │
│ Nom complet *                          │
│ ┌─────────────────────────────────┐   │
│ │ Dr. Amina Boudiaf               │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Email *                                 │
│ ┌─────────────────────────────────┐   │
│ │ amina@pharmaciecentrale-dz.com  │   │
│ │ ✅ Vérifié                      │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Téléphone *                            │
│ ┌─────────────────────────────────┐   │
│ │ +213 XXX XXX XXX                │   │
│ │ ✅ Vérifié                      │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Type de compte                         │
│ ┌─────────────────────────────────┐   │
│ │ 🏥 Pharmacie                    │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Annuler] [Enregistrer les modifications]│
│                                         │
└─────────────────────────────────────────┘
```

**Notification Settings:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Notifications                │
├─────────────────────────────────────────┤
│                                         │
│ Email Notifications                     │
│ ☑ Confirmations de commande            │
│ ☑ Mises à jour d'expédition            │
│ ☑ Alertes de stock                     │
│ ☐ Promotions et offres                 │
│ ☑ Newsletter hebdomadaire              │
│                                         │
│ SMS Notifications                       │
│ ☑ Mises à jour de livraison            │
│ ☑ Alertes de rupture de stock          │
│ ☐ Promotions                           │
│                                         │
│ Push Notifications (App)                │
│ ☑ Mises à jour de commande             │
│ ☑ Alertes de stock sur produits sauvés │
│ ☑ Promotions personnalisées            │
│                                         │
│ [Enregistrer les préférences]          │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Profile header with avatar
- Statistics cards
- Expandable menu sections
- Toggle switches for settings
- Clear section separation
- Danger zone at bottom

**Interactions:**

- Edit profile → Navigate to sub-page
- Toggle notification preferences
- Tap menu item → Navigate to detail
- Logout confirmation modal
- Delete account multi-step confirmation
- Change password flow
- Add/edit addresses

---

### 17. notifications.html - Notification Center

**Purpose:** View all notifications and alerts

**Layout:**

```
┌─────────────────────────────────────────┐
│ [← Back]  Notifications          [⋮]   │
├─────────────────────────────────────────┤
│ [Tous] [Non lues (3)] [Lues]           │
│                                         │
│ [✓ Marquer tout comme lu]              │
│                                         │
├─────────────────────────────────────────┤
│ Aujourd'hui                            │
│                                         │
│ ● Votre commande #MC-2024-1234 est    │
│   en cours de livraison                │
│   Il y a 2 heures                      │
│   [Suivre →]                           │
│                                         │
│ ● Gants Latex est de nouveau en stock │
│   Il y a 5 heures                      │
│   [Voir le produit →]                  │
│                                         │
├─────────────────────────────────────────┤
│ Hier                                   │
│                                         │
│ ○ Votre commande #MC-2024-1233        │
│   a été livrée                         │
│   Hier à 15:30                         │
│   [Voir la commande →]                 │
│                                         │
│ ○ Nouvelle promotion: -15% sur les    │
│   équipements de protection            │
│   Hier à 09:00                         │
│   [Voir les produits →]                │
│                                         │
├─────────────────────────────────────────┤
│ Cette semaine                          │
│                                         │
│ ○ Stéthoscope Littmann: Baisse de prix│
│   3 jours                              │
│   [Voir →]                             │
│                                         │
└─────────────────────────────────────────┘
```

**Notification Types:**

- 🚚 Order updates (blue)
- 📦 Stock alerts (green)
- 💰 Price changes (orange)
- 🎉 Promotions (purple)
- ⚠️ System alerts (red)

**Empty State:**

```
┌─────────────────────────────────────────┐
│      [🔔 Bell Icon]                     │
│                                         │
│  Aucune notification                   │
│                                         │
│  Vous êtes à jour!                     │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Design:**

- Unread indicators (blue dot)
- Grouped by date
- Icon per notification type
- Timestamp
- Quick action buttons
- Swipe to dismiss (mobile)

---

## 🔐 ADMIN/BACK-OFFICE PAGES

### admin-dashboard.html - Admin Main Dashboard

**Purpose:** Central hub for admin operations and analytics

**Layout:**

```
┌─────────────────────────────────────────┐
│ Sidebar Navigation                      │
│ ┌─────────────────────────────────┐   │
│ │ [Logo] MedCare Admin            │   │
│ │                                 │   │
│ │ 📊 Tableau de bord              │   │
│ │ 📦 Produits                     │   │
│ │ 📋 Commandes                    │   │
│ │ 📊 Inventaire                   │   │
│ │ 👥 Utilisateurs                 │   │
│ │ 🏷️ Spécialités                 │   │
│ │ 📈 Analytiques                  │   │
│ │ 📄 Rapports                     │   │
│ │ ⚙️ Paramètres                   │   │
│ │                                 │   │
│ │ [🚪 Déconnexion]                │   │
│ └─────────────────────────────────┘   │
└─────────────────────────────────────────┘

Main Content Area:
┌─────────────────────────────────────────┐
│ Header                                  │
│ Tableau de bord        [👤 Admin]      │
│ Bienvenue, Admin                        │
├─────────────────────────────────────────┤
│                                         │
│ Key Metrics (Cards)                     │
│ ┌──────────┐ ┌──────────┐             │
│ │ 342      │ │ 45,234   │             │
│ │ Commandes│ │ Produits │             │
│ │ ce mois  │ │ Total    │             │
│ │ +12%     │ │          │             │
│ └──────────┘ └──────────┘             │
│                                         │
│ ┌──────────┐ ┌──────────┐             │
│ │ 1,234    │ │ 2.4M DZD │             │
│ │ Users    │ │ Revenue  │             │
│ │ actifs   │ │ ce mois  │             │
│ │          │ │ +8%      │             │
│ └──────────┘ └──────────┘             │
│                                         │
├─────────────────────────────────────────┤
│ Recent Orders                           │
│ [View All →]                           │
│                                         │
│ Order #    Customer     Total    Status │
│ MC-1234    Dr. Amina   26,442   🚚     │
│ MC-1233    Clinique X  15,600   ✅     │
│ MC-1232    Pharmacie Y 32,100   📦     │
│                                         │
├─────────────────────────────────────────┤
│ Low Stock Alerts                        │
│ [View All →]                           │
│                                         │
│ ⚠ 15 produits en rupture de stock      │
│ ⚠ 23 produits en stock faible          │
│                                         │
│ • Gants Latex (2 unités)               │
│ • Masques chirurgicaux (5 boîtes)      │
│                                         │
├─────────────────────────────────────────┤
│ Sales Chart                             │
│ [Line chart: Sales over time]          │
│                                         │
└─────────────────────────────────────────┘
```

### products-management.html - Product CRUD

**Purpose:** Manage product catalog

**Layout:**

```
┌─────────────────────────────────────────┐
│ Produits                  [+ Nouveau]   │
├─────────────────────────────────────────┤
│ Search: [Search...]  [🔽 Filter] [Sort]│
│                                         │
│ 45,234 produits                         │
│                                         │
├─────────────────────────────────────────┤
│ Product Table                           │
│                                         │
│ [✓] Image | Name | Price | Stock | ... │
│ ───────────────────────────────────────│
│ [ ] [Img] | Stéthoscope | 3,450 | 45  │
│          | Littmann    | DZD   | ✅   │
│          | [Edit] [Delete]             │
│                                         │
│ [ ] [Img] | Tensiomètre | 8,900 | 12  │
│          | OMRON       | DZD   | ✅   │
│          | [Edit] [Delete]             │
│                                         │
│ [ ] [Img] | Gants Latex | 1,200 | 2   │
│          |             | DZD   | ⚠    │
│          | [Edit] [Delete]             │
│                                         │
│ Pagination: [<] 1 2 3 ... 453 [>]      │
│                                         │
└─────────────────────────────────────────┘
```

**Add/Edit Product Modal:**

```
┌─────────────────────────────────────────┐
│ Ajouter un produit        [✕ Close]    │
├─────────────────────────────────────────┤
│ Tabs: [Informations] [Stock] [Images]  │
│                                         │
│ === INFORMATIONS ===                   │
│                                         │
│ Nom du produit *                       │
│ ┌─────────────────────────────────┐   │
│ │ [Text input]                    │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Code produit (SKU) *                   │
│ ┌─────────────────────────────────┐   │
│ │ [Text input]                    │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Spécialité *                           │
│ ┌─────────────────────────────────┐   │
│ │ [Dropdown]                     ▼│   │
│ └─────────────────────────────────┘   │
│                                         │
│ Marque                                  │
│ ┌─────────────────────────────────┐   │
│ │ [Text input]                    │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Prix (DZD) *                           │
│ ┌─────────────────────────────────┐   │
│ │ [Number input]                  │   │
│ └─────────────────────────────────┘   │
│ ☑ TVA incluse (19%)                    │
│                                         │
│ Description *                          │
│ ┌─────────────────────────────────┐   │
│ │ [Textarea]                      │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Spécifications techniques              │
│ ┌─────────────────────────────────┐   │
│ │ [Rich text editor]              │   │
│ └─────────────────────────────────┘   │
│                                         │
│ === STOCK ===                          │
│                                         │
│ Quantité en stock *                    │
│ ┌─────────────────────────────────┐   │
│ │ [Number input]                  │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Seuil stock faible                     │
│ ┌─────────────────────────────────┐   │
│ │ 10                              │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Quantité minimum de commande           │
│ ┌─────────────────────────────────┐   │
│ │ 1                               │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Date de réapprovisionnement prévue     │
│ ┌─────────────────────────────────┐   │
│ │ [Date picker]                   │   │
│ └─────────────────────────────────┘   │
│                                         │
│ === IMAGES ===                         │
│                                         │
│ Images du produit                      │
│ ┌─────┐ ┌─────┐ ┌─────┐ [+ Upload]   │
│ │ Img │ │ Img │ │ Img │              │
│ └─────┘ └─────┘ └─────┘              │
│                                         │
│ [Annuler] [Enregistrer]                │
│                                         │
└─────────────────────────────────────────┘
```

### inventory-management.html - Stock Management

**Purpose:** Update and track inventory levels

**Layout:**

```
┌─────────────────────────────────────────┐
│ Gestion d'inventaire      [📥 Import]   │
├─────────────────────────────────────────┤
│                                         │
│ Stock Overview                          │
│ ┌──────────┐ ┌──────────┐             │
│ │ 15       │ │ 23       │             │
│ │ Rupture  │ │ Stock    │             │
│ │ de stock │ │ faible   │             │
│ └──────────┘ └──────────┘             │
│                                         │
│ ┌──────────┐ ┌──────────┐             │
│ │ 42,145   │ │ 3,089    │             │
│ │ En stock │ │ Valeur   │             │
│ │          │ │ totale   │             │
│ └──────────┘ └──────────┘             │
│                                         │
├─────────────────────────────────────────┤
│ Filter by Status                        │
│ [Tous] [Rupture] [Faible] [Bon]       │
│                                         │
│ Filter by Specialty                     │
│ [All] [Cardio] [Ortho] [Pédiatrie] ...│
│                                         │
├─────────────────────────────────────────┤
│ Inventory Table                         │
│                                         │
│ Product | Current | Status | Action    │
│ ───────────────────────────────────────│
│ Gants   | 2       | ⚠      | [Update] │
│ Masques | 5       | ⚠      | [Update] │
│ Stéth   | 45      | ✅     | [Update] │
│                                         │
│ [Load More...]                         │
│                                         │
├─────────────────────────────────────────┤
│ Bulk Actions                            │
│ [✓ Select All]                         │
│ [📥 Export CSV] [📤 Import CSV]        │
│                                         │
└─────────────────────────────────────────┘
```

**Update Stock Modal:**

```
┌─────────────────────────────────────────┐
│ Mettre à jour le stock    [✕ Close]    │
├─────────────────────────────────────────┤
│                                         │
│ Gants Latex (Boîte de 100)             │
│ SKU: GL-100-001                         │
│                                         │
│ Stock actuel: 2 unités                 │
│                                         │
│ Type de mise à jour                    │
│ ○ Définir une nouvelle quantité        │
│ ○ Ajouter au stock                     │
│ ○ Retirer du stock                     │
│                                         │
│ Quantité *                             │
│ ┌─────────────────────────────────┐   │
│ │ [Number input]                  │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Raison                                  │
│ ┌─────────────────────────────────┐   │
│ │ [Dropdown]                     ▼│   │
│ │ • Réapprovisionnement           │   │
│ │ • Vente                         │   │
│ │ • Retour                        │   │
│ │ • Correction                    │   │
│ │ • Dommage/Perte                 │   │
│ └─────────────────────────────────┘   │
│                                         │
│ Notes                                   │
│ ┌─────────────────────────────────┐   │
│ │ [Textarea]                      │   │
│ └─────────────────────────────────┘   │
│                                         │
│ [Annuler] [Confirmer]                  │
│                                         │
└─────────────────────────────────────────┘
```

### orders-management.html - Order Processing

**Purpose:** View and process customer orders

**Layout:**

```
┌─────────────────────────────────────────┐
│ Gestion des commandes                  │
├─────────────────────────────────────────┤
│ Status Filter                           │
│ [Tous] [Nouveau] [Préparation]         │
│ [Expédié] [Livré] [Annulé]             │
│                                         │
│ Date Range: [📅 15 Dec] - [📅 25 Dec]  │
│                                         │
│ Search: [Order # or customer...]       │
│                                         │
├─────────────────────────────────────────┤
│ Orders Table                            │
│                                         │
│ Order # | Date | Customer | Total | ... │
│ ───────────────────────────────────────│
│ MC-1234 | 25   | Dr.Amina | 26,442| 🚚 │
│ Dec     |      |          | DZD   |    │
│ [View Details] [Update Status]         │
│                                         │
│ MC-1233 | 20   | Clinique | 15,600| ✅ │
│ Dec     |      | X        | DZD   |    │
│ [View Details] [Print Invoice]         │
│                                         │
│ Pagination: [<] 1 2 3 ... 34 [>]       │
│                                         │
└─────────────────────────────────────────┘
```

**Order Detail View:**

```
┌─────────────────────────────────────────┐
│ Commande #MC-2024-1234    [✕ Close]    │
├─────────────────────────────────────────┤
│ Status: 🚚 En livraison                │
│ [Update Status ▼]                      │
│                                         │
│ Customer Info                           │
│ Dr. Amina Boudiaf                      │
│ Pharmacie Centrale                      │
│ +213 XXX XXX XXX                        │
│ amina@example.com                       │
│                                         │
│ Delivery Address                        │
│ 15 Rue Didouche Mourad                 │
│ Alger Centre, Alger 16000              │
│                                         │
│ Order Items                             │
│ • Stéthoscope (×2) - 6,900 DZD         │
│ • Tensiomètre (×1) - 8,900 DZD         │
│ • Gants (×5) - 6,000 DZD               │
│                                         │
│ Payment                                 │
│ Sous-total: 21,800 DZD                 │
│ TVA: 4,142 DZD                         │
│ Livraison: 500 DZD                     │
│ Total: 26,442 DZD                      │
│ Mode: Paiement à la livraison          │
│                                         │
│ Order History                           │
│ 25 Dec, 10:30 - Créée                  │
│ 25 Dec, 11:15 - En préparation         │
│ 25 Dec, 14:00 - Expédiée               │
│                                         │
│ Actions                                 │
│ [📄 Print Invoice] [📧 Email Customer] │
│ [❌ Cancel Order]                       │
│                                         │
└─────────────────────────────────────────┘
```

---

## 📊 FUNCTIONAL REQUIREMENTS

### 1. User Authentication & Authorization

**FR-001: User Registration**

- System shall allow users to register with email/phone
- System shall validate email format and phone number
- System shall send verification code via SMS
- System shall support multiple account types:
  - Pharmacy
  - Clinic/Hospital
  - Healthcare Professional
  - Individual Consumer
- Pharmacy accounts require license verification
- System shall store encrypted passwords
- System shall enforce password complexity rules

**FR-002: User Login**

- System shall allow login via email or phone
- System shall support "Remember Me" functionality
- System shall lock account after 5 failed login attempts
- System shall provide password reset via email/SMS
- System shall maintain session for 30 minutes
- System shall force re-authentication for sensitive operations

**FR-003: User Roles**

- **Guest**: Browse products, view prices
- **Registered User**: All guest + order, save, note
- **Admin**: Full system access
- **Super Admin**: User management, system settings

---

### 2. Product Catalog Management

**FR-004: Product Display**

- System shall display products with:
  - Name, SKU, price, image
  - Stock quantity and status
  - Specialty category
  - Technical specifications
  - Brand, origin, certifications
- System shall support multiple product images
- System shall calculate and display TVA
- System shall show delivery estimate based on wilaya

**FR-005: Product Search & Filter**

- System shall provide full-text search
- System shall offer autocomplete suggestions
- System shall filter by:
  - Specialty
  - Stock status
  - Price range
  - Brand
  - Availability
- System shall sort by:
  - Name, price, popularity
  - Stock status, newest
- System shall save recent searches

**FR-006: Specialty Organization**

- System shall organize products by medical specialty
- System shall display product count per specialty
- System shall show stock percentage per specialty
- System shall allow multi-specialty tagging

---

### 3. Shopping Cart & Checkout

**FR-007: Cart Management**

- System shall allow adding/removing products
- System shall enforce stock availability
- System shall prevent over-ordering
- System shall calculate:
  - Subtotal
  - TVA (19%)
  - Delivery fee (wilaya-based)
  - Total
- System shall persist cart for 30 minutes
- System shall warn of price/stock changes

**FR-008: Checkout Process**

- System shall verify cart items before checkout
- System shall collect delivery information
- System shall support multiple delivery addresses
- System shall offer payment methods:
  - Cash on delivery
  - Bank transfer
  - Credit account (verified users)
  - CIB (coming soon)
- System shall send order confirmation via email/SMS
- System shall generate unique order number

---

### 4. Order Management

**FR-009: Order Tracking**

- System shall assign order statuses:
  - Pending
  - Processing
  - Shipped
  - Out for Delivery
  - Delivered
  - Cancelled
- System shall send status updates via SMS/email
- System shall display delivery timeline
- System shall allow order cancellation (before shipped)
- System shall support order history viewing

**FR-010: Order Processing (Admin)**

- System shall notify admin of new orders
- System shall allow status updates
- System shall check stock before confirming
- System shall generate packing slips
- System shall create invoices
- System shall track order fulfillment time

---

### 5. Inventory Management

**FR-011: Stock Tracking**

- System shall update stock in real-time
- System shall define stock thresholds:
  - In stock: >10 units
  - Low stock: 1-10 units
  - Out of stock: 0 units
- System shall alert on low stock
- System shall prevent ordering out-of-stock items
- System shall show estimated restock dates

**FR-012: Inventory Updates (Admin)**

- System shall support:
  - Manual stock adjustments
  - Bulk import via CSV
  - Stock addition/subtraction
- System shall log all stock changes
- System shall track reason for changes
- System shall calculate inventory value

---

### 6. Product Notes & Favorites

**FR-013: Saved Products**

- System shall allow users to save products
- System shall display saved product count
- System shall filter saved by stock status
- System shall notify on stock changes
- System shall allow bulk cart addition

**FR-014: Product Notes**

- System shall allow personal notes on products
- System shall support:
  - Create, edit, delete notes
  - Search within notes
  - Timestamp tracking
- Notes shall be private to user
- System shall link notes to products

---

### 7. Notifications

**FR-015: User Notifications**

- System shall send notifications for:
  - Order status changes
  - Stock alerts (saved products)
  - Price changes
  - Promotions
  - Delivery updates
- System shall support channels:
  - In-app
  - Email
  - SMS
  - Push (mobile app)
- Users shall control preferences

---

### 8. Admin Analytics

**FR-016: Dashboard Metrics**

- System shall display:
  - Total orders (period)
  - Revenue (period)
  - Active users
  - Low stock alerts
  - Top products
- System shall show trends with charts
- System shall support date range selection

**FR-017: Reports**

- System shall generate:
  - Sales reports
  - Inventory reports
  - User activity reports
  - Order fulfillment reports
- System shall export to PDF/CSV
- System shall schedule automated reports

---

## 👥 USER ROLES & PERMISSIONS

### Role 1: Guest (Visitor)

**Accessible Features:**

- Browse product catalog
- View product details
- Search products
- Filter by specialty
- View prices and stock status
- Access landing page
- Register for account

**Restrictions:**

- Cannot add to cart
- Cannot place orders
- Cannot save products
- Cannot write notes
- Cannot access order tracking
- Cannot view saved preferences

**Responsibilities:**

- None

---

### Role 2: Registered User

**Accessible Features:**
All Guest features, plus:

- Add products to cart
- Place orders
- Track orders
- Save favorite products
- Write personal notes
- Manage profile
- Save delivery addresses
- View order history
- Receive notifications
- Download invoices

**Restrictions:**

- Cannot access admin panel
- Cannot modify product catalog
- Cannot view other users' data
- Cannot process orders
- Cannot manage inventory

**Responsibilities:**

- Provide accurate delivery information
- Verify orders before confirmation
- Update profile information
- Report issues promptly

---

### Role 3: Admin

**Accessible Features:**
All Registered User features, plus:

- Access admin dashboard
- Manage product catalog (CRUD)
- Update inventory
- Process orders
- View all user data
- Manage specialties
- View analytics
- Generate reports
- Send notifications
- Manage promotions

**Restrictions:**

- Cannot delete users
- Cannot change system settings
- Cannot access financial reports
- Cannot modify user roles

**Responsibilities:**

- Process orders timely
- Maintain accurate inventory
- Respond to customer issues
- Monitor stock levels
- Ensure product data accuracy

---

### Role 4: Super Admin

**Accessible Features:**
All Admin features, plus:

- User management (CRUD)
- Role assignment
- System settings
- Financial reports
- Backup management
- Security settings
- API access
- Integration management

**Restrictions:**

- None (full system access)

**Responsibilities:**

- System security
- Data backup
- User account management
- System configuration
- Monitor system health
- Manage admin accounts

---

## 🎯 USE CASES

### UC-001: Browse Products by Specialty

**Actor:** Registered User

**Preconditions:**

- User is logged in
- Product catalog contains items

**Main Flow:**

1. User navigates to home page
2. User taps "Browse by Specialty"
3. System displays list of specialties with product counts
4. User selects "Cardiologie"
5. System displays all cardiology products
6. User views product list with stock status
7. User taps a product to view details

**Postconditions:**

- User has viewed products in specialty
- System logs browsing activity

**Alternative Flows:**

- 3a. No products in specialty → System shows empty state
- 5a. User applies filters → System updates list
- 7a. Product out of stock → System shows restock date

---

### UC-002: Add Product to Cart

**Actor:** Registered User

**Preconditions:**

- User is logged in
- Product is in stock

**Main Flow:**

1. User views product detail page
2. User selects quantity using +/- buttons
3. User taps "Ajouter au panier"
4. System checks stock availability
5. System adds item to cart
6. System shows success animation
7. System updates cart badge count
8. System shows toast notification

**Postconditions:**

- Product added to cart
- Cart total updated
- Stock temporarily reserved

**Alternative Flows:**

- 4a. Insufficient stock → System shows error, suggests max quantity
- 4b. Product out of stock → System disables add button
- 3a. User already has item in cart → System increases quantity

---

### UC-003: Place an Order

**Actor:** Registered User

**Preconditions:**

- User has items in cart
- User is logged in
- User has delivery address

**Main Flow:**

1. User taps cart icon
2. System displays cart contents
3. User reviews items and totals
4. User taps "Commander"
5. System starts checkout process
6. User verifies cart items (Step 1/4)
7. User taps "Continuer"
8. User selects delivery address (Step 2/4)
9. User adds delivery instructions (optional)
10. User taps "Continuer"
11. User selects payment method (Step 3/4)
12. User taps "Continuer"
13. User reviews complete order (Step 4/4)
14. User accepts terms
15. User taps "Confirmer la commande"
16. System validates stock availability
17. System creates order record
18. System generates order number
19. System sends confirmation email/SMS
20. System displays success page
21. System clears cart

**Postconditions:**

- Order created with unique number
- Stock reserved/decremented
- User notified via email/SMS
- Order appears in order history

**Alternative Flows:**

- 16a. Stock insufficient → System shows error, updates cart
- 16b. Price changed → System warns user, requires confirmation
- 8a. No saved address → User adds new address
- 11a. Credit account selected → System verifies credit limit
- 15a. User cancels → Returns to cart

---

### UC-004: Track Order Status

**Actor:** Registered User

**Preconditions:**

- User has placed an order
- User is logged in

**Main Flow:**

1. User navigates to "Mes Commandes"
2. System displays order list
3. User taps order #MC-2024-1234
4. System displays order detail page
5. User views tracking timeline
6. User sees current status: "En livraison"
7. User views delivery estimate
8. User optionally contacts delivery driver

**Postconditions:**

- User informed of order status

**Alternative Flows:**

- 6a. Order delivered → User can leave rating
- 6b. Order cancelled → User sees cancellation reason
- 8a. Order issue → User contacts support

---

### UC-005: Write Note on Product

**Actor:** Registered User

**Preconditions:**

- User is logged in
- User viewing product detail

**Main Flow:**

1. User views product detail page
2. User taps "Ajouter une note"
3. System opens note modal
4. User enters note text: "Commander 20 unités en janvier"
5. User optionally enables stock alert
6. User taps "Enregistrer"
7. System saves note
8. System shows success message
9. Note appears on product page

**Postconditions:**

- Note saved to user account
- Note linked to product
- Optional alert enabled

**Alternative Flows:**

- 4a. Note exceeds 500 chars → System shows character limit
- 6a. User cancels → Note discarded
- Edit existing note → User modifies text, saves

---

### UC-006: Admin Updates Stock

**Actor:** Admin

**Preconditions:**

- Admin is logged in
- Product exists in catalog

**Main Flow:**

1. Admin navigates to "Gestion d'inventaire"
2. System displays inventory table
3. Admin searches for "Gants Latex"
4. Admin taps "Update" next to product
5. System opens stock update modal
6. Admin selects "Ajouter au stock"
7. Admin enters quantity: 50
8. Admin selects reason: "Réapprovisionnement"
9. Admin adds note: "Livraison fournisseur X"
10. Admin taps "Confirmer"
11. System validates input
12. System updates stock quantity
13. System logs transaction
14. System shows success message
15. System updates product status if needed

**Postconditions:**

- Stock updated: old(2) + new(50) = 52
- Transaction logged with timestamp
- Stock status changed from "Rupture" to "En stock"
- Users with alerts notified

**Alternative Flows:**

- 7a. "Définir nouvelle quantité" → System replaces old quantity
- 7b. "Retirer du stock" → System subtracts quantity
- 11a. Invalid quantity → System shows error
- 15a. Low stock threshold reached → System alerts admin

---

### UC-007: Admin Processes Order

**Actor:** Admin

**Preconditions:**

- Order exists with status "Nouveau"
- Admin is logged in

**Main Flow:**

1. Admin receives notification of new order
2. Admin navigates to "Gestion des commandes"
3. System displays pending orders
4. Admin taps order #MC-2024-1234
5. System opens order detail modal
6. Admin reviews items and customer info
7. Admin verifies stock availability
8. Admin taps "Update Status"
9. Admin selects "En préparation"
10. System updates order status
11. System sends SMS to customer
12. Admin prepares products
13. Admin updates status to "Expédiée"
14. Admin enters tracking number (optional)
15. System notifies customer

**Postconditions:**

- Order status updated
- Customer notified at each step
- Stock decremented
- Order timeline logged

**Alternative Flows:**

- 7a. Insufficient stock → Admin contacts customer
- 9a. Admin selects "Annulée" → System refunds, restores stock
- 14a. No tracking → Status updated without tracking

---

### UC-008: User Receives Low Stock Alert

**Actor:** Registered User

**Preconditions:**

- User has saved product
- User enabled stock alerts
- Product becomes available

**Main Flow:**

1. Admin updates stock for "Gants Latex"
2. System detects stock change
3. System queries users with alerts
4. System sends notification to User
5. User receives push notification
6. User taps notification
7. App opens product detail page
8. User views updated stock status
9. User adds product to cart

**Postconditions:**

- User notified of availability
- User can purchase product

**Alternative Flows:**

- 6a. User dismisses notification → Can access later in notification center
- 9a. User saves for later → Product remains in saved list

---

## 🎨 UX/UI GUIDELINES

### Mobile-First Design Principles

**Screen Size Optimization:**

- Prioritize single-column layouts
- Minimum tap target: 44x44px
- Thumb-friendly navigation zone
- Avoid horizontal scrolling (except carousels)
- Responsive breakpoints:
  - Mobile: 320-480px
  - Tablet: 481-768px
  - Desktop: 769px+

**Touch Interactions:**

- Swipe gestures for cards
- Pull-to-refresh on lists
- Long-press for contextual menus
- Pinch-to-zoom on images
- Haptic feedback on actions

---

### Medical Sector Appropriate Design

**Color Palette:**

- Primary: Medical Blue (#0066CC)
- Success: Medical Green (#00A86B)
- Warning: Medical Orange (#FF9800)
- Error: Medical Red (#D32F2F)
- Neutral: Grays (#F5F5F5, #E0E0E0, #757575)

**Typography:**

- Headings: Roboto Bold, 20-28px
- Body: Roboto Regular, 14-16px
- Captions: Roboto, 12px
- Line height: 1.5 for readability
- High contrast for accessibility

**Iconography:**

- Medical-themed icons
- Outlined style for consistency
- 24x24px standard size
- Accessible with labels

---

### Clear Visibility of Stock & Availability

**Stock Status Display:**

- Color-coded badges
- Icon + text combination
- Exact quantity when <50
- Percentage for specialties
- Prominent placement
- Real-time updates

**Examples:**

```
✅ En stock (45 unités) - Green
⏳ Stock faible (3 unités) - Yellow
❌ Rupture de stock - Red
📦 Précommande - Blue
🔜 Bientôt disponible - Gray
```

---

### Simple Ordering Flow

**Checkout Steps:**

- Maximum 4 steps
- Progress indicator always visible
- Back navigation allowed
- Auto-save progress
- Clear CTAs
- Confirmation required

**Cart Accessibility:**

- Floating cart button
- Badge with item count
- Quick add from listings
- Persistent cart icon

---

### Error Handling & Empty States

**Error Messages:**

- Clear, actionable language
- Explain what went wrong
- Suggest solution
- Contact support option
- Avoid technical jargon

**Empty States:**

- Friendly illustrations
- Helpful message
- Clear CTA to resolve
- Examples of what to expect

**Loading States:**

- Skeleton screens
- Progress indicators
- Estimated time (if long)
- Cancel option for long operations

---

### Accessibility

**WCAG 2.1 Level AA Compliance:**

- Sufficient color contrast (4.5:1)
- Keyboard navigation support
- Screen reader compatibility
- Alt text for images
- Form label associations
- Focus indicators visible

**Arabic/French Bilingual Support:**

- RTL layout for Arabic
- Language toggle in settings
- Translated content
- Localized date/number formats
- Cultural considerations

---

## 📋 DATA FLOW

### User Registration Flow

```
User → Submit Registration Form
  ↓
Backend → Validate Data
  ↓
Backend → Send SMS Verification Code
  ↓
User → Enter Code
  ↓
Backend → Verify Code → Create Account
  ↓
Backend → Send Welcome Email
  ↓
User → Redirect to Home
```

### Product Browsing Flow

```
User → Select Specialty
  ↓
Frontend → API: GET /specialties/{id}/products
  ↓
Backend → Query Database
  ↓
Backend → Return Product List + Stock Status
  ↓
Frontend → Render Product Cards
  ↓
User → View Products
```

### Order Placement Flow

```
User → Add Items to Cart → Review Cart
  ↓
User → Initiate Checkout
  ↓
Frontend → API: POST /orders/validate-cart
  ↓
Backend → Check Stock Availability
  ↓
Backend → Calculate Totals → Return Validation
  ↓
User → Enter Delivery Info → Select Payment
  ↓
User → Confirm Order
  ↓
Frontend → API: POST /orders
  ↓
Backend → Create Order → Decrement Stock
  ↓
Backend → Generate Order Number
  ↓
Backend → Send Confirmation Email/SMS
  ↓
Backend → Notify Admin
  ↓
User → View Order Confirmation
```

### Stock Update Flow (Admin)

```
Admin → Open Inventory Management
  ↓
Admin → Search Product → Update Stock
  ↓
Frontend → API: PATCH /products/{id}/stock
  ↓
Backend → Validate Permissions
  ↓
Backend → Update Stock Quantity
  ↓
Backend → Log Transaction
  ↓
Backend → Check Users with Alerts
  ↓
Backend → Send Notifications
  ↓
Admin → Confirmation Message
```

---

## 🚀 PRIORITY IMPLEMENTATION ORDER

### Phase 1: MVP (Minimum Viable Product) - 8 weeks

**Week 1-2: Foundation**

- Landing page (index.html)
- User registration (register.html)
- User login (login.html)
- Basic backend API setup
- Database schema

**Week 3-4: Core Features**

- Home page (home.html)
- Specialty listing (specialties.html)
- Product listing (specialty-products.html)
- Product detail (product-detail.html)

**Week 5-6: Shopping**

- Shopping cart (cart.html)
- Checkout flow (checkout.html)
- Order confirmation (order-confirmation.html)
- Payment integration (cash on delivery)

**Week 7-8: Orders & Profile**

- Order tracking (orders.html, order-detail.html)
- User profile (profile.html)
- Basic admin panel
- Testing and bug fixes

---

### Phase 2: Enhanced Features - 6 weeks

**Week 9-10: Product Management**

- Saved products (saved-products.html)
- Product notes (product-notes.html)
- Notifications (notifications.html)
- Search functionality (search-results.html)
- Enhanced filters and sorting

**Week 11-12: Admin Tools**

- Complete admin dashboard (admin-dashboard.html)
- Product management (products-management.html)
- Inventory management (inventory-management.html)
- Order processing (orders-management.html)

**Week 13-14: Polish & Optimization**

- Performance optimization
- Mobile responsiveness improvements
- Stock alert system
- Email/SMS notifications
- User testing feedback implementation

---

### Phase 3: Advanced Features - 4 weeks

**Week 15-16: Analytics & Reporting**

- Admin analytics (analytics.html)
- Business reports (reports.html)
- User activity tracking
- Sales dashboards
- Inventory forecasting

**Week 17-18: Additional Features**

- Multi-language support (Arabic)
- Bank transfer payment
- Bulk ordering
- Reorder functionality
- Advanced search filters
- Product recommendations

---

### Phase 4: Scale & Optimize - 2 weeks

**Week 19-20: Final Polish**

- Security audit
- Performance testing
- Load testing
- Bug fixes
- Documentation
- Training materials
- Go-live preparation

---

**END OF DOCUMENT**

This comprehensive requirements document serves as the foundation for developing a complete medical e-commerce mobile application tailored to the Algerian market. It provides detailed specifications for all pages, features, user flows, technical requirements, and implementation priorities to ensure successful project execution.# Medical E-Commerce Mobile Application - Complete Project Requirements
