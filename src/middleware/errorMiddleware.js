import { AppError } from '../utils/errors.js';

// Middleware global untuk menangani error.
export const errorMiddleware = (err, req, res, next) => {
  console.error(err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors,
    });
  }

  if (err.name === 'ZodError') {
    return res.status(400).json({
      success: false,
      message: 'Validasi gagal.',
      errors: err.errors.map((e) => e.message),
    });
  }

  if (err.code === 'P2002') {
    return res.status(409).json({
      success: false,
      message: 'Email sudah terdaftar.',
      errors: ['Email harus unik.'],
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan pada server.',
    errors: ['Internal Server Error'],
  });
};
