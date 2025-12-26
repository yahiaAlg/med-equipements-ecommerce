#!/bin/bash

# Create the project root directory
mkdir -p project-root

# Create public directory and files
mkdir -p project-root/public
touch project-root/public/favicon.ico
touch project-root/public/manifest.json

# Create assets directory and subdirectories/files
mkdir -p project-root/assets/css
touch project-root/assets/css/styles.css

mkdir -p project-root/assets/js
touch project-root/assets/js/bootstrap.bundle.min.js
touch project-root/assets/js/gsap.min.js
touch project-root/assets/js/app.js

mkdir -p project-root/assets/img

# Create pages directory and files
mkdir -p project-root/pages
touch project-root/pages/index.html
touch project-root/pages/specialties.html
touch project-root/pages/category.html
touch project-root/pages/search.html
touch project-root/pages/product.html
touch project-root/pages/cart.html
touch project-root/pages/checkout.html
touch project-root/pages/order-confirmation.html
touch project-root/pages/tracking.html
touch project-root/pages/help.html
touch project-root/pages/about.html
touch project-root/pages/terms-privacy.html

# Create auth directory and files
mkdir -p project-root/auth
touch project-root/auth/login.html
touch project-root/auth/signup.html
touch project-root/auth/reset-password.html
touch project-root/auth/verify-otp.html

# Create profiles directory and files
mkdir -p project-root/profiles
touch project-root/profiles/consumer-profile.html
touch project-root/profiles/professional-profile.html
touch project-root/profiles/clinic-manager-profile.html

# Create dashboards directory and files
mkdir -p project-root/dashboards
touch project-root/dashboards/consumer-dashboard.html
touch project-root/dashboards/professional-dashboard.html
touch project-root/dashboards/clinic-manager-dashboard.html

# Create components-templates directory and files
mkdir -p project-root/components-templates
touch project-root/components-templates/header.html
touch project-root/components-templates/footer.html
touch project-root/components-templates/product-list-template.html
touch project-root/components-templates/cart-drawer-template.html

# Create data-samples directory and files
mkdir -p project-root/data-samples
touch project-root/data-samples/products.json
touch project-root/data-samples/orders.json
touch project-root/data-samples/users.json

# Create README.md and LICENSE
touch project-root/README.md
touch project-root/LICENSE

# Inform the user
echo "Project structure created successfully:"
echo "/project-root"
echo "├── /public"
echo "│   ├── favicon.ico"
echo "│   └── manifest.json"
echo "├── /assets"
echo "│   ├── /css"
echo "│   │   └── styles.css"
echo "│   ├── /js"
echo "│   │   ├── bootstrap.bundle.min.js"
echo "│   │   ├── gsap.min.js"
echo "│   │   └── app.js"
echo "│   └── /img"
echo "├── /pages"
echo "│   ├── index.html"
echo "│   ├── specialties.html"
echo "│   ├── category.html"
echo "│   ├── search.html"
echo "│   ├── product.html"
echo "│   ├── cart.html"
echo "│   ├── checkout.html"
echo "│   ├── order-confirmation.html"
echo "│   ├── tracking.html"
echo "│   ├── help.html"
echo "│   ├── about.html"
echo "│   └── terms-privacy.html"
echo "├── /auth"
echo "│   ├── login.html"
echo "│   ├── signup.html"
echo "│   ├── reset-password.html"
echo "│   └── verify-otp.html"
echo "├── /profiles"
echo "│   ├── consumer-profile.html"
echo "│   ├── professional-profile.html"
echo "│   └── clinic-manager-profile.html"
echo "├── /dashboards"
echo "│   ├── consumer-dashboard.html"
echo "│   ├── professional-dashboard.html"
echo "│   └── clinic-manager-dashboard.html"
echo "├── /components-templates"
echo "│   ├── header.html"
echo "│   ├── footer.html"
echo "│   ├── product-list-template.html"
echo "│   └── cart-drawer-template.html"
echo "├── /data-samples"
echo "│   ├── products.json"
echo "│   ├── orders.json"
echo "│   └── users.json"
echo "├── README.md"
echo "└── LICENSE"
