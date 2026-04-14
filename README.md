# 📚 LMS — Learning Management System (Node.js)

A RESTful backend API for a Learning Management System built with **Node.js**, **Express**, and **MongoDB**. The platform supports course management, user authentication, session scheduling, quizzes, subscriptions, and file uploads (videos & PDFs).

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express 5 | Web framework |
| MongoDB + Mongoose | Database & ODM |
| JWT | Authentication |
| Bcrypt | Password hashing |
| Joi | Request validation |
| Multer | File uploads (video & PDF) |

---

## 📁 Project Structure

```
LMS-node.js/
├── src/
│   ├── main.js                   # Entry point
│   ├── app.controller.js         # Root app router
│   ├── common/
│   │   ├── middleware/
│   │   │   ├── authinticate.js   # JWT authentication middleware
│   │   │   ├── authorize.js      # Role-based authorization middleware
│   │   │   └── multer.js         # File upload configuration
│   │   └── utils/
│   │       └── validation.js     # Shared validation utilities
│   ├── database/
│   │   └── connection.js         # MongoDB connection
│   ├── models/
│   │   ├── user.model.js
│   │   ├── course.model.js
│   │   ├── enrollment.model.js
│   │   ├── session.model.js
│   │   ├── question.model.js
│   │   └── transaction.model.js
│   └── modules/
│       ├── auth/                 # Register & login
│       ├── users/                # User management
│       ├── courses/              # Course CRUD
│       ├── sessions/             # Session scheduling
│       ├── questions/            # Quiz questions
│       └── subscription/        # Subscription & transactions
└── uploads/
    ├── pdfs/                     # Uploaded PDF files
    └── video/                    # Uploaded video files
```

---

## ⚙️ Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

---

## 🛠️ Installation

**1. Clone the repository**

```bash
git clone https://github.com/Barbarayoussef/LMS-node.js.git
cd LMS-node.js
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the root of the project:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/lms
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

**4. Start the development server**

```bash
npm run start:dev
```

The server will start with Node's built-in file watcher and auto-restart on changes.

---

## 🔌 API Modules

### 🔐 Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT token |

### 👤 Users
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Get all users (admin) |
| GET | `/api/users/:id` | Get a specific user |
| PUT | `/api/users/:id` | Update user profile |
| DELETE | `/api/users/:id` | Delete a user |

### 📖 Courses
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/courses` | Get all courses |
| GET | `/api/courses/:id` | Get course details |
| POST | `/api/courses` | Create a new course |
| PUT | `/api/courses/:id` | Update a course |
| DELETE | `/api/courses/:id` | Delete a course |

### 🎥 Sessions
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/sessions` | Get all sessions |
| POST | `/api/sessions` | Create a session (with video/PDF upload) |
| PUT | `/api/sessions/:id` | Update a session |
| DELETE | `/api/sessions/:id` | Delete a session |

### ❓ Questions
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/questions` | Get all questions |
| POST | `/api/questions` | Create a question |
| PUT | `/api/questions/:id` | Update a question |
| DELETE | `/api/questions/:id` | Delete a question |

### 💳 Subscription
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/subscription` | Subscribe to a course |
| GET | `/api/subscription` | Get subscription details |

---

## 🔒 Authentication

This API uses **JWT (JSON Web Tokens)**. After a successful login, include the token in the `Authorization` header for all protected routes:

```
Authorization: Bearer <your_token>
```

---

## 📂 File Uploads

The API supports uploading **video** and **PDF** files via `multipart/form-data`. Uploaded files are stored locally under:

- `uploads/video/` — for video files
- `uploads/pdfs/` — for PDF files

---

## 🗃️ Data Models

| Model | Description |
|---|---|
| `User` | Stores user accounts and roles |
| `Course` | Course information |
| `Enrollment` | Tracks user-course enrollments |
| `Session` | Individual lessons within a course |
| `Question` | Quiz questions linked to courses/sessions |
| `Transaction` | Payment/subscription transaction records |

---

## 📜 Scripts

| Script | Command | Description |
|---|---|---|
| Development | `npm run start:dev` | Start with Node's `--watch` flag (auto-restart) |

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License**.
