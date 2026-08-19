import { z } from 'zod';

export const wizardSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Please enter a valid email address containing '@'"),
  username: z.string().min(4, "Username must be at least 4 characters long"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});