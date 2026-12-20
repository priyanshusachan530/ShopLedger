# ShopLedger

ShopLedger is a Node.js and Express point-of-sale app for retail and wholesale shops. It supports GST billing, inventory, customer credit (Khata), printable invoices and shop reporting through a browser interface.

## Features

- Browse products, check sellable stock and place orders.
- Preview totals with HSN-based GST slabs and coupon discounts.
- Record Khata purchases and customer settlements with credit-limit checks.
- View and cancel orders, and open printable HTML invoices.
- Review dashboard metrics and GST reconciliation reports.

## Getting started

Install Node.js with support for `node:test` and npm. From the repository root, run

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). Stop the server with Ctrl+C.

## Configuration

`config.js` contains shop details, GST rates, coupon rules and inventory defaults. The server defaults to port 3000. To change it in PowerShell, run

```powershell
$env:PORT = "3001"
npm start
```

On macOS or Linux, use `PORT=3001 npm start`. The app reads the environment variable directly and does not automatically load a `.env` file.

## Project layout

| Path | Purpose |
| --- | --- |
| `server.js` | Express setup, static files and invoice route |
| `config.js` | Shop settings, GST slabs and coupons |
| `routes/` | Product, order, customer and report endpoints |
| `lib/` | Pricing, tax, invoices, inventory, ledger and storage logic |
| `public/` | Browser HTML, JavaScript and CSS |
| `data/db.json` | JSON database |
| `test/` | In-memory invoice and pricing tests |
| `docs/architecture.svg` | Architecture diagram, when available |

## API overview

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/products` | List products |
| GET | `/api/coupons` | List active coupons |
| POST | `/api/pricing/preview` | Preview cart totals |
| GET / POST | `/api/orders` | List or place orders |
| GET | `/api/orders/:id` | Retrieve an order |
| POST | `/api/orders/:id/cancel` | Cancel an order |
| GET | `/orders/:id/invoice` | Open a printable invoice |
| GET | `/api/customers` | List Khata accounts |
| POST | `/api/customers/:id/settle` | Record a settlement |
| GET | `/api/reports/dashboard` | Retrieve dashboard figures |
| GET | `/api/reports/gst-reconciliation` | Compare invoice and ledger figures |
| GET | `/api/admin/export` | Export data using the configured key |

For example, a pricing preview accepts JSON such as

```json
{"items":[{"id":1,"qty":2}],"coupon":"SAVE10"}
```

## Testing

```bash
node --test
```

Tests use the built-in Node.js test runner and in-memory fixtures. The `npm test` script currently reports that no test is specified. Add tests under `test/` using `*.test.js`.

## Billing and data

Checkout allocates coupon discounts across lines before calculating GST. Invoice calculations reuse checkout pricing so the figures follow the same slab and discount rules. Rates and coupon definitions come from the current configuration.

The app writes directly to `data/db.json`. Back it up before making changes and avoid multiple processes writing to the same file. Use synthetic data for development and tests.

## Security and limitations

This project is suited to local development. Before deployment, replace the hardcoded admin key, add authentication and authorization, validate incoming requests and use a database with transactional writes. Never commit real customer records, credentials or `.env` files. Review GST rules with an accountant before using invoices for live billing.

## Contributing

Use two-space indentation, single quotes and CommonJS modules for server code. Keep changes focused, add tests for billing changes and run `node --test` before submitting a pull request. Describe the change and include verification steps.
