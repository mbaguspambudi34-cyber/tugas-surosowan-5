import express from 'express';
import { todoController } from '../controllers/todoController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

// Semua route todo memerlukan autentikasi.
router.use(authenticate);

router.get('/', todoController.getTodos);
router.post('/', todoController.createTodo);
router.patch('/restore/:id', todoController.restoreTodo);
router.get('/:id', todoController.getTodoById);
router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

export default router;
