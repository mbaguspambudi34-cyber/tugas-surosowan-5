import { z } from 'zod';

// Validasi untuk register user.
export const registerSchema = z.object({
  name: z
    .string({ required_error: 'Nama wajib diisi.' })
    .trim()
    .min(2, { message: 'Nama minimal 2 karakter.' })
    .max(50, { message: 'Nama maksimal 50 karakter.' }),

  email: z
    .string({ required_error: 'Email wajib diisi.' })
    .email({ message: 'Format email tidak valid.' }),

  password: z
    .string({ required_error: 'Password wajib diisi.' })
    .min(8, { message: 'Password minimal 8 karakter.' }),
});

// Validasi untuk login user.
export const loginSchema = z.object({
  email: z
    .string({ required_error: 'Email wajib diisi.' })
    .email({ message: 'Format email tidak valid.' }),

  password: z
    .string({ required_error: 'Password wajib diisi.' })
    .min(8, { message: 'Password minimal 8 karakter.' }),
});
