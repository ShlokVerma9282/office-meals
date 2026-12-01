import { db, PEOPLE, MENUS, parse } from "./_lib.js";

// GET /api/data -> { people: {id: doc}, menus: {week: menu} }
export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();
  const [p, m] = await Promise.all([db.hgetall(PEOPLE), db.hgetall(MENUS)]);
  const people = {}, menus = {};
  for (const [k, v] of Object.entries(p || {})) { try { people[k] = parse(v); } catch {} }
  for (const [k, v] of Object.entries(m || {})) { try { menus[k] = parse(v); } catch {} }
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ people, menus });
}
