# ForgeTogether

**Different disciplines. One direction: building what's next.**

ForgeTogether is an interdisciplinary engineering collaboration platform concept for students, researchers, independent builders and professional engineers. It helps people discover projects, identify the expertise needed, and find potential collaborators across engineering disciplines.

## What is included

- Responsive landing page and project discovery board.
- Search by project title, description, discipline and skills.
- Filters for discipline and project stage.
- Project submission form.
- Project detail view and demo interest interaction.
- Six sample interdisciplinary project listings.
- Contribution guidance, issue templates and a proposed database schema.

## Run locally

No build tools or package installation are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Use **Post a project** to add a project.
4. Search and filter the project board.

You can also run a local static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy with GitHub Pages

1. Create a GitHub repository named `forgetogether` (or another name).
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Important: current functionality and limitations

This release is a **front-end MVP/demo**, not yet a production multi-user platform.

- Projects created in the form are stored in the current browser using `localStorage`.
- Data is not shared between different users, browsers or devices.
- The interest button is a demo interaction; it does not send a message or create a real membership request.
- There is no authentication, server database, file upload, moderation or real-time collaboration yet.
- The contact link is an optional external link supplied by the project creator.

The `docs/DATABASE_SCHEMA.sql` file is a starting point for a future Supabase/PostgreSQL backend. Do not treat the schema alone as a connected backend.

## Suggested next development milestones

1. **Accounts and profiles:** sign up, sign in, profile, engineering discipline, skills, experience and portfolio links.
2. **Shared project database:** replace browser storage with PostgreSQL/Supabase.
3. **Team formation:** join requests, project roles, approvals and team membership.
4. **Collaboration workspace:** project updates, milestones, task board, comments and document links.
5. **Trust and safety:** report project/user, moderation, rate limits and privacy controls.
6. **Launch readiness:** accessibility review, automated tests, security review and deployment pipeline.

## Repository structure

```text
forgetogether/
├── index.html
├── styles.css
├── app.js
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── .gitignore
├── .github/
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.md
│       └── feature_request.md
└── docs/
    ├── PRODUCT_OVERVIEW.md
    ├── ROADMAP.md
    └── DATABASE_SCHEMA.sql
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Suggestions, bug reports, accessibility improvements and new project ideas are welcome.
