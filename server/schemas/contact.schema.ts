import { z } from 'zod';

export const ContactMessageSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name cannot exceed 100 characters'),
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000, 'Message cannot exceed 2000 characters'),
  platform: z.enum(['android', 'web', 'ios']).default('web'),
});

export type ContactMessageInput = z.infer<typeof ContactMessageSchema>;

