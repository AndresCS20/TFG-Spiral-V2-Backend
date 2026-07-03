import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(30),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  fullname: z.string().min(1, 'Full name is required'),
  birth_date: z.string().optional(),
});

export const checkPasswordSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});
