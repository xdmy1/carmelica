import { Redis } from "@upstash/redis";
import type { ProgressData } from "./storage";

/**
 * Server-side progress store using Upstash Redis.
 * If Upstash env vars are not configured, server returns null and the client
 * silently falls back to localStorage-only mode.
 *
 * Required env vars (auto-set when you connect Upstash via Vercel Marketplace):
 *   UPSTASH_REDIS_REST_URL
 *   UPSTASH_REDIS_REST_TOKEN
 *
 * Either of the older Vercel KV names also work:
 *   KV_REST_API_URL
 *   KV_REST_API_TOKEN
 */

function getRedis(): Redis | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

const KEY_PREFIX = "carmelica:progress:";

export function isConfigured() {
  return getRedis() !== null;
}

export async function loadServerProgress(
  user: string
): Promise<ProgressData | null> {
  const redis = getRedis();
  if (!redis) return null;
  try {
    const data = await redis.get<ProgressData>(KEY_PREFIX + user);
    return data ?? null;
  } catch {
    return null;
  }
}

export async function saveServerProgress(
  user: string,
  data: ProgressData
): Promise<boolean> {
  const redis = getRedis();
  if (!redis) return false;
  try {
    await redis.set(KEY_PREFIX + user, data);
    return true;
  } catch {
    return false;
  }
}
