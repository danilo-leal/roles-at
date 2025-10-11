import { NextApiRequest, NextApiResponse } from "next";

type RateLimitConfig = {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Max requests per window
};

type RateLimitStore = {
  count: number;
  resetTime: number;
};

// In-memory store for rate limiting (use Redis in production)
const rateLimitStore = new Map<string, RateLimitStore>();

function getClientIdentifier(req: NextApiRequest): string {
  // Try to get IP from various headers (for proxies/load balancers)
  const forwarded = req.headers["x-forwarded-for"];
  const ip = forwarded
    ? (typeof forwarded === "string" ? forwarded.split(",")[0] : forwarded[0])
    : req.socket.remoteAddress;

  return ip || "unknown";
}

function cleanupExpiredEntries() {
  const now = Date.now();
  for (const [key, value] of rateLimitStore.entries()) {
    if (now > value.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}

export function rateLimit(config: RateLimitConfig) {
  return (req: NextApiRequest, res: NextApiResponse): boolean => {
    const identifier = getClientIdentifier(req);
    const key = `${req.url}:${identifier}`;
    const now = Date.now();

    // Cleanup expired entries periodically
    if (Math.random() < 0.01) {
      cleanupExpiredEntries();
    }

    let record = rateLimitStore.get(key);

    if (!record || now > record.resetTime) {
      // Create new record
      record = {
        count: 1,
        resetTime: now + config.windowMs,
      };
      rateLimitStore.set(key, record);
      return true;
    }

    if (record.count >= config.maxRequests) {
      // Rate limit exceeded
      const retryAfter = Math.ceil((record.resetTime - now) / 1000);
      res.setHeader("Retry-After", retryAfter.toString());
      res.setHeader("X-RateLimit-Limit", config.maxRequests.toString());
      res.setHeader("X-RateLimit-Remaining", "0");
      res.setHeader(
        "X-RateLimit-Reset",
        new Date(record.resetTime).toISOString(),
      );
      res.status(429).json({
        error: "Too many requests",
        retryAfter: retryAfter,
      });
      return false;
    }

    // Increment count
    record.count++;
    rateLimitStore.set(key, record);

    // Set rate limit headers
    res.setHeader("X-RateLimit-Limit", config.maxRequests.toString());
    res.setHeader(
      "X-RateLimit-Remaining",
      (config.maxRequests - record.count).toString(),
    );
    res.setHeader(
      "X-RateLimit-Reset",
      new Date(record.resetTime).toISOString(),
    );

    return true;
  };
}

// Preset configurations
export const rateLimiters = {
  strict: rateLimit({ windowMs: 15 * 60 * 1000, maxRequests: 5 }), // 5 requests per 15 minutes
  moderate: rateLimit({ windowMs: 15 * 60 * 1000, maxRequests: 20 }), // 20 requests per 15 minutes
  lenient: rateLimit({ windowMs: 60 * 1000, maxRequests: 10 }), // 10 requests per minute
};
