# Family Pill Quest

A shared, gamified medicine tracker. Anyone with the link can open it, no login needed.
Hosted free on GitHub Pages. Data lives in a free Firebase Realtime Database.
Phone reminders come from the free ntfy app, triggered every ~5 minutes by GitHub Actions.

## Setup (about 15 minutes, all in the browser)

### 1. Database (Firebase, free)
1. Go to https://console.firebase.google.com, create a project (turn Analytics off).
2. Build > Realtime Database > Create database. Pick any location, start in **test mode**.
3. Open the **Rules** tab, paste the contents of `database.rules.json`, press Publish.
4. On the **Data** tab copy the URL at the top (https://...firebaseio.com).

### 2. Edit config.js
Paste the URL into `databaseURL`. Change `ntfyTopic` to something long and random.

### 3. GitHub
1. Create a new **public** repository (e.g. `pillquest`).
2. Upload everything in this folder (Add file > Upload files).
   If `.github/workflows/remind.yml` didn't upload, use Add file > Create new file, type the path
   `.github/workflows/remind.yml` and paste the file's contents.
3. Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
4. Your link will be `https://YOUR-USERNAME.github.io/pillquest/`. Share it with the family.
5. Actions tab > enable workflows > "Medicine reminders" > Run workflow once to test.

### 4. Phones
Install **ntfy** (Android / iPhone), tap +, subscribe to your topic. Allow notifications.
Add the website to the home screen for quick access.

## Good to know
- GitHub's scheduler can run late (sometimes 5-15 min). Keep a phone alarm as a backup.
- GitHub pauses scheduled jobs if the repo has no commits for 60 days. Re-enable under Actions if needed.
- The database is open to anyone who finds the URL, and a public repo shows it. Fine for a family;
  don't put anything sensitive in medicine names.
