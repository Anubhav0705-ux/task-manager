# TaskFlow — Personal Task Manager

## Stack
- **Backend**: Node.js + Express + MySQL + JWT + bcrypt
- **Frontend**: React 18 + Tailwind CSS (CDN)

---

## Quick Start

### 1. Database
```sql
mysql -u root -p < schema.sql
```

### 2. Backend
```bash
cd backend
npm install
# Edit .env → set DB_PASSWORD and JWT_SECRET
npm start          # or: npm run dev  (requires nodemon)
```
Runs on: http://localhost:5000

### 3. Frontend
```bash
cd frontend
npm install
npm start
```
Runs on: http://localhost:3000

---

## .env (backend)
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=task_manager
JWT_SECRET=change_this_to_a_long_random_string
```

---

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/auth/register | ✗ | Register |
| POST | /api/auth/login | ✗ | Login → JWT |
| GET | /api/tasks | ✓ | Get tasks (filter: status, priority, category, search) |
| POST | /api/tasks | ✓ | Create task |
| PUT | /api/tasks/:id | ✓ | Update task |
| DELETE | /api/tasks/:id | ✓ | Delete task |
| PATCH | /api/tasks/:id/toggle | ✓ | Toggle status |

---

## Features
- JWT authentication (7-day tokens)
- Full CRUD for tasks
- Filter by status / priority / search
- Toggle task completion
- Dark mode (persisted)
- Stats: total / done / in-progress / pending
- Completion progress bar
- Overdue date highlighting
- Delete confirmation dialog
