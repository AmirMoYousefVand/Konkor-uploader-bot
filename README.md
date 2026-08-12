# Parto Konkur Bot - Ultimate Edition

A comprehensive Telegram Bot for managing and distributing educational resources (Books, Videos, Notes, and Exams) tailored for students, powered by **Cloudflare Workers** and **Cloudflare D1** (Serverless SQL Database).

## 🌟 Features

### For Users (Students)
- **Deep Categorization**: Browse resources by specific Year, Field, Subject, Publisher, Teacher, Course, etc.
- **Smart Search**: Find specific files or topics quickly using the inline search function.
- **Favorites System**: Save important files to a personal favorites list for easy access.
- **Mandatory Channel Membership**: Enforces users to join specific Telegram channels before using the bot.
- **Support Integration**: Direct link to support or consultation reservations.

### For Administrators
- **In-Bot File Management**: Upload and index new PDFs, videos, and images directly from Telegram.
- **Dynamic Hierarchy**: 
  - Super Admins can add and remove regular Admins.
  - Granular permissions (e.g., allow an admin to add Books but not Videos).
  - Ability to rename admins for better tracking.
- **Live Analytics Dashboard**: View total users, file counts by category, and daily statistics (new users, daily views).
- **Broadcast System**: Send mass messages to all registered users natively through the bot.
- **Live Configurations**: Add/remove mandatory join channels and modify the support link directly from the panel without modifying the code.

---

## 🚀 Prerequisites

1. **Cloudflare Account**: You need an active Cloudflare account.
2. **Telegram Bot Token**: Obtain a bot token from [@BotFather](https://t.me/BotFather) on Telegram.

---

## 🛠 Deployment Instructions (Dashboard Method)

You can easily deploy this bot without using any command line tools directly from the Cloudflare Dashboard.

### 1. Create a D1 Database
1. Log in to your Cloudflare Dashboard.
2. Go to **Storage & Databases** -> **D1 SQL Database** in the sidebar.
3. Click **Create Database**.
4. Name your database (e.g., `partobot-db`) and click **Create**.
5. Once created, click on your database to view its details. **Copy the Database ID**, you will need it later.
6. Open the **Console** tab of your new database.
7. Copy the entire contents of the schema below and paste it into the console, then click **Execute**:

<details>
<summary>Click here to view the SQL Schema</summary>

```sql
CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY,
    username TEXT,
    first_name TEXT,
    last_name TEXT
);

CREATE TABLE IF NOT EXISTS daily_stats (
    date TEXT UNIQUE,
    new_users INTEGER DEFAULT 0,
    views INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS files (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    file_id TEXT,
    file_type TEXT,
    category TEXT,
    path_data TEXT,
    description TEXT,
    views INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS favorites (
    user_id INTEGER,
    file_id INTEGER,
    UNIQUE(user_id, file_id)
);

CREATE TABLE IF NOT EXISTS admins (
    user_id INTEGER UNIQUE,
    added_by INTEGER,
    permissions TEXT
);

CREATE TABLE IF NOT EXISTS sessions (
    user_id INTEGER UNIQUE,
    state TEXT,
    data TEXT,
    last_updated DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS settings (
    key TEXT UNIQUE,
    value TEXT
);
```

</details>

### 2. Create the Worker
1. Go to **Workers & Pages** in the Cloudflare sidebar.
2. Click **Create Application** -> **Create Worker**.
3. Name your worker (e.g., `parto-konkur-bot`) and click **Deploy**.
4. After deployment, click **Edit Code**.
5. Delete the default code and paste the entire contents of the provided `worker.js` file.
6. Click **Deploy** in the top right corner.
7. Click the **< Back** button to return to the Worker's overview page.

### 3. Bind the Database to the Worker
1. On your Worker's overview page, go to the **Settings** tab.
2. Select **Bindings** from the sidebar menu under Settings.
3. Click **Add** -> **D1 Database**.
4. Set the Variable name to exactly **`DB`**.
5. Select the database you created in step 1 from the dropdown menu.
6. Click **Deploy**.

### 4. Set Environment Variables
1. Still in the **Settings** tab, select **Variables and Secrets**.
2. Click **Add** under the Variables section.
3. Add the following variables:
   - Name: `BOT_TOKEN`
   - Value: `YOUR_TELEGRAM_BOT_TOKEN_FROM_BOTFATHER`
   - Click the **Encrypt** button for security.
4. Click **Add variable** again.
5. Add the Super Admins variable:
   - Name: `SUPER_ADMINS`
   - Value: `8123134273,7588775988` *(Replace with comma-separated Telegram User IDs)*
   - Click the **Encrypt** button.
6. Click **Deploy**.

### 5. Set Webhook
Finally, tell Telegram to send updates to your new Worker URL.
1. Find your Worker's URL on the overview page (it looks like `https://parto-konkur-bot.your-subdomain.workers.dev`).
2. Open your web browser and navigate to the following URL (replace the placeholders):
```text
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook?url=<YOUR_WORKER_URL>/<YOUR_BOT_TOKEN>
```
*Note: Make sure to include the `/<YOUR_BOT_TOKEN>` at the end of the URL for security as the bot expects it.*

---

## 🗄 Database Structure Overview

- **`users`**: Stores Telegram user information.
- **`daily_stats`**: Tracks new users and file views per day.
- **`files`**: Stores the actual Telegram `file_id` along with metadata (Year, Subject, Teacher, etc.) encoded in JSON format (`path_data`).
- **`favorites`**: Links a `user_id` to a specific file `id`.
- **`admins`**: Stores regular admins and their specific JSON-encoded permissions.
- **`sessions`**: Maintains the state-machine for user and admin multi-step interactions (e.g., adding a file or searching).
- **`settings`**: Key-value store for dynamic configurations like mandatory channels and support links.
