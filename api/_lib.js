import { Redis } from "@upstash/redis";

// Works with either env pair Vercel's Upstash integration may add.
const redis = new Redis({
  url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN,
});

// Thin wrapper so the handlers only use these calls.
export const db = {
  hset: (k, o) => redis.hset(k, o),
  hget: (k, f) => redis.hget(k, f),
  hgetall: k => redis.hgetall(k),
  hdel: (k, f) => redis.hdel(k, f),
};

export const PEOPLE = "meals:people";
export const MENUS = "meals:menus";
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const WEEK = /^\d{4}-\d{2}-\d{2}$/;
export const MAX_BYTES = 20000;

export function body(req) {
  if (req.body && typeof req.body === "object") return req.body;
  try { return JSON.parse(req.body || "{}"); } catch { return {}; }
}

export const parse = v => (typeof v === "string" ? JSON.parse(v) : v);
