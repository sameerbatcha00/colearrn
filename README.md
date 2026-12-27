# CoLearn – AI-Enabled Peer-to-Peer Collaborative Learning Platform

**Module 1: Student Profile & Skill Management**

CoLearn is a modern, full-stack educational SaaS web application built with **React.js (Vite)**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)**. This repository implements **Module 1 only**, providing a secure, structured foundation for student identity, technical and non-technical skill management, proficiency tracking, and learning interests.

> **Scope Notice:** Future modules (Fair Team Formation, Personalized Skill Matching, Digital Peer Assessment, and Real-Time Collaboration Tracking) are intentionally excluded from this release while keeping the codebase cleanly architected for future integration.

---

## Features Implemented (Module 1)

- **Public Landing Page**: Responsive SaaS landing page with Hero section, abstract 3D visual preview, Features showcase, How It Works steps, About CoLearn section, architecture roadmap, and Footer.
- **Authentication & Security**:
  - Student Registration with full validation (name, register number, department, year of study, college email, password & confirmation).
  - Duplicate email and register number protection.
  - Secure password hashing via `bcryptjs` (salt rounds: 12).
  - JWT authentication (`Remember Me` 30-day session option), protected frontend routes & API middleware.
  - Password recovery flow (`/forgot-password`) and authenticated password change in Settings.
  - Helmet security headers, rate limiting, input sanitization, and strict owner-only data access.
- **Student Dashboard**:
  - Personalized welcome banner (`Welcome back, [Student Name]!`).
  - Profile completion card with circular SVG progress ring and interactive checklist.
  - Real-time statistics cards (Total Skills, Technical Skills, Non-Technical Skills, Profile Completion).
  - Recharts bar chart comparing Technical vs. Non-Technical skills across proficiency levels.
  - Proficiency overview donut chart & progress bars (`Beginner`, `Intermediate`, `Advanced`).
  - Learning interests summary and live Recent Profile Updates timeline.
- **Student Profile Management**:
  - Dedicated **My Profile** and **Edit Profile** views.
  - Personal, Academic, and Career Interest details.
  - Profile picture upload (`multer`, JPG/PNG/WebP/GIF up to 2 MB) and removal.
- **Technical Skill Management**:
  - 12 built-in suggestions + unlimited custom technical skills.
  - Add, edit, delete (with confirmation modal), search, and filter by proficiency level.
  - Duplicate prevention per student profile.
- **Non-Technical Skill Management**:
  - 10 built-in soft skill suggestions + custom skill creation.
  - Full CRUD, search, proficiency badges, and filtering.
- **Learning Interests Management**:
  - Multi-select grid of 12 popular domains + custom topics.
  - Persistent save bar with unsaved change detection.
- **UX & Design**:
  - Premium SaaS palette (`#5145E5` Indigo, `#8B5CF6` Soft Purple, `#F8FAFC` Slate).
  - Light theme default + optional **Dark Mode** toggle persisted in `localStorage`.
  - Smooth Framer Motion transitions, skeleton loaders, toast notifications, empty states, and responsive mobile drawer navigation.

---

## Project Structure

```text
co learn/
├── package.json                  # Convenience scripts to run both API and Web
├── .env.example                  # Root environment variable template
├── README.md
├── server/
│   ├── .env.example
│   ├── package.json
│   ├── server.js                 # Express app & server bootstrap
│   ├── config/
│   │   └── db.js                 # MongoDB Mongoose connection
│   ├── models/
│   │   └── Student.js            # Student schema + skill/activity/notification sub-schemas
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── skillController.js
│   │   └── interestController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── studentRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT protection middleware
│   │   ├── errorMiddleware.js    # Centralized error handling
│   │   ├── uploadMiddleware.js   # Multer avatar image upload
│   │   └── validateMiddleware.js # Input sanitization & validation
│   ├── utils/
│   │   ├── constants.js
│   │   ├── generateToken.js
│   │   ├── profileMetrics.js     # Dynamic completion % & stats computation
│   │   └── seed.js               # Demo student seeder script
│   └── uploads/avatars/          # Stored profile pictures
└── client/
    ├── index.html
    ├── package.json
    ├── vite.config.js            # Dev proxy to backend API (:5000)
    ├── public/favicon.svg
    └── src/
        ├── main.jsx
        ├── App.jsx               # React Router configuration
        ├── styles/               # index.css, landing.css, auth.css, dashboard.css
        ├── utils/                # constants.js, validators.js, formatters.js
        ├── services/             # api.js, authService.js, studentService.js
        ├── context/              # AuthContext, ThemeContext, ToastContext
        ├── hooks/                # useAuth, useTheme, useToast, useDebounce
        ├── layouts/              # PublicLayout, DashboardLayout
        ├── components/           # Reusable UI components
        └── pages/                # Landing, Auth, Dashboard, Profile, Skills, Interests, Settings
```

---

## REST API Endpoints

### Authentication
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new student account |
| `POST` | `/api/auth/login` | Public | Authenticate student & receive JWT |
| `GET` | `/api/auth/me` | Private | Fetch logged-in student record |
| `PUT` | `/api/auth/change-password` | Private | Change account password |
| `POST` | `/api/auth/forgot-password` | Public | Generate password reset token |
| `POST` | `/api/auth/reset-password` | Public | Reset password with valid token |

### Student Profile
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/students/profile` | Private | Get profile with stats & completion |
| `PUT` | `/api/students/profile` | Private | Update profile & preferences |
| `DELETE` | `/api/students/profile` | Private | Permanently delete student account |
| `POST` | `/api/students/profile/avatar` | Private | Upload profile picture (`multipart/form-data`) |
| `DELETE` | `/api/students/profile/avatar` | Private | Remove profile picture |
| `PUT` | `/api/students/notifications/read` | Private | Mark all notifications as read |

### Technical & Non-Technical Skills
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/students/technical-skills` | Private | List technical skills |
| `POST` | `/api/students/technical-skills` | Private | Add technical skill |
| `PUT` | `/api/students/technical-skills/:skillId` | Private | Update technical skill |
| `DELETE` | `/api/students/technical-skills/:skillId` | Private | Delete technical skill |
| `GET` | `/api/students/non-technical-skills` | Private | List non-technical skills |
| `POST` | `/api/students/non-technical-skills` | Private | Add non-technical skill |
| `PUT` | `/api/students/non-technical-skills/:skillId` | Private | Update non-technical skill |
| `DELETE` | `/api/students/non-technical-skills/:skillId` | Private | Delete non-technical skill |

### Learning Interests
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/students/interests` | Private | Get selected learning interests |
| `PUT` | `/api/students/interests` | Private | Replace/save learning interests |

---

## Prerequisites

- **Node.js** v18+ (tested on v22)
- **npm** v9+
- **MongoDB** running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas connection string)

---

## Installation & Setup

1. **Install all dependencies** (root, backend, and frontend):
   ```bash
   npm run install:all
   ```

2. **Configure Environment Variables**:
   Copy `server/.env.example` to `server/.env` and update values if needed:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/colearn_db
   JWT_SECRET=your_strong_random_secret_here
   JWT_EXPIRES_IN=7d
   CLIENT_URL=http://localhost:5173
   ```

3. **Start MongoDB** (if not already running as a Windows service):
   ```bash
   mongod --dbpath "C:\data\db"
   ```

4. **(Optional) Seed a Demo Student Account**:
   ```bash
   npm run seed
   ```
   - **Email:** `aarav.sharma@colearn.edu`
   - **Password:** `Password@123`

5. **Run the Application**:
   - **Both Frontend & Backend together:**
     ```bash
     npm run dev
     ```
   - **Or separately:**
     ```bash
     # Terminal 1 – Backend API (http://localhost:5000)
     npm run dev:server

     # Terminal 2 – Frontend App (http://localhost:5173)
     npm run dev:client
     ```

6. **Production Frontend Build**:
   ```bash
   npm run build:client
   ```

---

## Future Module Readiness

The `Student` document cleanly encapsulates identity, technical/non-technical skill arrays with proficiency enums, and learning interests. Future CoLearn modules (Fair Team Formation, Skill Matching, Peer Assessment, and Collaboration Tracking) can consume these records directly via Mongoose references or REST services without altering Module 1.
