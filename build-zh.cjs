const fs = require("node:fs");
const path = require("node:path");
const file = name => path.join(__dirname, name);
let page = fs.readFileSync(file("index.html"), "utf8").replace(/\r\n/g, "\n");
function translate(source, target) {
  if (!page.includes(source)) throw Error("English source changed: " + source);
  page = page.replaceAll(source, () => target);
}
translate('lang="en"', 'lang="zh-CN"');
translate('Order Match Free | Offline reconciliation', 'Order Match 免费版 | 订单与收款离线对账');
translate('Compare order and payment IDs from two spreadsheets offline. Spot missing, split, short and excess payments even when totals match. Try a free example.', '从 Excel 或 WPS 复制订单号和金额，在浏览器里逐单核对少收、多收、缺单和分笔收款。单个 HTML 文件，免费开源，可离线使用。');
translate('</style>', '  h1 { letter-spacing: 0; text-wrap: balance; }\n    header a, footer a { color: #006052; text-underline-offset: 3px; }\n    textarea { tab-size: 10; }\n  </style>');
translate('>FREE<', '>免费版<');
translate('● Local processing · No uploads','本地处理 · 无需上传　<a href="zh.html" download="Order-Match-ZH.html" id="save">下载离线版</a>');
translate('Find payment gaps even when totals match.', '总额对得上，哪几单还差钱？');
translate('Paste two columns without headers from each sheet. Use ID first, then\n      amount. Up to 10,000 rows per side.', '从 Excel 或 WPS 复制两列，第一列是订单号，第二列是金额。跳过表头，每边最多 1 万行。也可以先用示例试算。');
translate('01 Orders', '01 订单明细');
translate('02 Payments', '02 收款明细');
translate('ID and amount due', '订单号、应收金额');
translate('ID and amount paid', '订单号、实收金额');
translate('Paste orders here', '粘贴订单，例如 00128,79.00');
translate('Paste payments here', '粘贴收款，例如 00128,69.00');
translate('Try a balanced example', '试算总额相等的示例');
translate('>Clear<', '>清空<');
translate('Match payments →', '开始对账 →');
translate('Show only items to\n          review', '只看待复核项');
translate('Find an order ID', '搜索订单号');
translate('Comparison table', '逐单核对结果');
translate('>Previous<', '>上一页<');
translate('>Next<', '>下一页<');
translate('Excel export and custom reports', 'Excel 导出与报表定制');
translate('Need an Excel report?', '需要导出 Excel？');
translate('Pro imports multiple CSV files and exports flagged orders to Excel for\n      $19 one-time. Custom reports start at $99.', '专业版支持导入多份 CSV，导出全部或待复核明细，一次付费 19 美元。定制报表 99 美元起。');
translate('quote.yml','quote-zh.yml');
translate('Ask on GitHub ↗', '在 GitHub 询价 ↗');
translate('Public inquiry only. Use fictional examples. Your spreadsheet rows stay in this tab.', '询价内容公开，请仅填写虚构示例。此处不收款，对账数据不会随链接发送。');
translate(page.match(/<footer>[\s\S]*?<\/footer>/)[0], '<footer>\n      按订单号分别汇总，差额为实收减应收。一个单号有多行时，即使金额相等也会提示复核，请区分分笔收款和重复记录。核对结果不能证明实际到账。<br />\n      每次限同一币种，退款填负数，请先处理手续费。两列之间用制表符或英文逗号分隔，金额最多两位小数。订单号区分大小写，请在原表中保留前导零。<br />\n      <a href="https://github.com/hihilll/order-match">查看开源代码与使用说明</a> · MIT 许可\n    </footer>');
translate('const $ = (id) => document.getElementById(id),','if (location.protocol === "file:") document.getElementById("save").hidden = true;\n    const $ = (id) => document.getElementById(id),');
for (const [key, value] of Object.entries({
  Status:'状态', 'Order ID':'订单号', Due:'应收', Paid:'实收', Difference:'差额',
  'Order rows':'订单行数', 'Payment rows':'收款行数', Orders:'订单明细', Payments:'收款明细',
  'Missing order':'缺订单记录', 'Missing payment':'缺收款记录', Underpaid:'少收', Overpaid:'多收',
  Matched:'相符', 'Multiple rows':'多行合计相符', ' · multiple rows':' · 多行',
  'Review / total IDs':'待复核 / 总单号数', 'Total due':'应收合计', 'Total paid':'实收合计', 'Net difference':'净差额',
  'No IDs match this search.':'当前筛选下找不到该订单号。', 'All orders match.':'全部订单均相符。',
  'Replace both inputs with sample data?':'用示例覆盖两边的输入内容吗？',
  'Paste both orders and payments first.':'请先粘贴订单和收款明细。',
  'Limit of 10,000 rows exceeded.':'超过 1 万行，请分批核对。',
  'Use two columns and a valid ID of up to 128 characters. Remove quotation marks.':'请粘贴两列。订单号须为 1 到 128 个字符，且不能含英文双引号或控制字符。',
  'Check the original order ID. This looks like scientific notation.':'订单号疑似科学计数法，请核实原始编号。',
  'Use a decimal point and up to two decimal places. Remove headers, thousands separators and currency symbols.':'请去掉表头、千位分隔符和货币符号。金额整数部分最多 12 位，小数最多 2 位，使用英文小数点。',
  'Amount limit exceeded. Split the data into batches.':'金额超限，请分批核对。'
})) translate(JSON.stringify(key), JSON.stringify(value));
translate('name + " row " + (i + 1) + " — "', 'name + "第 " + (i + 1) + " 行 — "');
translate('"Showing "', '"第 "');
translate('" of " +', '" 项，共 " +');
translate('list.length\n        : query','list.length + " 项"\n        : query');
const out = file("zh.html");
if (process.argv.includes("--check")) {
  require("node:assert/strict").equal(fs.readFileSync(out, "utf8").replace(/\r\n/g,"\n"), page);
} else fs.writeFileSync(out, page);
