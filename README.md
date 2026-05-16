# AtomQuest Hackathon 1.0 — In-House Goal Setting & Tracking Portal

## Important Fix in This Version

This version removes all external npm dependencies. The previous error:

```text
npm error Exit handler never called!
```

is an npm CLI/cache issue that can happen before project dependencies are even installed. To avoid that completely, this project is now a dependency-free static web app.

You do **not** need to run `npm install`.

## Easiest Way to Run

Open this file directly in your browser:

```text
index.html
```

That is enough. The portal will work fully in the browser.

## Recommended Local Server Option

Double-click:

```text
run_project.bat
```

Then open:

```text
http://localhost:5173
```

## If You Still Want to Use npm

This version has no dependencies, so `npm install` is optional.

```bash
npm install
npm run dev
```

If npm still shows the same error, it confirms the issue is with the installed npm on the machine, not this project. Use `index.html` or `run_project.bat` instead.

## Implemented Requirements

- Employee goal sheet creation
- Thrust area, goal title, description, UoM, target, and weightage
- Validation rules:
  - total weightage must be 100%
  - minimum 10% per goal
  - maximum 8 goals per employee
- Manager L1 approval workflow
- Manager inline edit for target, weightage, actual, and status
- Goal lock after approval
- Admin unlock intervention
- Shared departmental KPI push
- Quarterly achievement capture
- Planned vs actual tracking
- Status: Not Started / On Track / Completed
- Progress score formulas for Min, Max, Timeline, and Zero-based goals
- Check-in comments and feedback logs
- Completion dashboard
- Achievement report CSV export
- Audit trail
- Escalation log
- Notification hook simulation for email / Teams
- Analytics views: QoQ trends, status distribution, thrust-area distribution, manager effectiveness

## Demo Role Switching

Use the left sidebar dropdown:

- Employee: Ananya Sharma, Rohit Patil, Meera Iyer
- Manager: Karan Mehta, Neha Rao
- Admin / HR: HR Admin

## Data Storage

The app uses browser LocalStorage for demo persistence. This keeps hosting cost low and makes the project easy to run during hackathon evaluation.

To reset demo data, clear browser site data/localStorage for the page.

## Production Upgrade Path

For production, this static app can be upgraded with:

- Microsoft Entra ID SSO
- Backend API using Node.js / .NET / Python
- PostgreSQL / SQL Server database
- Microsoft Graph API for Teams and email notifications
- Central audit log table
- Azure Static Web Apps / Vercel / Netlify hosting
