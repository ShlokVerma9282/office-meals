import { Redis } from "@upstash/redis";
import { timingSafeEqual } from "node:crypto";

// Works with either env pair Vercel's Upstash integration may add.
const redis = new Redis({
  url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN,
});

// Thin wrapper so the handlers only use these three calls.
export const db = {
  hset: (k, o) => redis.hset(k, o),
  hgetall: k => redis.hgetall(k),
  hdel: (k, f) => redis.hdel(k, f),
};

export const PEOPLE = "meals:people";
export const MENUS = "meals:menus";
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const WEEK = /^\d{4}-\d{2}-\d{2}$/;
export const MAX_BYTES = 20000;

export function pinOk(req) {
  const want = process.env.ADMIN_PIN || "";
  const got = String(req.headers["x-admin-pin"] || "");
  if (!want) return false;
  const a = Buffer.from(want), b = Buffer.from(got);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function body(req) {
  if (req.body && typeof req.body === "object") return req.body;
  try { return JSON.parse(req.body || "{}"); } catch { return {}; }
}

export const parse = v => (typeof v === "string" ? JSON.parse(v) : v);
