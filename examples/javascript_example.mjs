// Run App Store Top Charts Rank Tracker with apify-client and print one line per row.
//
// npm install apify-client
// APIFY_TOKEN=... node javascript_example.mjs
import { ApifyClient } from 'apify-client';

if (!process.env.APIFY_TOKEN) throw new Error('Set APIFY_TOKEN');
const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    countries: ['us', 'de'],
    charts: ['topfree', 'topgrossing'],
    genres: ['all', 'Games'],
    limit: 25,
    onlyChanges: false,
    trackAppIds: ['284882215'],
};

const run = await client.actor('duongtuanvu1111/app-store-chart-tracker').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();

for (const row of items) {
    const rank = row.rank === null ? '-' : `#${row.rank}`;
    const prev = row.previousRank === null ? '-' : `#${row.previousRank}`;
    const delta = row.rankChange === null ? '' : ` (${row.rankChange > 0 ? '+' : ''}${row.rankChange})`;
    const chart = `${row.country}/${row.chart}/${row.genre}`;
    const name = String(row.name ?? row.appId).slice(0, 30);
    console.log(`${chart.padEnd(22)} ${rank.padStart(4)} ${name.padEnd(30)} [${row.changeType}] was ${prev}${delta}`);
}
