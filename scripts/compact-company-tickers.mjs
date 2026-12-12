import fs from 'node:fs';
const rows = Object.values(JSON.parse(fs.readFileSync('src/data/company_tickers.json', 'utf8')));
const groups = new Map();
for (const {cik_str,title,ticker} of rows) {
  const key = JSON.stringify([cik_str,title]);
  if (!groups.has(key)) groups.set(key, [cik_str,title,[]]);
  const symbols = groups.get(key)[2];
  if (!symbols.includes(ticker)) symbols.push(ticker);
}
const output = JSON.stringify([...groups.values()]);
fs.writeFileSync('src/data/company_tickers_compact.json', output);
console.log(`${rows.length} source records; ${groups.size} grouped records; ${Buffer.byteLength(output)} compact bytes`);
