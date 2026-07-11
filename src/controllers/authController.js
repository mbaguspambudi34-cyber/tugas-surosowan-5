import { successResponse, errorResponse } from '../utils/response.js';
import { authService } from '../services/authService.js';
import { registerSchema, loginSchema } from '../validators/authValidator.js';

// Controller untuk auth endpoints.
export const authController = {
  register: async (req, res, next) => {
    try {
      const validated = registerSchema.parse(req.body);
      const result = await authService.register(validated);
      return successResponse(res, 'Registrasi berhasil.', result, 201);
    } catch (error) {
      next(error);
    }
  },

  login: async (req, res, next) => {
    try {
      const validated = loginSchema.parse(req.body);
      const result = await authService.login(validated);
      return successResponse(res, 'Login berhasil.', result, 200);
    } catch (error) {
      next(error);
    }
  },
};
