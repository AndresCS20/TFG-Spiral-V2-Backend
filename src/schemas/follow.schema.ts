import { z } from 'zod';

export const followSchema = z.object({
  followId: z.string().min(1, 'followId is required'),
});
