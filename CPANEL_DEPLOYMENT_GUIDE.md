# SOFTTEX FASHIONS WEAR LIMITED
## cPanel Deployment & GitHub Auto-Deploy Guide
### Dual-Environment Setup (Localhost & cPanel) and Automated GitHub Webhook Deployment

This project is structured to run seamlessly on both **Localhost (XAMPP / Valet / Artisan Serve)** and **cPanel Shared Hosting** without manual configuration changes. It also includes an automated GitHub webhook endpoint so every push to `main` can automatically update your live cPanel server.

---

## 1. Dual-Environment Architecture (Localhost + cPanel)

- **Direct cPanel Root Support:** Root `.htaccess` and `index.php` files automatically and securely route incoming HTTP requests to the `public/` directory.
- **Security Hardening:** Direct browser access to `.env`, `.git`, `app/`, `vendor/`, and `storage/` is blocked at the Apache `.htaccess` level.
- **Pre-Built Frontend Assets:** All React 19 and CSS production assets (`public/build`) are tracked in Git, so you do **not** need Node.js or `npm` installed on your cPanel server.

---

## 2. Initial Setup on cPanel

### Step 1: Upload Files or Clone via Git
- **Option A (Archive Upload):** Upload `softtex-laravel-cpanel.tar.gz` via cPanel **File Manager** into `public_html` and **Extract**.
- **Option B (Git Version Control):** Clone `https://github.com/farukmail01-bit/softtexfashions.git` using cPanel **Git Version Control**.

### Step 2: Create & Import the Database
1. Open **MySQL Databases** in cPanel, create a new database and database user, and grant **ALL PRIVILEGES**.
2. Open cPanel **phpMyAdmin** and import `database/softtex_db_production.sql` (or run `php artisan migrate --force && php artisan db:seed --class=CmsDatabaseSeeder --force`).

### Step 3: Configure `.env`
1. Copy `.env.cpanel.example` to `.env`.
2. Set your production database credentials and deployment webhook secret:
   ```env
   APP_NAME="SOFTTEX FASHIONS WEAR LIMITED"
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://yourdomain.com

   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=yourcpanel_db_name
   DB_USERNAME=yourcpanel_db_user
   DB_PASSWORD=yourcpanel_db_password

   DEPLOY_SECRET=softtex_auto_deploy_key_2026
   DEPLOY_BRANCH=main
   ```

### Step 4: Folder Permissions
Ensure `storage/` and `bootstrap/cache/` have **775** or **755** permissions.

---

## 3. GitHub Auto-Deployment Webhook Setup

Whenever you push changes to the `main` branch on GitHub, GitHub notifies your cPanel endpoint to automatically pull and refresh the live site.

### Steps to Add the Webhook in GitHub:
1. Open your GitHub repository:
   `https://github.com/farukmail01-bit/softtexfashions`
2. Go to **Settings** -> **Webhooks** -> **Add webhook**.
3. Fill in the fields as follows:
   - **Payload URL:**
     `https://yourdomain.com/deploy.php`
     *(or `https://yourdomain.com/api/deploy-webhook`)*
   - **Content type:**
     `application/json` (required)
   - **Secret:**
     The `DEPLOY_SECRET` value from `.env` (default: `softtex_auto_deploy_key_2026`)
   - **SSL verification:**
     `Enable SSL verification` (if HTTPS/SSL is active)
   - **Which events would you like to trigger this webhook?**
     Select `Just the push event.`
   - **Active:**
     Checked.
4. Click **Add webhook**.

GitHub will send a test ping immediately and show a green check (`HTTP 200 OK`).

---

## 4. How the Automated Deployment Pipeline Works

Upon receiving a valid push webhook, the server executes these steps automatically:
1. **HMAC-SHA256 Signature Verification:** Validates the GitHub secret token and rejects unauthorized requests.
2. **Git Fetch & Reset:** Runs `git fetch origin main` and `git reset --hard origin/main` to pull the latest build cleanly.
3. **Database Migration:** Automatically executes `php artisan migrate --force` when new migrations exist.
4. **Cache Optimization:** Clears stale caches (`php artisan optimize:clear`) and rebuilds production config/route/view caches.
5. **Permission Self-Healing:** Ensures `storage/` and `bootstrap/cache/` permissions remain writable.
6. **Detailed Audit Log:** Records every deployment run in `storage/logs/deploy.log`.

---

## 5. Checking Deployment Status & Logs from Browser

You can inspect the latest deployment status directly from a browser without logging into cPanel:
- **Status URL:**
  `https://yourdomain.com/deploy.php?secret=softtex_auto_deploy_key_2026`
  *(or `https://yourdomain.com/api/deploy-webhook/status?secret=softtex_auto_deploy_key_2026`)*

This displays the current Git status, branch info, and the last 50 lines of `deploy.log`.

---

## 6. Default Admin Panel Credentials

- **Admin Panel URL:** `https://yourdomain.com/admin`
- **Email:** `admin@softtexfashions.com`
- **Password:** `softtex2026`
