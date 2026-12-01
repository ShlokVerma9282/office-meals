import { db, MENUS, WEEK, MAX_BYTES, body, parse } from "./_lib.js";

// PUT /api/menu {wk, menu, rev} -> save that week's menu (anyone can edit).
// `rev` is the revision the client last saw. If the stored menu is newer,
// reply 409 with the current menu so the client can merge its change and retry.
export default async function handler(req, res) {
  if (req.method !== "PUT") return res.status(405).end();
  const b = body(req);
  const wk = String(b.wk || "");
  if (!WEEK.test(wk)) return res.status(400).json({ error: "bad week" });
  const menu = b.menu;
  if (!menu || typeof menu !== "object" || Array.isArray(menu)) return res.status(400).json({ error: "bad menu" });

  let current = null;
  try { const raw = await db.hget(MENUS, wk); current = raw ? parse(raw) : null; } catch {}
  const curRev = +(current?.rev || 0);
  if (+(b.rev || 0) < curRev) return res.status(409).json({ error: "changed", menu: current });

  const saved = { days: menu.days || {}, rev: curRev + 1 };
  const json = JSON.stringify(saved);
  if (json.length > MAX_BYTES) return res.status(413).json({ error: "too big" });
  await db.hset(MENUS, { [wk]: json });
  res.status(200).json({ ok: true, rev: saved.rev });
}
