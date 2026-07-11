import express from 'express';
import { authController } from '../controllers/authController.js';

const router = express.Router();

// Endpoint register.
router.post('/register', authController.register);

// Endpoint login.
router.post('/login', authController.login);

export default router;
