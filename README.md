# CSE 134 Homework 6: Portfolio

A portfolio site built with [Eleventy](https://www.11ty.dev/) for recruiters and hiring managers who want to see what I've built and how to reach me.

- **Repository:** https://github.com/Heyo-world/_your-hw6-repo_
- **Deployed site:** _add your deployed URL_

## Build and preview

- **Node version tested:** _fill in the version you actually used (check with `node --version`; Eleventy needs 18 or newer)_
- **Install dependencies:** `npm install`
- **Build:** `npm run build`
- **Preview locally:** `npm start`, then open http://localhost:8080/
- **Output folder:** `_site/` (upload its contents to any static host, or have a host run `npm run build` and publish `_site`)

The dependency lockfile (`package-lock.json`) is committed so a fresh checkout installs the same versions.

## Project layout

```
eleventy.config.js         Eleventy settings (input src/, output _site/)
package.json               dependencies and npm scripts
src/
  index.njk                Home                      -> /
  about.njk                About                     -> /about/
  projects.njk             Projects index            -> /projects/
  project-detail.njk       One template, one page per project -> /projects/<slug>/
  experiments.njk          Labeled demos             -> /experiments/
  contact.njk              Contact                   -> /contact/
  _data/
    site.json              name, tagline, contact links
    nav.json               navigation links (one line per page)
    projects.json          the project collection (the single content source)
  _includes/
    layouts/base.njk       shared page layout
    header.njk             shared header and navigation
    footer.njk             shared footer
  repo-activity.js         the Web Component used on project pages
  fact-panel.js            HW5 demo component, kept on the Experiments page
  style.css, theme.js, media/
```

## Rebuild checks (Parts 1 and 2)

**Shared layout (Part 1).** The navigation and footer come from `src/_includes/header.njk` and `src/_includes/footer.njk`, pulled in by `src/_includes/layouts/base.njk`. To check: edit the text in `footer.njk`, rebuild, and look at any two pages, for example:

- _Home: your deployed URL_
- _About: your deployed URL_/about/
- _Contact: your deployed URL_/contact/

**Collection (Part 2).** The collection source is `src/_data/projects.json`, and the shared detail template is `src/project-detail.njk`. To check: add one object to `projects.json` (with a unique `slug`, a `title`, `summary`, `description`, and `keywords`) and rebuild. The new project appears on the index and gets its own page, with no other edits.

- Index: _your deployed URL_/projects/
- Example detail page: _your deployed URL_/projects/project-one/

## What happens at build time, in the browser, and over the network

- **Build time (Eleventy):** every page's HTML, the navigation, the footer, the projects index, and one detail page per entry in `projects.json`. All of this is readable without JavaScript.
- **In the browser:** `theme.js` (theme switching), `repo-activity.js` (defines `<repo-activity>`, updates the page, and saves the compact/expanded choice in `localStorage`), and `fact-panel.js` on the Experiments page.
- **Network request at run time:** the `repo-activity` panel on a project page requests the latest commit from the GitHub API, and the Experiments page's fun facts widget requests a fact from the Useless Facts API. If a request fails, the visitor sees a message and can retry.

## Portfolio Walkthrough

_Part 4 answers must come from your own testing of the deployed site. The notes below are pointers to code you can cite; fill in what you actually observed. Number the answers and refer to specific URLs, files, or browser observations._

### 1. Visitor task and design decisions

- **Audience and task:** _Recruiters and hiring managers (edit if that's not your audience). A visitor comes to judge what I've built and whether a project is still being worked on._
- **Route:** Home -> "Selected projects" or the Projects nav link -> a project page -> the "Is this project still active?" panel -> "Open the repository". _Add the contact step if you want._
- **Why the component is there:** it is on the project detail pages (`src/project-detail.njk`) because that is where a visitor evaluates one project. It shows the repository's latest commit and links to the code. _Put this in your own words._
- **Files:** shared layout `src/_includes/layouts/base.njk` (with `header.njk` and `footer.njk`), page content in `src/*.njk`, project data in `src/_data/projects.json`, component in `src/repo-activity.js`.
- **Build time vs. browser:** Eleventy generates all the HTML when the site is built. In the browser, the component requests the latest commit, updates its own elements, and remembers the compact setting.

### 2. Testing and failure recovery

_Fill in from your deployed site (project page with a `repo` set):_

- **Success:** _what the panel showed after loading (message, date, links, status text)._
- **Blocked request:** _what you did in DevTools (Network -> Offline), and what the visitor saw._ Relevant code: the `catch` block in `loadActivity()` in `src/repo-activity.js`, which shows an error status and changes the button to "Try again".
- **Retry:** _what happened after going back online and pressing "Try again"._
- **JavaScript disabled:** _what you could still read and use._ Relevant markup: the `<noscript>` block in `src/project-detail.njk` with a plain link to the repository, plus all build-time HTML.

### 3. Technical explanation (option A: Static rendering)

_Edit to match the page you choose._ The detail page `/projects/project-one/` is generated when `npm run build` runs: `src/project-detail.njk` uses Eleventy pagination over `src/_data/projects.json` and writes one HTML file per entry (for example `_site/projects/project-one/index.html`). Before JavaScript runs, a visitor can read the navigation, the project's title, description and keywords, the "Back to all projects" link, the footer, and the `<noscript>` link to the repository. The latest-commit information is not in that HTML: it appears only after the browser runs `repo-activity.js` and the GitHub request succeeds.

### 4. Response to a changed requirement

_Choose scenario A, B, or C and answer the prompts from the assignment: the design decision, the technical approach (which files change and how), one tradeoff, and how you would test it. Write this in your own words._

### 5. Evaluate an AI code review

1. Choose a short excerpt from `base.njk`, `project-detail.njk`, or `repo-activity.js` that you are comfortable sharing.
2. Give it to an AI assistant with the prompt from the assignment.
3. Save a readable screenshot to `docs/` and embed it here:

   `![AI code review response](docs/ai-review.png)`

4. Answer: what did the AI recommend, and what in the repository supports or contradicts it? Would you adopt, revise, or reject it, and what would you test first?
