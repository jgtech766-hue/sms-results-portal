# Systematic Free Deployment Guide (Railway) - SMS Results Portal

Follow these steps **exactly in order**. Do not skip any.

---

## STEP 0: Prerequisites (Do this first)

You need:
- A free GitHub account (https://github.com)
- The project files (you already have them in this workspace)
- 15-25 minutes

---

## STEP 1: Push the Code to GitHub

1. Open a new terminal / run these commands one by one:

```bash
cd /home/user/sms-results-portal

# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Complete SMS Results Portal - All 10 phases"

# Create a new repo on GitHub first (go to github.com → New repository → name it "sms-results-portal")
# Then connect and push (replace YOUR_USERNAME with your GitHub username)

git remote add origin https://github.com/YOUR_USERNAME/sms-results-portal.git
git branch -M main
git push -u origin main
```

**Important**: Create the GitHub repo first at https://github.com/new before running the push commands.

After this step, your code should be visible at:
https://github.com/YOUR_USERNAME/sms-results-portal

---

## STEP 2: Create Account on Railway (Free)

1. Go to: https://railway.app
2. Click "Login" → "Continue with GitHub"
3. Authorize Railway

You now have a free account (no credit card required for the hobby plan).

---

## STEP 3: Deploy the Backend + Database on Railway

1. On Railway dashboard, click the big **"New Project"** button.
2. Choose **"Deploy from GitHub Repo"**.
3. Select the repo you just pushed (`sms-results-portal`).
4. Railway will start creating a service.

Now configure it properly:

### A. Set Root Directory for Backend
- Click on the new service that was created.
- Go to **Settings** tab.
- Under **Source**, set:
  - **Root Directory**: `server`

### B. Add MySQL Database (Free)
- In the same project (left sidebar), click **"New"** (top right).
- Select **"Database"** → **"Add MySQL"**.
- Railway will provision a free MySQL database.
- Click on the MySQL service → **Variables** tab.
- You will see variables like:
  - `MYSQLHOST`
  - `MYSQLPORT`
  - `MYSQLUSER`
  - `MYSQLPASSWORD`
  - `MYSQLDATABASE`

**Copy these values** — you will need them in the next step.

### C. Add Environment Variables to the Server Service
Go back to your **server** service → **Variables** tab → **Add Variable** (add all of these):

```env
NODE_ENV=production
PORT=3000

# Database (copy from the MySQL service you just added)
DB_HOST=   ← paste MYSQLHOST here
DB_PORT=3306
DB_NAME=   ← paste MYSQLDATABASE here
DB_USER=   ← paste MYSQLUSER here
DB_PASSWORD=   ← paste MYSQLPASSWORD here

# JWT - MAKE THESE LONG AND RANDOM (very important for security)
JWT_ACCESS_SECRET=ChangeThisToAVeryLongRandomStringAtLeast32CharactersLong1234567890
JWT_REFRESH_SECRET=AnotherDifferentVeryLongRandomStringAtLeast32CharactersLong9876543210

JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# School Info
SCHOOL_NAME=Example High School
SCHOOL_ADDRESS=123 School Road, City
SCHOOL_PHONE=+233 00 000 0000
SCHOOL_EMAIL=info@school.edu.gh

# Base URL - IMPORTANT: Change this AFTER you get your live URL
BASE_URL=https://your-app-name.up.railway.app
```

Click **Deploy** (or it may deploy automatically).

---

## STEP 4: Get Your Live Backend URL

After deployment succeeds:
- Click on your **server** service.
- Go to the **Deployments** tab or main page.
- You will see a URL like:
  `https://sms-results-portal-server-production.up.railway.app`

**Copy this URL**. We will use it in two places:
- Update `BASE_URL` in variables (do it now)
- For frontend later

Update the `BASE_URL` variable in Railway with your real URL, then redeploy.

---

## STEP 5: Seed the Database (Add Test Data)

After the backend is deployed and healthy:

### Option A (Easiest) - Use Railway One-off Command

1. In Railway, click your **server** service.
2. Go to **Settings** → **Deploy**.
3. Scroll to **One-off Command** or use the **Shell** / **Console** if available.
4. Run this command:

```bash
npm run db:seed
```

This will insert the test classes, subjects, term, and the admin user.

### Option B - If One-off doesn't work
You can also run the raw SQL:
- Download `server/db/schema.sql` from your GitHub
- Use a tool like **TablePlus**, **MySQL Workbench**, or Railway's database viewer to run it.

---

## STEP 6: Test the Live Backend

Use any of these methods:

### Method 1: Browser (simple test)
Go to:
`https://your-live-url.up.railway.app/health`

You should see: `{"status":"ok","phase":"3 - Authentication System"}`

### Method 2: Login Test (Recommended)

Use **Thunder Client** (VS Code extension) or **Postman** or even curl:

**POST** request to:
`https://your-live-url.up.railway.app/api/auth/login`

Body (raw JSON):
```json
{
  "email": "admin@school.edu.gh",
  "password": "Admin@1234",
  "role": "admin"
}
```

**Expected result**: You should get back `accessToken` and user object.

If you get this, authentication is working live!

---

## STEP 7: Deploy the Frontend (React Client) - Optional but Recommended

1. In the same Railway project, click **"New"** → **"Deploy from GitHub Repo"** again.
2. Select the same repo.
3. Configure the new service:
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npx serve -s dist`   (or use Railway's static site feature)

4. Add this environment variable:
   ```
   VITE_API_URL=https://your-backend-live-url.up.railway.app/api
   ```

5. Deploy.

Your frontend will be at another URL like:
`https://sms-results-portal-client-production.up.railway.app`

---

## STEP 8: Final Live Testing

1. Open your frontend URL.
2. Go to `/login`
3. Login with:
   - Email: `admin@school.edu.gh`
   - Password: `Admin@1234`
   - Role: Admin

You should be logged in and see the admin dashboard.

---

## Common Issues & Fixes

| Problem                        | Fix |
|--------------------------------|-----|
| 401 on login after deploy      | Make sure JWT secrets are long (>32 chars) and redeploy |
| Database connection error      | Double-check DB_HOST, DB_PASSWORD from Railway MySQL plugin |
| Frontend can't call backend    | `VITE_API_URL` must be exactly your backend URL + `/api` |
| BASE_URL wrong                 | Update BASE_URL in server variables to your actual Railway URL |
| Seed not running               | Run `npm run db:seed` as one-off command in Railway |

---

## You're Done!

Your full system (with working login for 4 roles, score entry, report cards, etc.) is now live for free.

**Your live URLs will look like**:
- Backend: `https://xxx.up.railway.app`
- Frontend: `https://yyy.up.railway.app`

Bookmark them.

If you run into any error during these steps, copy the exact error message and paste it here — I will help you fix it immediately.

You have successfully deployed a complete School Results Portal for free.
