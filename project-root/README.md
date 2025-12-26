# Appromedic - Medical Supplies E-Commerce Platform

A mobile-first, front-end only web application for medical supplies and equipment.

## Project Structure

```
/public
├── /assets
│   ├── /css/styles.css      - Design tokens & mobile-first styles
│   ├── /js/app.js           - Vanilla JS application logic + GSAP
│   └── /img/                - Product images & logos
├── /pages                   - Main application pages
├── /auth                    - Authentication pages
├── /profiles                - User profile pages
├── /dashboards              - Role-based dashboards
├── /components-templates    - Reusable HTML templates
├── /data-samples            - JSON data files
└── manifest.json
```

## Tech Stack

- **HTML5** with semantic markup
- **Bootstrap 5** for responsive layout
- **GSAP** for animations
- **Vanilla JavaScript** (no frameworks)

## Features

- Mobile-first responsive design
- Product browsing by specialty
- Shopping cart with local storage persistence
- User authentication flows
- Order tracking
- Role-based dashboards (Consumer, Professional, Clinic Manager)
- GSAP animations for interactions

## Getting Started

1. Serve the files with any static server:

   ```bash
   npx serve public
   # or
   python -m http.server 8000 -d public
   ```

2. Open `http://localhost:8000/pages/index.html`

## Data Files

- `data-samples/products.json` - Product catalog
- `data-samples/orders.json` - Sample orders
- `data-samples/users.json` - User profiles

## Branding

Powered by [appromedic.com](https://appromedic.com)

https://poe.com/s/pUcEPUTnJg75SRr9rt55
