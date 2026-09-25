# Sathish Portfolio — Full Stack Web Application Walkthrough

The **Sathish Portfolio** full-stack web application has been built matching the exact folder hierarchy requested.

---

## 📂 Project Architecture

```text
sathish-portfolio/
│
├── frontend/
│   ├── public/
│   │   └── profile.jpg                 # Profile headshot asset
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx              # Sticky header, mobile drawer, section detection
│   │   │   ├── Hero.jsx                # Headline, status badges, profile photo, social links
│   │   │   ├── About.jsx               # Bio, specialization pillars, degree highlights
│   │   │   ├── Skills.jsx              # Categorized skills grid with level indicators
│   │   │   ├── Projects.jsx            # Project cards with links, tags, and highlights
│   │   │   ├── Education.jsx           # Vertical timeline of B.E. CS degree & HSC
│   │   │   ├── Certifications.jsx      # Credentials from Meta, MongoDB, Udemy
│   │   │   ├── Contact.jsx            # Interactive contact form & API integration
│   │   │   └── Footer.jsx              # Quick links, social icons, back-to-top button
│   │   │
│   │   ├── App.jsx                     # Root application container
│   │   ├── main.jsx                    # React entry file
│   │   └── index.css                   # Glassmorphism design system & variables
│   │
│   ├── package.json                    # Dependencies: React, Lucide Icons, Vite
│   └── .env                            # VITE_API_URL environment config
│
├── backend/
│   ├── models/
│   │   └── Message.js                  # Mongoose Schema (name, email, subject, message)
│   │
│   ├── routes/
│   │   └── messageRoutes.js            # Router mapping for /api/messages
│   │
│   ├── controllers/
│   │   └── messageController.js        # Controller with MongoDB + in-memory fallback
│   │
│   ├── server.js                       # Express server entry point
│   ├── package.json                    # Express, Mongoose, CORS, Dotenv
│   └── .env                            # PORT, MONGO_URI, CLIENT_URL environment config
│
└── README.md                           # Documentation & quick start guide
```

---

## 🌟 Highlights of Implementation

### 1. Modern Glassmorphism Visual Aesthetics
- **Color System**: Curated HSL dark palette (`#0a0d14`), glowing indigo/cyan gradients, translucent card backgrounds (`backdrop-filter: blur`), and vibrant badges.
- **Typography**: Paired **Plus Jakarta Sans** for headings/body and **Fira Code** for tech stack tags.

### 2. Full Stack Message System
- **API Endpoint**: `POST /api/messages`
- **Validation**: Server-side & client-side validation for email formats and required fields.
- **Resilience**: Integrated MongoDB schema via Mongoose with automatic fallback to in-memory store if MongoDB is offline.

---

## ⚡ How to Run Locally

### Backend Server (`http://localhost:5000`)
```bash
cd backend
npm install
npm run dev
```

### Frontend Application (`http://localhost:5173`)
```bash
cd frontend
npm install
npm run dev
```
