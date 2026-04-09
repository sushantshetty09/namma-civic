# Namma Civic

A simple, static-site hub for local civic information and tools in Bengaluru. 
This project focuses on a clean separation of concerns with a shared UI design system and decoupled app pages.

## Directory Structure

```text
namma-civic/
├── index.html                   ← Hub homepage
├── shared/
│   ├── css/
│   │   └── global.css           ← Single shared stylesheet with design tokens
│   └── images/
│       └── logo.svg             ← Namma Civic SVG logo
├── apps/
│   ├── news/
│   │   └── index.html           ← Local Bengaluru news aggregator page
│   ├── contacts/
│   │   └── index.html           ← BBMP/BESCOM/emergency contacts directory
│   └── report/
│       └── index.html           ← Simple civic issue report form
└── README.md                    ← Documentation
```

## Setup & Running

This is a purely static site. No backend or build step is required.
To view the site locally, you can use any static server or simply double-click the `index.html` file in your browser.

Example using NPX / `serve`:
```bash
npx serve .
```

## Adding New Apps

To add a new app to Namma Civic:
1. Create a new folder inside `apps/` (e.g. `apps/volunteer`).
2. Add an `index.html` file in that folder.
3. Link to `../../shared/css/global.css` for styling.
4. Update the navigation links in the header across the existing HTML files to include your new app.
