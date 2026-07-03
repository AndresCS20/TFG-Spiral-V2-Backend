import { z } from 'zod';

export const updateUserSchema = z.object({
  fullname: z.string().min(1).optional(),
  description: z.string().optional(),
  ubication: z.string().optional(),
  link: z.string().optional(),
  profile_picture: z.string().optional(),
  banner_picture: z.string().optional(),
  interests: z.array(z.string()).optional(),
  social_networks: z.array(z.object({
    name: z.string(),
    url: z.string(),
  })).optional(),
  birth_date: z.string().optional(),
  password: z.string().min(6).optional(),
});
