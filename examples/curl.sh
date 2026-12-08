#!/usr/bin/env bash
# Run App Store Top Charts Rank Tracker and print the rows as JSON.
# Usage: APIFY_TOKEN=... ./curl.sh
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN (Apify Console > Settings > API & Integrations)}"

curl -sS --fail-with-body -X POST \
  "https://api.apify.com/v2/acts/duongtuanvu1111~app-store-chart-tracker/run-sync-get-dataset-items" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "countries": ["us", "de"],
    "charts": ["topfree", "topgrossing"],
    "genres": ["all"],
    "limit": 25,
    "onlyChanges": false,
    "trackAppIds": ["284882215"]
  }'
echo
