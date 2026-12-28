// Run with Node.js 18+ from a clean checkout. No packages required.
const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const file = (name) => fs.readFileSync(__dirname + "/" + name, "utf8");
const context = {
  document: {
    getElementById: () => ({ append() {} }),
    createElement: () => ({}),
  },
};
vm.runInNewContext(
  file("index.html").split("<script>")[1].split("</script>")[0],
  context,
);
const { read, compare, money } = context;
const a = read(file("examples/orders.tsv")),
  b = read(file("examples/payments.tsv"));
assert.equal(a.total, 42400);
assert.equal(b.total, a.total);
const demo = compare(a, b);
assert.equal(demo.pending, 3);
assert.equal(
  demo.rows.map((x) => x[0]).join("|"),
  "Matched|Underpaid|Overpaid|Multiple rows|Matched",
);
assert.equal(demo.rows[0][1], "00128");
assert.equal(demo.rows[1][4], -1000);
assert.equal(demo.rows[2][4], 1000);
const r = compare(
  read("x,0.10\nx,0.20\ny,-10\nz,0\n90071992547409939,1"),
  read("x,0.30\ny,-9.99\nZ,0\n90071992547409939,1"),
);
assert.equal(r.pending, 4);
assert.equal(r.rows[0][4], 0);
assert.equal(money(r.rows[1][4]), "0.01");
assert.equal(money(-1), "-0.01");
assert.equal(r.rows[2][0], "Missing payment");
assert.equal(r.rows[4][0], "Missing order");
assert.equal(r.rows[3][1], "90071992547409939");
for (const item of [
  "A,1.001",
  "A,",
  "B,0,2",
  "1.24E+12,3",
  "A,1e8",
  "A,NaN",
  "A,99€",
  ",4",
  "Order,Amount",
])
  assert.throws(() => read(item));
const many = Array.from({ length: 10000 }, (_, i) => i + ",0.01").join("\n");
assert.equal(read(many).total, 10000);
assert.throws(() => read(many + "\nX,1"));
assert.equal(compare(read(many), read(many)).pending, 0);
console.log(
  "OK: balanced example, refunds, split payments, ID integrity, validation, 10,000 rows per side.",
);
