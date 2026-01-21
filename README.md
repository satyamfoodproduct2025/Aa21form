# Drishti Digital Library

**Self Study Center Website with Admin Panel**

## 🌐 Live URLs
- **Website**: https://drishti-digital-library.pages.dev (after deployment)
- **Sandbox Preview**: https://3000-iy2807leitn3qz0t0l77o-c81df28e.sandbox.novita.ai

## 🔐 Admin Panel
- **URL**: /admin
- **Username**: Drishti
- **Password**: 8252487551

Admin features:
- Update site name, logo, tagline
- Manage hero slides
- Manage gallery images
- Update social media links
- Update address, phone, email
- Update Google Maps embed
- View contact form leads
- Change admin password

## ✨ Features
- Modern, attractive design
- Hero slider with auto-slide
- Shifts section (4 shifts display)
- Facilities section (6 facilities)
- Gallery section
- Pricing section
- Contact form with lead capture
- Google Maps integration
- Social media links
- WhatsApp floating button
- Fully responsive (2-column grid on mobile like desktop)
- Admin panel for content management

## 📄 Policy Pages (for Cashfree Payment Gateway)
- Terms & Conditions: /terms-and-conditions
- Privacy Policy: /privacy-policy
- Refund Policy: /refund-policy
- Shipping/Delivery Policy: /shipping-policy
- Contact Us: /contact-us

## 🛠️ Tech Stack
- **Frontend**: React + TypeScript + Vite
- **Backend**: Hono Framework
- **Database**: Cloudflare D1 (SQLite)
- **Styling**: Custom CSS (No framework)
- **Deployment**: Cloudflare Pages

## 📂 Project Structure
```
webapp/
├── src/
│   ├── pages/          # React pages
│   ├── styles/         # CSS styles
│   ├── types/          # TypeScript types
│   └── server/         # Hono API server
├── migrations/         # D1 database migrations
├── dist/              # Build output
├── wrangler.jsonc     # Cloudflare config
└── package.json
```

## 🚀 Deployment to Cloudflare

### Step 1: Create D1 Database
```bash
npx wrangler d1 create drishti-db
```
Copy the database_id and update `wrangler.jsonc`:
```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "drishti-db",
      "database_id": "YOUR_DATABASE_ID_HERE"
    }
  ]
}
```

### Step 2: Apply Migrations
```bash
# Apply to production database
npx wrangler d1 migrations apply drishti-db
```

### Step 3: Deploy to Cloudflare Pages
```bash
npm run build
npx wrangler pages project create drishti-digital-library --production-branch main
npx wrangler pages deploy dist --project-name drishti-digital-library
```

### Step 4: Configure D1 Binding in Cloudflare Dashboard
1. Go to Cloudflare Dashboard → Pages → drishti-digital-library
2. Settings → Functions → D1 database bindings
3. Add binding: Variable name = `DB`, Database = `drishti-db`

## 💳 Cashfree Payment Gateway Setup
To apply for Cashfree payment gateway, ensure these pages are accessible:
- Terms & Conditions
- Privacy Policy
- Refund & Cancellation Policy
- Shipping/Delivery Policy
- Contact Us with full address

## 🔧 Local Development
```bash
# Install dependencies
npm install

# Build the project
npm run build

# Apply migrations locally
npm run db:migrate:local

# Start development server
npm run dev:d1
```

## 📝 Environment Variables
For production, set these in Cloudflare Dashboard:
- No additional env variables required (D1 binding is configured)

## 👤 Default Admin Credentials
- **Username**: Drishti
- **Password**: 8252487551

⚠️ **Important**: Change the admin password after first login via Admin Panel → Change Password

## 📱 Mobile Responsive
- 2-column grid maintained on mobile (same as desktop)
- Smaller font sizes for mobile
- Optimized touch targets
- No horizontal scrolling

---
© 2026 Drishti Digital Library. All Rights Reserved.
