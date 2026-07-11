# To-Do List Backend

Backend profesional untuk aplikasi To-Do List menggunakan Express.js, PostgreSQL, Prisma ORM, JWT, dan Zod.

## Fitur

- Registrasi dan login user
- Autentikasi JWT
- CRUD Todo
- Soft delete dan restore todo
- Filter berdasarkan status, prioritas, deadline, keyword
- Pagination dan sorting
- Validasi input
- Error handling global

## Cara Install

```bash
npm install
```

## Cara Konfigurasi Environment

1. Salin file `.env.example` menjadi `.env`
2. Sesuaikan nilai `DATABASE_URL` dan `JWT_SECRET`

```bash
cp .env.example .env
```

## Cara Migrasi Database

```bash
npx prisma migrate dev --name init
```

## Cara Menjalankan Project

```bash
npm run dev
```

## Cara Menjalankan Seeder

```bash
npm run prisma:seed
```

## Daftar Endpoint

### Auth

- POST `/api/auth/register`
- POST `/api/auth/login`

### Todo

- GET `/api/todos`
- GET `/api/todos/:id`
- POST `/api/todos`
- PUT `/api/todos/:id`
- DELETE `/api/todos/:id`
- PATCH `/api/todos/restore/:id`

## Contoh Request

### Register

```json
{
  "name": "Budi",
  "email": "budi@example.com",
  "password": "password123"
}
```

### Login

```json
{
  "email": "budi@example.com",
  "password": "password123"
}
```

### Create Todo

```json
{
  "title": "Belajar Prisma",
  "description": "Mempelajari ORM Prisma",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-07-20T10:00:00.000Z"
}
```

## Contoh Response

```json
{
  "success": true,
  "message": "Todo berhasil dibuat.",
  "data": {
    "id": "clx123",
    "title": "Belajar Prisma",
    "description": "Mempelajari ORM Prisma",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-07-20T10:00:00.000Z",
    "createdAt": "2026-07-11T00:00:00.000Z",
    "updatedAt": "2026-07-11T00:00:00.000Z"
  }
}
```
