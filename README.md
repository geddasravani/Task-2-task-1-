# Task-2-task-1-
task 1 with nunjucks ,gulps
Task 2 – Nunjucks + Gulp Project
A multi-page website built using Nunjucks as the HTML templating engine and Gulp as the task runner/bundler. The project compiles templates, minifies CSS/HTML, concatenates JS, and live-reloads the browser via BrowserSync.

Templating Engine — Nunjucks
Nunjucks (by Mozilla) was chosen as the templating engine for this project.

Why Nunjucks?
Supports template inheritance — a single layout.njk base file is extended by every page, so the navbar and footer are written only once.
Uses {% block %} tags to inject page-specific content into the base layout.
Supports partials — reusable components like navbar.njk and footer.njk are included with {% include %}.
Familiar Jinja2-style syntax, easy to read and maintain.
Project Template Structure
src/
├── templates/
│   ├── pages/
│   │   ├── index.njk        ← Home page
│   │   ├── about.njk        ← About page
│   │   └── contact.njk      ← Contact page
│   └── partials/
│       ├── layout.njk       ← Base layout (extends)
│       ├── navbar.njk       ← Navbar partial
│       └── footer.njk       ← Footer partial
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
Every page extends the base layout like this:

{% extends "partials/layout.njk" %}

{% block title %}Home — My Project{% endblock %}

{% block content %}
  <h1>Welcome!</h1>
{% endblock %}
Task Runner / Bundler — Gulp
Gulp was chosen as the task runner for this project.

Why Gulp?
Simple, code-based configuration via gulpfile.js (no complex config files).
Handles all build steps in one place: compile Nunjucks → minify HTML → process CSS → concatenate JS → copy assets.
BrowserSync integration gives instant live reload on file save.
The watch task monitors source files and re-runs only what changed.
What Gulp Does in This Project
Gulp Task	What It Does
nunjucks	Compiles .njk templates → .html files in dist/
styles	Copies & minifies CSS into dist/assets/css/
scripts	Concatenates & minifies JS into dist/assets/js/
assets	Copies images/fonts into dist/assets/
clean	Deletes the dist/ folder before each fresh build
serve	Starts BrowserSync dev server + watches for changes
build	Runs clean → nunjucks → styles → scripts → assets
Dependencies
All dependencies are listed in package.json under devDependencies:

Package	Version	Purpose
gulp	^4.x	Task runner core
gulp-nunjucks-render	^2.x	Compiles Nunjucks templates
gulp-htmlmin	^5.x	Minifies HTML output
gulp-concat	^2.x	Concatenates JS files
gulp-clean-css	^4.x	Minifies CSS
browser-sync	^3.x	Live reload dev server
del	^6.x	Cleans dist/ folder
How to Install Dependencies
Make sure you have Node.js (v16 or above) installed. Download from nodejs.org if needed.

1. Open the project folder in your terminal
cd C:\Users\Sravanth\Downloads\task2-project
⚠️ Make sure your terminal is inside the folder that contains package.json before running any npm commands.

2. Install all dependencies
npm install
This reads package.json and downloads all packages into the node_modules/ folder. Wait for it to fully complete — you will see a message like added 250 packages.

How to Run the Project
Development mode (live reload)
npm start
This runs the gulp default task which:

Cleans the dist/ folder
Compiles all Nunjucks templates to HTML
Processes CSS and JS
Starts a BrowserSync server at http://localhost:3000
Watches for file changes and auto-reloads the browser
Production build (no server)
npm run build
This compiles everything into the dist/ folder ready for deployment. Upload the contents of dist/ to any static host.

Output Structure
After running npm start or npm run build, the dist/ folder is generated:

dist/
├── index.html
├── about.html
├── contact.html
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
Common Errors & Fixes
Error	Fix
ENOENT: no such file or directory, package.json	Run cd into the correct project folder first
npm start fails immediately	Run npm install first and wait for it to finish
gulp: command not found	Run npm install again — gulp is missing from node_modules
Port 3000 already in use	Close other terminals or change the port in gulpfile.js
Tech Stack Summary
HTML Templating → Nunjucks (.njk)
Task Runner → Gulp 4
CSS → Plain CSS3 (processed by gulp-clean-css)
JavaScript → Vanilla JS (concatenated by gulp-concat)
Dev Server → BrowserSync (live reload)
Package Manager → npm
