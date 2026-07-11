import jwt from 'jsonwebtoken';
import prisma from '../config/database.js';
import { AppError } from '../utils/errors.js';

// Middleware untuk memastikan user sudah login.
export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('Token akses tidak ditemukan.', 401));
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, name: true },
    });

    if (!user) {
      return next(new AppError('User tidak valid.', 401));
    }

    req.user = user;
    next();
  } catch (error) {
    next(new AppError('Token tidak valid.', 401));
  }
};
