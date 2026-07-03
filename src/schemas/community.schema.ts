import { z } from 'zod';

export const createCommunitySchema = z.object({
  shortname: z.string().min(2).max(30),
  fullname: z.string().min(1).max(100),
  description: z.string().optional(),
  profile_picture: z.string().optional(),
  banner_picture: z.string().optional(),
});

export const updateCommunitySchema = z.object({
  fullname: z.string().min(1).max(100).optional(),
  description: z.string().optional(),
  profile_picture: z.string().optional(),
  banner_picture: z.string().optional(),
});
