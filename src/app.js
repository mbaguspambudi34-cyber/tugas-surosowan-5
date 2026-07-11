import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';

// Load environment variable dari file .env.
dotenv.config();

const app = express();

// Middleware umum.
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route utama.
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Backend To-Do List berjalan dengan baik.',
    data: {
      version: '1.0.0',
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// Middleware error global.
app.use(errorMiddleware);

export default app;
