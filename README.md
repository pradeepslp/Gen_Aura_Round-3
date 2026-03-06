# 🏥 Hospitix: Hospital Analytics & Administrator Dashboard

Hospitix is a high-performance, visually stunning analytics platform tailored for modern hospital management. It transforms complex operational data into actionable insights through a premium user interface and robust backend services.

![Hospitix Dashboard Mockup](./docs/assets/dashboard_mockup.png)

---

## ✨ Key Features

- **💎 Premium Design System**: A sleek, dark-mode-first interface using Glassmorphism, tailored for executive monitoring.
- **📊 Real-time Operational Metrics**: Instant visibility into Total Queries, Resolved Cases, and Pending Tasks.
- **📈 Advanced Data Visualization**: Custom-built interactive charts (Bar, Line, and Area) providing deep dives into department performance.
- **⚡ High-Performance Backend**: Efficient Node.js/Express API with Prisma ORM for seamless data operations.
- **🔐 Secure Authentication**: Integrated JWT-based authentication with Bcrypt password hashing.
- **📱 Fully Responsive**: Optimized for every device, from high-resolution desktop monitors to mobile phones.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js 14, React, Tailwind CSS |
| **UI/UX** | Shadcn UI, Framer Motion, Lucide Icons |
| **Charts** | Recharts |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL (Supabase) |
| **ORM** | Prisma |

---

## 📂 Architecture Overview

```bash
Administrator dashboard/
├── frontend/               # Next.js Application
│   ├── src/
│   │   ├── app/           # Pages & Routing
│   │   ├── components/    # Modular UI Components
│   │   └── lib/           # Shared Logic & Utils
├── backend/                # Express API
│   ├── src/
│   │   ├── controllers/   # Business Logic
│   │   ├── lib/           # Prisma Client & DB Helpers
│   │   └── server.js      # API Entry point
│   └── prisma/            # Schema & Seeding
└── docs/                  # Documentation Assets
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v18.x or higher
- **Package Manager**: npm or yarn
- **Database**: A PostgreSQL instance (Supabase recommended)

### 2. Backend Installation
1. Navigate to `backend/` and install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file:
   ```env
   DATABASE_URL="your_postgresql_url"
   JWT_SECRET="your_secure_secret"
   PORT=5000
   ```
3. Initialize the database:
   ```bash
   npx prisma db push
   ```
4. Start the API:
   ```bash
   npm run dev
   ```

### 3. Frontend Installation
1. Navigate to `frontend/` and install dependencies:
   ```bash
   npm install
   ```
2. Start the application:
   ```bash
   npm run dev
   ```
3. Visit `http://localhost:3000` to access the dashboard.

---

## 📝 API Endpoints

- `POST /api/auth/login` - Administrator Authentication
- `GET /api/analytics` - System-wide performance metrics
- `GET /api/queries` - List of all patient inquiries
- `PUT /api/queries/:id` - Status and assignment updates

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Developed with ❤️ for Advanced Healthcare Management.

