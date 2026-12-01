import { db, MENUS, WEEK, MAX_BYTES, pinOk, body } from "./_lib.js";

// POST /api/menu {check:true} + x-admin-pin -> 200 if the PIN is right
// PUT  /api/menu {wk, menu}   + x-admin-pin -> save that week's menu
export default async function handler(req, res) {
  if (!pinOk(req)) return res.status(401).json({ error: "wrong pin" });
  const b = body(req);
  if (req.method === "POST" && b.check) return res.status(200).json({ ok: true });
  if (req.method !== "PUT") return res.status(405).end();

  const wk = String(b.wk || "");
  if (!WEEK.test(wk)) return res.status(400).json({ error: "bad week" });
  const menu = b.menu;
  if (!menu || typeof menu !== "object" || Array.isArray(menu)) return res.status(400).json({ error: "bad menu" });
  const json = JSON.stringify(menu);
  if (json.length > MAX_BYTES) return res.status(413).json({ error: "too big" });
  await db.hset(MENUS, { [wk]: json });
  res.status(200).json({ ok: true });
}
