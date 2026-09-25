# Sathish — Full Stack Developer Portfolio 🚀

A modern, high-performance, full-stack developer portfolio built with **React.js**, **Node.js**, **Express.js**, and **MongoDB**. Designed with sleek glassmorphism aesthetics, fluid micro-interactions, responsive navigation, and direct API-driven contact handling.

---

## 📁 Directory Structure

```text
sathish-portfolio/
│
├── frontend/
│   ├── public/
│   │   └── profile.jpg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Certifications.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── .env
│
├── backend/
│   ├── models/
│   │   └── Message.js
│   │
│   ├── routes/
│   │   └── messageRoutes.js
│   │
│   ├── controllers/
│   │   └── messageController.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## ✨ Key Features

- **Responsive Dark-Glassmorphism UI**: Built with custom CSS variables, gradient glowing borders, and smooth section scrolling.
- **Interactive Component Architecture**:
  - **Navbar**: Sticky glass navigation with mobile hamburger menu and scroll section highlight.
  - **Hero**: Sathish profile photo, status badges, intro headline, quick stats, and social links.
  - **About**: Engineering philosophy, core pillars, degree summary, and tech background.
  - **Skills**: Categorized skill pills (Frontend, Backend, Database, Core) with interactive level progress indicators.
  - **Projects**: Portfolio cards with live demo links, code repository buttons, and technology badges.
  - **Education**: Vertical timeline view of B.E. Computer Science degree, coursework, and honors.
  - **Certifications**: Industry credentials from Meta, MongoDB, and Udemy with verification links.
  - **Contact**: Connected to Node/Express backend REST API for message persistence with success/error alerts.
  - **Footer**: Social links, quick navigation, and back-to-top button.
- **Backend API**:
  - Express.js REST API with input validation.
  - MongoDB & Mongoose Schema integration with resilient in-memory fallback.
  - CORS and security headers enabled.

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (Vite build system)
- **Lucide React** Icons
- **Vanilla CSS3** (Custom design system with CSS tokens, Flexbox & Grid)
- **Google Fonts** (Plus Jakarta Sans & Fira Code)

### Backend
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose ORM**
- **dotenv** & **CORS**

---

## 🚀 Getting Started

### 1. Install Backend Dependencies & Start Server

```bash
cd backend
npm install
npm run dev
```

The backend API server will run at: `http://localhost:5000`

### 2. Install Frontend Dependencies & Start Vite Server

```bash
cd frontend
npm install
npm run dev
```

The frontend application will launch at: `http://localhost:5173`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API Health Check |
| `POST` | `/api/messages` | Send contact message (Body: `name`, `email`, `subject`, `message`) |
| `GET` | `/api/messages` | Retrieve submitted messages |

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/sathish_portfolio
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 👨‍💻 Author

**Sathish** — *Full Stack Software Developer*  
- Portfolio: [http://localhost:5173](http://localhost:5173)  
- Email: sathish.dev@example.com
