import { successResponse } from '../utils/response.js';
import { todoService } from '../services/todoService.js';
import { createTodoSchema, updateTodoSchema } from '../validators/todoValidator.js';

// Controller untuk CRUD Todo.
export const todoController = {
  createTodo: async (req, res, next) => {
    try {
      const validated = createTodoSchema.parse(req.body);
      const todo = await todoService.createTodo(req.user.id, validated);
      return successResponse(res, 'Todo berhasil dibuat.', todo, 201);
    } catch (error) {
      next(error);
    }
  },

  getTodos: async (req, res, next) => {
    try {
      const filters = {
        status: req.query.status,
        priority: req.query.priority,
        keyword: req.query.keyword,
        deadline: req.query.deadline,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'desc',
        page: Number(req.query.page) || 1,
        limit: Number(req.query.limit) || 10,
      };

      const result = await todoService.getTodos(req.user.id, filters);
      return successResponse(res, 'Daftar todo berhasil diambil.', result, 200);
    } catch (error) {
      next(error);
    }
  },

  getTodoById: async (req, res, next) => {
    try {
      const todo = await todoService.getTodoById(req.user.id, req.params.id);
      return successResponse(res, 'Todo berhasil diambil.', todo, 200);
    } catch (error) {
      next(error);
    }
  },

  updateTodo: async (req, res, next) => {
    try {
      const validated = updateTodoSchema.parse(req.body);
      const todo = await todoService.updateTodo(req.user.id, req.params.id, validated);
      return successResponse(res, 'Todo berhasil diperbarui.', todo, 200);
    } catch (error) {
      next(error);
    }
  },

  deleteTodo: async (req, res, next) => {
    try {
      const todo = await todoService.deleteTodo(req.user.id, req.params.id);
      return successResponse(res, 'Todo berhasil dihapus secara soft delete.', todo, 200);
    } catch (error) {
      next(error);
    }
  },

  restoreTodo: async (req, res, next) => {
    try {
      const todo = await todoService.restoreTodo(req.user.id, req.params.id);
      return successResponse(res, 'Todo berhasil dipulihkan.', todo, 200);
    } catch (error) {
      next(error);
    }
  },
};
