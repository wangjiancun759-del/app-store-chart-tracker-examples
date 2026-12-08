# App Store Top Charts Rank Tracker examples

Examples for calling [App Store Top Charts Rank Tracker](https://apify.com/duongtuanvu1111/app-store-chart-tracker), an Apify actor that downloads the iPhone Top Free, Top Paid and Top Grossing charts, overall and per genre, for many countries in one run. Every row carries the previous rank, the number of places moved and a change type (`new`, `up`, `down`, `same`, `dropped`). History is kept in your Apify account between runs, so a daily schedule gives you a daily rank history without a server or database.

This repo only holds client examples. The actor itself runs on Apify.

## Quick start

1. Create a free Apify account and copy your API token from **Console > Settings > API & Integrations**.
2. Export it:

   ```bash
   export APIFY_TOKEN=your_token_here
   ```

3. Run one of the examples:

   ```bash
   ./examples/curl.sh

   pip install apify-client
   python examples/python_example.py

   npm install apify-client
   node examples/javascript_example.mjs
   ```

The first run returns every app with `changeType: "new"` and `previousDate: null`. Run it again later and you get `up`, `down`, `same` or `dropped`, with `previousRank` and `rankChange` filled in.

## Input

```json
{
  "countries": ["us", "de", "vn"],
  "charts": ["topfree", "toppaid", "topgrossing"],
  "genres": ["all", "Games"],
  "limit": 50,
  "onlyChanges": true,
  "trackAppIds": ["284882215"],
  "enrich": false
}
```

- `countries`: 2-letter App Store country codes. Unknown codes are skipped with a warning.
- `charts`: `topfree`, `toppaid`, `topgrossing`.
- `genres`: genre names or Apple genre IDs (`"Games"`, `"Games: Puzzle"`, `"6007"`). `all` = overall chart. Empty = overall only.
- `limit`: top N per chart, 1 to 100 (Apple publishes 100).
- `onlyChanges`: leave out apps whose rank did not change since the last run of this task.
- `trackAppIds`: App Store IDs always returned in every chart, wherever they rank in the top 100, or with `rank: null` when not in the chart.
- `enrich`: add `rating` and `ratingCount` from Apple's lookup API.

iPhone charts only. Google Play is not supported.

## Output fields

`date`, `country`, `chart`, `genre`, `genreId`, `rank`, `previousRank`, `rankChange` (`previousRank - rank`, positive = moved up), `changeType` (`new` / `up` / `down` / `same` / `dropped` / `absent`), `previousDate`, `appId`, `bundleId`, `name`, `developer`, `category`, `price`, `currency`, `rating`, `ratingCount`, `releaseDate`, `url`, `icon`.

`dropped` means the app was in your top N last run and is now out of Apple's top 100. `absent` is a tracked app that is not in the chart now or last run.

## What is in here

| Path | What it is |
| --- | --- |
| `examples/curl.sh` | One HTTP call to `run-sync-get-dataset-items` |
| `examples/python_example.py` | Same run with the Python `apify-client` |
| `examples/javascript_example.mjs` | Same run with the JavaScript `apify-client` |
| `n8n/workflow.json` | Daily schedule, run the actor, keep rows that moved, entered or dropped, post to Slack |
| `INTEGRATION.md` | Step-by-step setup for n8n, Make, Zapier/webhooks and Google Sheets |

## Pricing

$1.50 per 1,000 rows (one row = one app in one chart). See the [store page](https://apify.com/duongtuanvu1111/app-store-chart-tracker) for details.

## Links

- Actor: https://apify.com/duongtuanvu1111/app-store-chart-tracker
- API ID: `duongtuanvu1111~app-store-chart-tracker`
- Apify API docs for running actors: https://docs.apify.com/api/v2
