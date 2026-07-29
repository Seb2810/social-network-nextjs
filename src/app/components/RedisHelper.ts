import { redis } from '@/src/app/lib/redis';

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
