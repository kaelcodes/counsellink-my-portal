# Local development setup — CounselLink Student Portal

This is the Angular 8 Student portal used by students to book, manage, and track their guidance counseling appointments.

---

## 1. Prerequisites

| Tool | Required version | Notes |
|---|---|---|
| Node.js | **14.20.0 exactly** | `package-lock.json` is lockfile version 1 — it breaks on Node 16+. Use [nvm-windows](https://github.com/coreybutler/nvm-windows) to pin the version. |
| npm | **6.14.17** | Comes bundled with Node 14.20.0. Verify: `npm -v` |
| Angular CLI | **8.3.9** | Installed locally in `node_modules` — do not install globally. Use `npx ng` or `node_modules/.bin/ng`. |

Verify after installing Node:
```powershell
node -v   # v14.20.0
npm -v    # 6.14.17
```

---

## 2. Clone the repository

```powershell
git clone https://github.com/dabyong/counsellink-student-side.git
cd counsellink-student-side
git checkout feature/frontend/accepted-guidance-sa04
```

---

## 3. Install dependencies

```powershell
npm ci
```

Use `npm ci` — do not run `npm install` as it may update the lockfile.

---

## 4. Run against the API

### Option A — your local API (recommended)

Start the API first following `LOCAL_DEV_SETUP.md` in the `CounselLinkDev-API` repo.
Then start the Student portal pointing to your local API:

```powershell
npx ng serve --proxy-config proxy.synthetic.json --port 4800
```

Edit `proxy.synthetic.json` temporarily to point `target` at your local API URL (e.g. `https://localhost:<port>`) before serving. Do not commit that change.

### Option B — shared synthetic staging (no local API needed)

```powershell
npx ng serve --proxy-config proxy.synthetic.json --port 4800
```

`proxy.synthetic.json` already points to the approved staging origin — no changes needed.

---

## 5. Open the app

Navigate to `http://localhost:4800` in your browser.

Log in with a fictional Student account. The portal includes:
- Book, edit, cancel and confirm appointments
- View appointment and reschedule history
- Accept or decline V2 reschedule proposals
- View follow-up appointments
- Guidance session area (protected same-origin integration)

---

## 6. Build

```powershell
node --max_old_space_size=8192 node_modules/@angular/cli/bin/ng build
```

For a production build add `--prod`. Output goes to `dist/`.

---

## 7. Branching rules

- Branch off `feature/frontend/accepted-guidance-sa04` for all new work.
- Use `feature/frontend/<topic>` for features, `fix/frontend/<topic>` for fixes, `docs/<topic>` for documentation.
- Do **not** change `package.json`, `package-lock.json`, `browserslist`, `angular.json`, or `tsconfig.json` without coordinated review.
- Do **not** commit real student records or credentials anywhere.
- Open a PR when ready; the owner reviews and merges.

---

## 8. Project structure

```
counsellink-student-side/
  src/
    app/
      guidance/                        ← Guidance session area (appointment history, session reads)
      appointment*/                    ← Booking, confirmation, reschedule, cancellation
      follow-up*/                      ← Follow-up appointment flows
      sport-borrow-list/               ← Existing campus surface (unrelated to guidance)
      ...
  proxy.synthetic.json                 ← API proxy config
```

---

## Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| `npm ci` fails with engine errors | Wrong Node version | Install Node 14.20.0 exactly via nvm-windows |
| `Cannot find module '@angular/cli'` | `node_modules` missing | Run `npm ci` |
| API calls return 0 / network error | Proxy not hitting API | Check `proxy.synthetic.json` target URL and confirm API is running |
| Karma test failures on sport module | Known pre-existing issue | Documented — does not block guidance development |
| AOT build warning | Known, documented | Ignore — does not affect the build |
