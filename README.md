# Order Match

**[中文版 · 打开离线对账工具](https://hihilll.github.io/order-match/zh.html)** · [中文使用说明](#中文说明)

Find missing payments, offsetting mistakes and split payments in two spreadsheet exports. Order Match runs in one HTML file on your computer. It has no sign-in, analytics, external scripts or server.

**[Try the live demo](https://hihilll.github.io/order-match/)** · **[Download the free HTML file](https://github.com/hihilll/order-match/releases/latest/download/Order-Match-Free.html)** · [Sample inputs](examples/) · [Ask about Pro or custom reports](https://github.com/hihilll/order-match/issues/new?template=quote.yml)

## Both totals are 424.00. Three IDs still need a look.

Open the file in Chrome or Edge and select **Try a balanced example**. In the fictional data below, one customer paid 10.00 too little and another paid 10.00 too much. A third order has two payments that add up correctly. Check the source before treating those rows as duplicates.

![Order Match showing equal totals and three flagged IDs](preview.png)

## Check your own files

1. Save a copy of the HTML file and open it locally. For sensitive data, review the source first and use a trusted browser without data-reading extensions.
2. Paste two columns from each spreadsheet, without headers. Use the order ID and amount due on the left, then the order ID and amount paid on the right. Use tabs or commas between the two fields.
3. Select **Match payments**. Search for an ID or uncheck the review filter to see everything. Edit either input to clear the previous result.

| Detail | Behavior |
| --- | --- |
| IDs | Case-sensitive text with outer whitespace removed. Keep leading zeros in the original spreadsheet. Avoid scientific notation, quotes and embedded tabs. |
| Amounts | One currency per run. Use a decimal point, up to two decimal places, no grouping separators or currency symbols. Adjust fees first. Enter refunds as negative amounts. |
| Comparison | Sum integer cents by ID on each side. Difference = paid minus due. Flag missing IDs even when the amount is zero. |
| Repeated IDs | Flag for review even when the totals match. No automatic deletion, refund or write-back. |
| Limits | 10,000 nonblank rows per side, 128 characters per ID and 12 digits before the decimal point. Split batches with over 4,999,999,999,999.99 in absolute amounts on either side. |

This tool compares the records you supply. It cannot prove settlement, reconstruct digits lost by a spreadsheet, or distinguish a legitimate split payment from a duplicate.

## Need a reusable report?

The free edition includes the complete comparison, search and review workflow. You can modify and redistribute it under the [MIT license](LICENSE).

- **Order Match Pro · USD 19 one-time.** Import multiple UTF-8 CSV or TSV files, map columns by header and export either every ID or just flagged IDs as an Excel workbook. Same 10,000-row limit per side. Excel input files must first be saved as CSV or TSV.
- **Custom workflows · from USD 99.** Request a quote for your file layouts, fee columns or specific report format. Scope and delivery are agreed individually.

[Describe your workflow](https://github.com/hihilll/order-match/issues/new?template=quote.yml) with fictional examples only. GitHub issues are public. Keep files, account details, contact information and real transaction data private. An inquiry creates no order or payment obligation. Pro is distributed separately.

## Development

Open `index.html` directly. Run `node test.cjs` with Node.js 18 or newer for the comparison tests. No packages or build step are required. Bug reports should use synthetic data. AI assisted with development, test cases and documentation.

Run `node build-zh.cjs` after editing the English HTML. Verify the Chinese edition with `node build-zh.cjs --check` and `node test-zh.cjs`.

## 中文说明

[打开中文版](https://hihilll.github.io/order-match/zh.html)，点击「试算总额相等的示例」。两张表都是 424.00，但 WEB-402 少收了 10.00，WEB-403 多收了 10.00。WEB-404 分两次收了 20.00 和 25.00，合计刚好付清。工具保留这条提示，方便回到原表确认是否重复记账。

1. 点击页面右上角「下载离线版」，用 Chrome 或 Edge 打开保存的 HTML。处理敏感数据前，请先检查源码，并使用可信的浏览器环境。
2. 从 Excel 或 WPS 分别复制订单号和应收金额、订单号和实收金额两列，不带表头。单号按文本匹配，区分大小写，保留前导零。每侧最多 1 万行。
3. 每次核对同一币种，退款用负数，手续费请预先处理。点击「开始对账」，差额等于实收减应收。取消「只看待复核项」可查全部单号。

免费版按 MIT 许可开源，可直接在本地使用。专业版一次付费 19 美元，支持导入多份 UTF-8 CSV 或 TSV、按表头选列、导出 Excel 工作簿。定制报表 99 美元起。[公开询价](https://github.com/hihilll/order-match/issues/new?template=quote-zh.yml)请仅用虚构示例，不要填写真实交易、个人资料或联系方式。询价不会创建订单。开发、测试与文档均有 AI 参与。
