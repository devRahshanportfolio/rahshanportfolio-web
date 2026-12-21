# RN — Production Deployment Guide (Hostinger + TiDB MySQL + Cloudinary)

## 1. Environment Variables (`.env`)

Copy `.env.example` to `.env` (locally) or paste these variables into **Hostinger hPanel → Node.js / Web App → Environment Variables**:

```env
# TiDB Cloud MySQL (use EITHER DATABASE_URL OR individual TIDB_* vars)
DATABASE_URL=mysql://USER:PASSWORD@gateway01.REGION.prod.aws.tidbcloud.com:4000/DATABASE_NAME
TIDB_SSL=true

# Cloudinary (Images & Video Uploads from /admin)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Admin Panel Auth
JWT_SECRET=a-long-random-32-plus-character-secret
ADMIN_EMAIL=admin@rn-training.com
ADMIN_PASSWORD=YourStrongPassword123!

# Production Site URL
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

> **Automatic Database Setup:** On the first request to your site or `/admin`, the app automatically creates all TiDB MySQL tables (`site_settings`, `programs`, `benefits`, `process_steps`, `results`, `faqs`, `insights`, `legal_pages`, `inquiries`, `admins`) and seeds the initial RN content and admin user.

## 2. Running Locally

```bash
npm install
npm run dev
```

- Public Website: `http://localhost:3000`
- Admin Dashboard: `http://localhost:3000/admin`

## 3. Deploying to Hostinger (Node.js Web App / Cloud / VPS)

1. Push this project to your GitHub repository (or upload the project files excluding `node_modules` and `.next`).
2. In **Hostinger hPanel → Websites → Add Website → Node.js Web App** (or connect GitHub):
   - **Node.js Version**: `20` or `22`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
3. Add all environment variables from Section 1 in Hostinger's Environment Variables panel.
4. Click **Deploy**. Once live, open `https://yourdomain.com/admin` and log in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

