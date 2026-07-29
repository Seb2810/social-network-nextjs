//import { redis } from "@/src/app/lib/redis";

import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: 'https://powerful-bug-155747.upstash.io',
  token: 'gQAAAAAAAmBjAAIgcDI4NjM4NTNhZjM5NTU0ZmM1YjRjNzhhM2FjYTU3OThjOQ',
});

export async function saveVerificationCode(userId: number, code: string) {
  await redis.set(`verification:${userId}`, code, {
    ex: 60 * 15, // 15 minutes
  });
}

export async function verifyVerificationCode(
  userId: number,
  submittedCode: string,
) {
  const code = await redis.get<string>(`verification:${userId}`);

  if (!code) {
    return {
      ok: false,
      reason: 'expired',
    };
  }

  if (code !== submittedCode) {
    return {
      ok: false,
      reason: 'mismatch',
    };
  }

  await redis.del(`verification:${userId}`);

  return {
    ok: true,
  };
}

/*
export async function saveVerificationCode(userId: number, code: string, ttlMs = 15 * 60 * 1000) {

  verificationCodes.set(userId, { code, expiresAt: Date.now() + ttlMs });

  console.log('verificationCodes ' , verificationCodes)

}


export async function verifyVerificationCode(userId: number, submittedCode: string) {

  console.log("Map =", verificationCodes);
console.log("userId =", userId);
console.log("entry =", verificationCodes.get(userId));

  const entry = verificationCodes.get(userId);

    console.log('entry ' , entry)

  if (!entry) return { ok: false, reason: "not_found" };

  if (Date.now() > entry.expiresAt) {
    
    verificationCodes.delete(userId);
    
    return { ok: false, reason: "expired" }; 
  }

  if (entry.code !== submittedCode) return { ok: false, reason: "mismatch" };

  verificationCodes.delete(userId); // one-time use

  return { ok: true };
}
  */
