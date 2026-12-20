# Repository Guidelines

## Project Structure & Module Organization

`server.js` mounts the Express routers and serves the browser UI from `public/`. API handlers live in `routes/`, while `lib/` contains pricing, GST, coupon, inventory, ledger, invoice and storage logic. Shop settings and rate tables live in `config.js`. The application persists records in `data/db.json`. Browser scripts and styles are in `public/js/` and `public/css/`. See `docs/architecture.svg` for the module map.

## Development Commands

- `npm install` installs the dependencies listed in `package.json`.
- `npm start` runs `node server.js`. The default port is 3000 and can be overridden with `PORT`.
- `npm test` currently exits with an error because no test suite is configured.

There is no separate build script.

## Coding Style & Naming

Use two-space indentation, semicolons and single quotes in JavaScript, following the existing files. Use CommonJS `require` and `exports` for server modules. Name functions and variables in camelCase and keep module filenames lowercase, such as `pricing.js`. No formatter or linter is configured.

## Testing Guidelines

There are no automated tests or coverage thresholds yet. When adding tests, place them in a clearly named `test/` directory and use names such as `pricing.test.js`. Cover coupon limits, mixed GST slabs, rounding, stock checks and Khata credit limits. Compare checkout totals with `computeInvoiceFigures()` when changing billing logic. Use a separate fixture for write tests to protect `data/db.json`.

## Commits & Pull Requests

Git history is unavailable in this checkout, so no established commit convention could be verified. Use a short imperative subject, such as `Fix invoice GST calculation`. In pull requests, describe the change, list verification steps, link relevant issues and include screenshots for UI changes.

## Security & Configuration

Avoid committing credentials or real customer data. Review the hardcoded admin key in `config.js` before deployment. JSON storage uses synchronous file writes, so avoid running multiple writers against the same file.
