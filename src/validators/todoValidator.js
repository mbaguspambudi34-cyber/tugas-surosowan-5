import { z } from 'zod';

const todoStatusValues = ['pending', 'in_progress', 'completed', 'cancelled'];
const todoPriorityValues = ['low', 'medium', 'high'];

// Validasi untuk membuat todo baru.
export const createTodoSchema = z.object({
  title: z
    .string({ required_error: 'Title wajib diisi.' })
    .trim()
    .min(3, { message: 'Title minimal 3 karakter.' })
    .max(100, { message: 'Title maksimal 100 karakter.' }),

  description: z
    .string()
    .trim()
    .max(1000, { message: 'Description maksimal 1000 karakter.' })
    .default(''),

  status: z.enum(todoStatusValues, {
    errorMap: () => ({ message: 'Status harus salah satu dari pending, in_progress, completed, cancelled.' }),
  }).default('pending'),

  priority: z.enum(todoPriorityValues, {
    errorMap: () => ({ message: 'Priority harus salah satu dari low, medium, high.' }),
  }).default('medium'),

  dueDate: z.string({ required_error: 'dueDate wajib diisi.' }).datetime({ message: 'Format dueDate harus ISO 8601.' }),
});

// Validasi untuk update todo.
export const updateTodoSchema = createTodoSchema.partial();
