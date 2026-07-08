# NOTES

## 1. AI Usage

AI was used as a development assistant during this project. It was primarily used for:

- Discussing API design and project structure.
- Explaining Prisma queries and Express routing.
- Assisting with React component organization.
- Helping debug frontend and backend issues.
- Suggesting implementation approaches for filtering, pagination, validation, and summary calculations.

All generated suggestions were reviewed, integrated, tested, and modified as required before being included in the final project.

---

## 2. Database Schema

The application uses two tables:

### Category

| Field | Type |
|------|------|
| id | Integer (Primary Key) |
| name | String |
| monthlyBudget | Float |

### Expense

| Field | Type |
|------|------|
| id | Integer (Primary Key) |
| amount | Float |
| description | String |
| date | DateTime |
| categoryId | Integer (Foreign Key) |

Relationship:

- One Category can have many Expenses.
- Each Expense belongs to one Category.

Deleting a category with existing expenses is restricted to preserve expense history and maintain referential integrity.

---

## 3. Scaling to 1 Million Expenses

If the application needed to support approximately one million expense records, the following improvements would be considered:

- Add database indexes on frequently queried columns such as `categoryId` and `date`.
- Continue using server-side pagination to avoid loading all records.
- Optimize database queries and avoid unnecessary data retrieval.
- Cache frequently requested summary data where appropriate.
- Introduce connection pooling and load balancing for high traffic.
- Consider partitioning large tables if the dataset grows significantly.

---

## 4. Simplifications Made

To keep the implementation focused on the assignment requirements, the following simplifications were made:

- Single-user application (no authentication or authorization).
- Minimal user interface without advanced styling.
- No charts or graphical analytics.
- No file upload or export functionality.
- No recurring expenses or notifications.
- Uses SQLite as the local database for simplicity.