# 💸 ReimburseHub — Expense Management System

> A full-stack, real-time expense reimbursement platform built with **React**, **Node.js/Express**, **MongoDB Atlas**, and **Socket.IO**.

---

## 📌 Overview

ReimburseHub is a production-ready, role-based expense reimbursement system that allows employees to submit work expenses, managers to approve or reject them, and admins to oversee the entire organization's spending in real time.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Recharts |
| **UI Components** | Shadcn/UI, Radix UI, Lucide Icons |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas (Mongoose ODM) |
| **Authentication** | JWT (JSON Web Tokens) + bcrypt |
| **Real-Time** | Socket.IO |
| **File Uploads** | Multer |

---

## 🏗️ Project Structure

```
Reimbursement_system/
├── client/                    # React Frontend (Vite)
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/    # Reusable UI components
│   │   │   ├── context/       # Global state (AppContext + Socket.IO)
│   │   │   ├── pages/         # Route-level page components
│   │   │   └── routes.tsx     # React Router configuration
│   │   ├── main.tsx
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── server/                    # Express Backend
│   ├── config/
│   │   └── db.js              # MongoDB Atlas connection
│   ├── controllers/
│   │   ├── authController.js  # Login & registration logic
│   │   ├── expenseController.js # CRUD + Socket triggers
│   │   └── userController.js  # Admin user management
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verify + Role guard
│   ├── models/
│   │   ├── User.js            # Mongoose User schema
│   │   └── Expense.js         # Mongoose Expense schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── expenseRoutes.js
│   │   └── userRoutes.js
│   ├── uploads/               # Receipt storage (gitignored)
│   └── server.js              # Entry point (Express + Socket.IO)
│
├── .gitignore
└── README.md
```

---

## 👥 User Roles

### 🧑‍💼 Employee
- Submit expense requests with amount, category, date, description, and receipt upload
- View personal expense history with filtering & search
- Track real-time approval status (Pending / Approved / Rejected)
- Download attached receipts
- View monthly expense trend via interactive Area Chart

### 👔 Manager
- See all pending expense requests from all employees
- Approve or reject with comments/reasons via a dialog modal
- System Expense Trends graph showing approved vs pending by month
- Real-time notification badge for pending items

### 🛡️ Admin
- Full user management (view all users, manage roles)
- Approval workflow configuration (auto-approve limits, CFO thresholds)
- Rules & policy management (max expense amount, receipt requirements)
- Organization-wide stats dashboard

---

## ⚡ Real-Time Architecture

The app uses **Socket.IO** to synchronize all connected clients instantly:

```
Employee submits expense
      │
      ▼
Express API saves to MongoDB
      │
      ▼
Socket.IO broadcasts "expenseDataChanged"
      │
      ├──► Manager's browser receives event → UI refreshes
      ├──► Admin's browser receives event → Stat cards update
      └──► Employee's browser receives event → Status updates
```

No page refresh required. Changes propagate in **< 1 second** across all open sessions.

---

## 🔐 Authentication Flow

1. User registers/logs in via `/api/auth/login` or `/api/auth/register`
2. Backend validates credentials with **bcrypt** and returns a **JWT token**
3. Token is stored in `localStorage` and injected into every API request via Axios interceptor
4. Protected routes verify token using `authMiddleware.js`
5. Role-based guards (`admin`, `managerOrAdmin`) restrict access per endpoint

---

## 📊 API Endpoints

### Auth
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |

### Expenses
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/expenses` | Employee |
| GET | `/api/expenses/my` | Employee |
| GET | `/api/expenses` | Manager/Admin |
| PUT | `/api/expenses/:id/status` | Manager/Admin |
| PUT | `/api/expenses/bulk/status` | Manager/Admin |

### Users
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/api/users` | Admin only |

---

## 🛠️ Local Development Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/ParthKing-123/Reimbursement_system.git
cd Reimbursement_system
```

### 2. Setup the Backend
```bash
cd server
npm install
```

Create a `.env` file inside the `server/` folder:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

Start the backend:
```bash
npm run dev
```

### 3. Setup the Frontend
```bash
cd client
npm install
npm run dev
```

### 4. Access the App
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

---

## 📁 Environment Variables Reference

> ⚠️ **Never commit `.env` files.** They are excluded via `.gitignore`.

| Variable | Description |
|---|---|
| `MONGODB_URI` | Full MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for signing JWT tokens |
| `PORT` | Backend server port (default: 5000) |

---

## 📷 Receipt Uploads

Receipts are handled via **Multer** and stored in `server/uploads/`. Accepted formats: `.jpg`, `.jpeg`, `.png`, `.pdf`.

Uploads are served statically at:
```
http://localhost:5000/uploads/<filename>
```

---

## 🌐 Deployment Notes

- Set `MONGODB_URI` to your production Atlas cluster URI
- Configure CORS in `server.js` to only allow your frontend domain
- Use `pm2` or similar to manage the Node.js process in production
- Build the frontend with `npm run build` in the `client/` folder

---

## 📄 License

MIT © ParthKing-123
