import { db, PEOPLE, UUID, MAX_BYTES, body } from "./_lib.js";

const ymd = d => d.toISOString().slice(0, 10);

// PUT /api/person {id, doc}   -> save one person's entries
// DELETE /api/person {id}     -> remove one person
export default async function handler(req, res) {
  const b = body(req);
  const id = String(b.id || "");
  if (!UUID.test(id)) return res.status(400).json({ error: "bad id" });

  if (req.method === "DELETE") {
    await db.hdel(PEOPLE, id);
    return res.status(204).end();
  }
  if (req.method !== "PUT") return res.status(405).end();

  const doc = b.doc;
  if (!doc || typeof doc !== "object" || Array.isArray(doc)) return res.status(400).json({ error: "bad doc" });
  const clean = {
    name: String(doc.name || "").slice(0, 40),
    usual: String(doc.usual || "").slice(0, 200),
    def: { breakfast: !!doc.def?.breakfast, lunch: !!doc.def?.lunch },
    weeks: {},
  };
  const keep = ymd(new Date(Date.now() - 63 * 864e5));
  for (const [wk, days] of Object.entries(doc.weeks || {})) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(wk) && wk >= keep && days && typeof days === "object") clean.weeks[wk] = days;
  }
  const json = JSON.stringify(clean);
  if (json.length > MAX_BYTES) return res.status(413).json({ error: "too big" });
  await db.hset(PEOPLE, { [id]: json });
  res.status(200).json({ ok: true });
}
