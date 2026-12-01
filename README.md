# Office Breakfast & Lunch

A small page for planning the office's weekly breakfast and lunch:

- A weekly menu (Mon–Sat) with a quantity per person for each item.
- Everyone taps **I'm eating** on the meals they'll have, so the page shows the head count and how much of each item to order.
- Personal preferences (extra or swapped items, notes like "no onion") are kept separate from the menu.
- **Copy order** puts a day's summary on the clipboard to send to the caterer.
- People type their name once, and their browser remembers it.
- The menu is open: anyone with the link can add, change or remove items. A week table at the top shows the whole week's menu at a glance.

## Stack

- `index.html` is a single static page with no build step.
- `api/` holds Vercel serverless functions:
  - `GET /api/data`
  - `PUT|DELETE /api/person`
  - `PUT /api/menu`, which uses a revision number so two people editing at once don't overwrite each other's meals.
- Data is stored in Upstash Redis, which has a free plan.

## Deploy on Vercel

1. Import this repo into Vercel. No framework or build settings are needed.
2. In the project, open **Storage** and add **Upstash for Redis** (free). Connect it to the project. This adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` (`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` also work).
3. Redeploy.

When you open `index.html` straight from disk, there is no API, so it saves only in that browser.
