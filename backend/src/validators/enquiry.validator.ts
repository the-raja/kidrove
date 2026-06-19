import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  email: z
    .string()
    .min(1, { message: 'Email is required' })
    .email({ message: 'Invalid email format' }),
  phone: z
    .string()
    .min(1, { message: 'Phone number is required' })
    .regex(/^\d{10}$/, { message: 'Phone number must be exactly 10 digits' }),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
