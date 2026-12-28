# WildDex

Read about any of 50 animals whenever you like, with one suggested each day. Read three short cards, answer three questions, keep your streak, and collect the animals you finish. WildDex is a web app that installs on a phone and works offline. It has no accounts, ads or tracking.

## Run it on Windows

You need Node.js 22 or newer. Open PowerShell and paste these one at a time:

```powershell
Expand-Archive "$HOME\Downloads\wilddex-web.zip" "$HOME\Documents"
cd "$HOME\Documents\wilddex-web"
npm install
npm run dev
```

Open the `http://localhost:5173/` address it prints. Press `Ctrl+C` to stop.

To open the project in VS Code, run `code .` in the same folder. If that isn't recognized, use **File → Open Folder**.

**Common mistakes**
- Use the folder `wilddex-web`, not your older `WildDex` or `WildDex2` projects.
- Run `npm install` before `npm run dev`, or you'll see "vite is not recognized."
- Don't add `--force` or `--legacy-peer-deps`. They caused the earlier version problems.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app and updates it as you edit |
| `npm test` | Runs 148 checks on the rules and content |
| `npm run build` | Makes the finished site in `dist` |
| `npm run preview` | Opens the finished site, including offline support |

While developing, Today has a **jump to tomorrow** button so you can test streaks and checkpoints. On the published site, add `?dev=1` to the address to see it. After using it, erase your progress or wait for the real date to catch up, because lessons can't be earned on an earlier day.

## Put it online

1. On github.com, create a new **public** repository named `wilddex-web`. Leave "Add a README" unticked, or the push will be rejected.
2. The project already has its Git history, so only connect it and upload. In PowerShell:

```powershell
cd "$HOME\Documents\wilddex-web"
git remote add origin https://github.com/rakanali870/wilddex-web.git
git push -u origin main
```

3. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Go to **Actions → Test and deploy → Run workflow**. The first automatic run may have failed because Pages wasn't on yet.
5. Open `https://rakanali870.github.io/wilddex-web/` on your phone.

To install it: on iPhone, open it in Safari, then **Share → Add to Home Screen**. On Android, open it in Chrome, then **menu → Add to Home screen** or **Install app**.

## Read next

- `docs/DOCUMENTATION.md`: what was built, why, and every tool used
- `docs/CONTENT_REVIEW.md`: which animal facts still need checking
- `docs/NEXT_STEPS.md`: ideas and prompts for building on this
- `SPEC.md`: the product rules
