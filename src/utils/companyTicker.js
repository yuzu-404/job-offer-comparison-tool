import companyTickers from '../data/company_tickers_compact.json' with { type: 'json' };

function normalizeCompanyName(name = '') {
  return String(name ?? '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(?:\s+(?:incorporated|corporation|company|limited|inc|corp|llc|ltd|plc|co))+$/g, '')
    .replace(/\s+and$/, '')
    .trim();
}

function formatTicker(ticker) {
  return ticker.replace(/-/g, '.');
}

const tickerIndex = new Map();
const symbolIndex = new Map();

const suggestionRows = [];
for (const [cik_str, title, tickers] of companyTickers) {
  for (const ticker of tickers) {
  const name = normalizeCompanyName(title);

  if (!name || !ticker) continue;

  if (!tickerIndex.has(name)) {
    tickerIndex.set(name, new Map());
  }

  const companies = tickerIndex.get(name);

  if (!companies.has(cik_str)) {
    companies.set(cik_str, new Set());
  }

  companies.get(cik_str).add(ticker);

  symbolIndex.set(formatTicker(ticker), ticker);
  }
  suggestionRows.push({ title, name: normalizeCompanyName(title), tickers });
}

const aliases = {
  'google': 'GOOGL',
  'alphabet': 'GOOGL',
  'facebook': 'META',
  'meta': 'META',
  'amazon': 'AMZN',
  'aws': 'AMZN',
  'costco': 'COST',
  'berkshire': 'BRK-B',
  'berkshire hathaway': 'BRK-B',
  'jpmorgan chase': 'JPM',
  'jp morgan chase': 'JPM',
  'jpmorgan': 'JPM',
  'jp morgan': 'JPM',
  'goldman': 'GS',
  'goldman sachs': 'GS',
  'unitedhealth': 'UNH',
};

function selectPrimaryTicker(matches) {
  if (!matches || matches.size !== 1) {
    return null;
  }

  const tickers = [...matches.values()][0];
  const candidates = [...tickers];

  if (candidates.length === 1) {
    return formatTicker(candidates[0]);
  }

  const primaryCandidates = candidates.filter(
    ticker => /^[A-Z]{1,5}$/.test(ticker)
  );

  if (
    primaryCandidates.length === 1 &&
    candidates.every(ticker =>
      ticker === primaryCandidates[0] ||
      ticker.startsWith(`${primaryCandidates[0]}-P`)
    )
  ) {
    return formatTicker(primaryCandidates[0]);
  }

  return null;
}

export function getCompanyTicker(companyName = '') {
  const rawName = String(companyName ?? '').trim();
  const name = normalizeCompanyName(rawName);

  if (!name) return null;

  // Recognized company names and parent-company aliases.
  if (Object.hasOwn(aliases, name)) {
    const ticker = formatTicker(aliases[name]);

    if (symbolIndex.has(ticker)) {
      return ticker;
    }
  }

  // Exact normalized company name.
  if (tickerIndex.has(name)) {
    return selectPrimaryTicker(tickerIndex.get(name));
  }

  // Direct ticker symbol entry.
  const symbol = formatTicker(rawName.toUpperCase());

  if (symbolIndex.has(symbol)) {
    return symbol;
  }

  // Avoid guessing from very short company names.
  if (name.length < 4) {
    return null;
  }

  // Match partial names at word boundaries.
  const partialMatches = new Map();

  for (const [company, matches] of tickerIndex) {
    if (company.startsWith(`${name} `)) {
      for (const [cik, tickers] of matches) {
        if (!partialMatches.has(cik)) {
          partialMatches.set(cik, new Set());
        }

        for (const ticker of tickers) {
          partialMatches.get(cik).add(ticker);
        }
      }
    }
  }

  // Only return a ticker when the company is unambiguous.
  return selectPrimaryTicker(partialMatches);
}

export function searchCompanies(query = '') {
  const raw = String(query).trim();
  const name = normalizeCompanyName(raw);
  if (name.length < 2) return [];
  const symbol = raw.toUpperCase().replace(/-/g, '.');
  const results = [];
  for (const row of suggestionRows) {
    const exactSymbol = row.tickers.find(t => formatTicker(t) === symbol);
    if (!exactSymbol && !row.name.includes(name) && !row.tickers.some(t => formatTicker(t).startsWith(symbol))) continue;
    const ticker = getCompanyTicker(row.title);
    if (!ticker) continue;
    const rank = exactSymbol && formatTicker(exactSymbol) === ticker ? 0 : row.name === name ? 1 : row.name.startsWith(name) ? 2 : ticker.startsWith(symbol) ? 3 : row.name.includes(name) ? 4 : 99;
    if (rank < 99) results.push({ name: row.title, ticker, rank });
  }
  const aliasTicker = Object.hasOwn(aliases, name) ? getCompanyTicker(raw) : null;
  if (aliasTicker) results.push({ name: raw, ticker: aliasTicker, rank: 0 });
  const seen = new Set();
  return results.sort((a,b) => a.rank-b.rank || a.name.localeCompare(b.name)).filter(row => {
    if (seen.has(row.ticker)) return false;
    seen.add(row.ticker); return true;
  }).slice(0, 6);
}
