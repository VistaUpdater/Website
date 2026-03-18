# Repository Guidelines

## Project Structure & Module Organization
This repository hosts the VistaUpdater website as a Jekyll-based static site. Top-level `.html` files such as `/index.html`, `/tools.html`, `/errors.html`, and `/opensource.html` are the main pages. Shared fragments live in `/_includes/`, currently including `/_includes/sidebar.html`. Styles and images are under `/assets/`; page styles are mainly in `/assets/index.css` and `/assets/sidebar.css`. Downloadable binaries and certificates are stored in `/tools/`. Deployment workflow configuration lives in `/.github/workflows/gh-pages.yml`.

## Build, Test, and Development Commands
Install dependencies with:

```sh
bundle install
```

Run the site locally with:

```sh
bundle exec jekyll serve
```

Build the production output with:

```sh
bundle exec jekyll build
```

Before opening a PR, run at least `bundle exec jekyll build` to catch Liquid, include, and path issues.

## Coding Style & Naming Conventions
Use 2-space indentation in HTML, CSS, and Liquid includes. Keep markup simple and compatible with static hosting; avoid adding framework tooling unless explicitly requested. Prefer descriptive, lowercase file names such as `tools.html` and `sidebar.css`. Reuse shared UI through `/_includes/` instead of duplicating markup across pages. When editing CSS, favor straightforward properties and test changes against legacy-friendly layouts.

## Testing Guidelines
There is no automated test suite in this repository yet. Validation is primarily manual:

```sh
bundle exec jekyll build
bundle exec jekyll serve
```

Then verify changed pages in a browser and confirm asset links, downloads, and sidebar navigation still work.

## Commit & Pull Request Guidelines
Recent history uses short Conventional Commit prefixes such as `chore:` and `refactor:`. Follow that style where practical, for example `fix: correct sidebar link spacing`. Keep commits focused on one change. PRs should include a brief summary, impacted pages or assets, manual verification steps, and screenshots for visible UI changes. Link any related issue or deployment context when applicable.
