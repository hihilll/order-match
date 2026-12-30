const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const html = fs.readFileSync(__dirname + "/zh.html", "utf8");
const ids = new Map();
function element() {
  return {
    children: [], value: "", checked: true, hidden: false,
    append(child) { this.children.push(child); },
    replaceChildren() { this.children.length = 0; },
    focus() {},
  };
}
for (const [, id] of html.matchAll(/ id="([^"]+)"/g)) ids.set(id, element());
const get = (name) => ids.get(name);
const sandbox = {
  document: { getElementById: get, createElement: element },
  location: { protocol: "file:" },
  confirm: () => true,
};
vm.runInNewContext(html.split("<script>")[1].split("</script>")[0], sandbox);
assert.ok(get("save").hidden);
get("sample").onclick();
const table = () => get("body").children.map(r => r.children.map(c => c.textContent));
assert.deepEqual(table().map(r => [r[0], r[1], r[4]]), [
  ["少收", "WEB-402", "-10.00"],
  ["多收", "WEB-403", "10.00"],
  ["多行合计相符", "WEB-404", "0.00"],
]);
assert.equal(get("hint").textContent, "第 1–3 项，共 3 项");
get("only").checked = false;
get("only").onchange();
assert.equal(table()[0][1], "00128");
get("find").value = "web-404";
get("find").oninput();
assert.equal(table().length, 1);
get("paid").value = "甲,12.00\n乙,1.456";
get("run").onclick();
assert.match(get("err").textContent, /收款明细第 2 行/);
assert.ok(get("report").hidden);
get("orders").value = "甲,0\n乙,9\n乙,1";
get("paid").value = "丙,0\n乙,9.99";
get("run").onclick();
assert.deepEqual(table().map(r => r[0]), ["缺收款记录", "少收 · 多行", "缺订单记录"]);
get("reset").onclick();
assert.equal(get("paid").value, "");
assert.ok(get("report").hidden);
console.log("OK: Chinese sample, filters, input errors, missing rows and reset.");
