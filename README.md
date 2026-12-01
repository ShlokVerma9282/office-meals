# Office Breakfast & Lunch

A small page for planning the office's weekly breakfast and lunch:

- A weekly menu (Mon–Sat) with a quantity per person for each item.
- Everyone taps **I'm eating** on the meals they'll have, so the page shows the head count and how much of each item to order.
- Personal preferences (extra or swapped items, notes like "no onion") are kept separate from the menu.
- **Copy order** puts a day's summary on the clipboard to send to the caterer.
- People type their name once, and their browser remembers it. Only someone with the admin PIN can change the menu.

## Stack

- `index.html` is a single static page with no build step.
- `api/` holds Vercel serverless functions:
  - `GET /api/data`
  - `PUT|DELETE /api/person`
  - `POST|PUT /api/menu`, which needs the PIN.
- Data is stored in Upstash Redis, which has a free plan.

## Deploy on Vercel

1. Import this repo into Vercel. No framework or build settings are needed.
2. In the project, open **Storage** and add **Upstash for Redis** (free). Connect it to the project. This adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` (`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` also work).
3. Add an environment variable named `ADMIN_PIN`. Its value is the PIN for editing the menu.
4. Redeploy.

When you open `index.html` straight from disk, there is no API, so it saves only in that browser.
