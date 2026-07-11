import prisma from '../config/database.js';
import { AppError } from '../utils/errors.js';

// Service untuk logika todo.
export const todoService = {
  createTodo: async (userId, data) => {
    return prisma.todo.create({
      data: {
        ...data,
        userId,
        dueDate: new Date(data.dueDate),
      },
    });
  },

  getTodos: async (userId, filters = {}) => {
    const {
      status,
      priority,
      keyword,
      deadline,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = filters;

    const where = {
      userId,
      deletedAt: null,
      ...(status ? { status } : {}),
      ...(priority ? { priority } : {}),
      ...(deadline ? { dueDate: { lte: new Date(deadline) } } : {}),
      ...(keyword
        ? {
            OR: [
              { title: { contains: keyword, mode: 'insensitive' } },
              { description: { contains: keyword, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [todos, total] = await Promise.all([
      prisma.todo.findMany({
        where,
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: Number(limit),
      }),
      prisma.todo.count({ where }),
    ]);

    return {
      todos,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  getTodoById: async (userId, todoId) => {
    const todo = await prisma.todo.findFirst({
      where: { id: todoId, userId, deletedAt: null },
    });

    if (!todo) {
      throw new AppError('Todo tidak ditemukan.', 404);
    }

    return todo;
  },

  updateTodo: async (userId, todoId, data) => {
    const existingTodo = await prisma.todo.findFirst({
      where: { id: todoId, userId, deletedAt: null },
    });

    if (!existingTodo) {
      throw new AppError('Todo tidak ditemukan.', 404);
    }

    return prisma.todo.update({
      where: { id: todoId },
      data: {
        ...data,
        ...(data.dueDate ? { dueDate: new Date(data.dueDate) } : {}),
      },
    });
  },

  deleteTodo: async (userId, todoId) => {
    const existingTodo = await prisma.todo.findFirst({
      where: { id: todoId, userId, deletedAt: null },
    });

    if (!existingTodo) {
      throw new AppError('Todo tidak ditemukan.', 404);
    }

    return prisma.todo.update({
      where: { id: todoId },
      data: { deletedAt: new Date() },
    });
  },

  restoreTodo: async (userId, todoId) => {
    const existingTodo = await prisma.todo.findFirst({
      where: { id: todoId, userId },
    });

    if (!existingTodo) {
      throw new AppError('Todo tidak ditemukan.', 404);
    }

    return prisma.todo.update({
      where: { id: todoId },
      data: { deletedAt: null },
    });
  },
};
