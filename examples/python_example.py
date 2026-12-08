"""Run App Store Top Charts Rank Tracker with apify-client and print one line per row.

pip install apify-client
APIFY_TOKEN=... python python_example.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {
    "countries": ["us", "de"],
    "charts": ["topfree", "topgrossing"],
    "genres": ["all", "Games"],
    "limit": 25,
    "onlyChanges": False,
    "trackAppIds": ["284882215"],
}

run = client.actor("duongtuanvu1111/app-store-chart-tracker").call(run_input=run_input)

for row in client.dataset(run["defaultDatasetId"]).iterate_items():
    rank = "-" if row["rank"] is None else f"#{row['rank']}"
    prev = "-" if row["previousRank"] is None else f"#{row['previousRank']}"
    delta = "" if row["rankChange"] is None else f" ({row['rankChange']:+d})"
    chart = f"{row['country']}/{row['chart']}/{row['genre']}"
    print(f"{chart:22} {rank:>4} {str(row['name'] or row['appId'])[:30]:30} [{row['changeType']}] was {prev}{delta}")
