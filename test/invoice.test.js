const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const cases = [
  {
    id: 1001, coupon: '', items: [
      { id: 1, name: 'Rice', price: 500, qty: 2, hsn: '1006' },
      { id: 2, name: 'Ghee', price: 500, qty: 1, hsn: '0405' }
    ],
    invoice: [1500, 0, 110, 1610, [5, 12]],
    checkout: [1500, 0, 110, 1610, [5, 12]]
  },
  {
    id: 1002, coupon: 'SAVE10', items: [
      { id: 1, name: 'Rice', price: 1000, qty: 1, hsn: '1006' }
    ],
    invoice: [1000, 100, 45, 945, [5]],
    checkout: [1000, 100, 45, 945, [5]]
  },
  {
    id: 1004, coupon: 'SAVE10', items: [
      { id: 2, name: 'Ghee', price: 1120, qty: 2, hsn: '0405' }
    ],
    invoice: [2240, 150, 250.8, 2340.8, [12]],
    checkout: [2240, 150, 250.8, 2340.8, [12]]
  },
  {
    id: 1008, coupon: '', items: [
      { id: 3, name: 'Tea', price: 1000, qty: 1, hsn: '0902' }
    ],
    invoice: [1000, 0, 180, 1180, [18]],
    checkout: [1000, 0, 180, 1180, [18]]
  }
];

function figures(result, rows) {
  return [result.subtotal, result.discount, result.tax, result.total,
    rows.map(row => row.gstPercent)];
}

for (const order of cases) {
  test('CURRENT BEHAVIOUR: invoice for #' + order.id, () => {
    const printed = invoice.computeInvoiceFigures(order);
    const checkout = pricing.computeTotals(order.items, order.coupon);
    assert.deepEqual(figures(printed, printed.rows), order.invoice);
    assert.deepEqual(figures(checkout, checkout.lines), order.checkout);
    assert.equal(printed.cgst + printed.sgst, printed.tax);
  });
}

test('Invoice matches checkout for mixed slabs and capped SAVE10', () => {
  const items = [
    { id: 1, name: 'Rice', price: 1120, qty: 1, hsn: '1006' },
    { id: 2, name: 'Ghee', price: 1120, qty: 1, hsn: '0405' }
  ];
  const checkout = pricing.computeTotals(items, 'SAVE10');
  const printed = invoice.computeInvoiceFigures({ items, coupon: 'SAVE10' });
  for (const key of ['subtotal', 'discount', 'tax', 'cgst', 'sgst', 'total']) {
    assert.equal(printed[key], checkout[key], key);
  }
  assert.deepEqual(printed.rows.map(row => [row.gstPercent, row.lineTax]),
    checkout.lines.map(line => [line.gstPercent, line.tax]));
});

test('Printable invoice renders without a reconciliation warning', () => {
  const order = cases[1];
  const checkout = pricing.computeTotals(order.items, order.coupon);
  const html = invoice.render({ ...order, total: checkout.total });
  assert.ok(html.includes(checkout.total.toFixed(2)));
  assert.ok(!html.includes('Accountant Reconciliation Notice'));
});
