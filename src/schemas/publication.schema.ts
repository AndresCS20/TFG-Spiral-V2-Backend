import { z } from 'zod';

export const createPublicationSchema = z.object({
  content: z.string().min(1, 'Content is required').max(5000),
  community: z.string().optional(),
  images: z.array(z.string()).optional(),
  video: z.string().optional(),
});

export const updatePublicationSchema = z.object({
  content: z.string().min(1).max(5000).optional(),
  images: z.array(z.string()).optional(),
  video: z.string().optional(),
});
