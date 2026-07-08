# Expense Tracker

A full-stack Expense Tracker application built using React, Node.js, Express, Prisma, and SQLite. The application allows users to manage categories, track expenses, filter records, view summaries, and monitor budget usage.

---

## Features

### Category Management
- Create Category
- View Categories
- Update Category
- Delete Category (restricted if expenses exist)

### Expense Management
- Create Expense
- View Expenses
- Update Expense
- Delete Expense

### Filters
- Filter by Category
- Filter by Start Date
- Filter by End Date

### Pagination
- Server-side pagination using Prisma `skip` and `take`.

### Summary
- Category-wise budget summary
- Total amount spent
- Remaining budget
- Over Budget / Within Budget status

---

## Tech Stack

### Frontend
- React
- Vite
- Axios

### Backend
- Node.js
- Express.js
- Prisma ORM

### Database
- SQLite

---

## Project Structure

```
expense-tracker/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── prisma/
│   ├── middleware/
│   ├── prismaClient.js
│   └── app.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── README.md
└── NOTES.md
```

---

## Backend Setup

Open a terminal:

```bash
cd backend

npm install

npx prisma migrate dev

npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## API Endpoints

### Categories

| Method | Endpoint |
|--------|----------|
| POST | /categories |
| GET | /categories |
| PUT | /categories/:id |
| DELETE | /categories/:id |

### Expenses

| Method | Endpoint |
|--------|----------|
| POST | /expenses |
| GET | /expenses |
| PUT | /expenses/:id |
| DELETE | /expenses/:id |

Supports:

- Category Filter
- Date Filter
- Pagination

Example:

```
GET /expenses?category=Food&page=1
```

### Summary

```
GET /summary
```

Returns:

- Category
- Budget
- Total Spent
- Remaining Budget
- Over Budget Status

---

## Validation

Server-side validation is implemented for:

- Required fields
- Positive expense amount
- Valid date
- Existing category
- Category deletion restriction

---

## Author

Leo