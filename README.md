# 🏠 RentEase – Property Rental Portal

RentEase is a full-stack Property Rental Portal developed to make property searching and rental management easier. Users can explore properties, view property details, save favourites, and book property visits.

## 🚀 Features

### Customer Features
- Customer Registration and Login
- Browse available properties
- Search and explore property details
- Add properties to Wishlist
- Book property visits
- View and manage bookings
- Customer Dashboard

### Admin Features
- Admin Login
- Admin Dashboard
- Manage property listings
- Manage customers
- Manage customer inquiries

### Security
- JWT Authentication
- Password Hashing
- Protected API endpoints

## 🛠️ Technologies Used

| Frontend | Backend | Database |
|---|---|---|
| React.js | ASP.NET Core Web API | PostgreSQL |
| HTML | C# | Entity Framework Core |
| CSS | REST API | |
| JavaScript | JWT Authentication | |

## 📂 Project Structure

```text
RentEase/
│
├── backend/
│   ├── Controllers/
│   ├── Data/
│   ├── DTOs/
│   ├── Migrations/
│   ├── Models/
│   ├── Services/
│   └── Program.cs
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/manishapardhiwillovate-source/RentEase.git
cd RentEase
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder and configure:

```env
VITE_API_URL=http://localhost:5255/api
VITE_AUTH_API_URL=http://localhost:5255/api/Auth
```

Start frontend:

```bash
npm run dev
```

Open: http://localhost:5173

### 3. Backend Setup

Open another terminal:

```bash
cd backend
dotnet restore
```

Configure your PostgreSQL connection string and JWT settings in `appsettings.json` (use your own local secrets).

Apply database migrations:

```bash
dotnet ef database update
```

Run backend:

```bash
dotnet run
```

Backend API: http://localhost:5255

## 🗄️ Database

RentEase uses PostgreSQL with Entity Framework Core for database management.

## 🔐 Authentication

The application uses JWT-based authentication and password hashing for user authentication.

## 👩‍💻 Developer

**Project Name:** RentEase – Property Rental Portal

**Technology:** React, ASP.NET Core Web API, PostgreSQL

**Purpose:** Full-stack web development learning and project demonstration.

## 📌 Future Enhancements

- Online payment integration
- Email notifications
- Advanced property filters
- Property image upload
- Live deployment

---

⭐ If you like this project, feel free to explore the repository!
## 📸 Project Screenshots

### Home Page

![RentEase Home Page](home.png)
### Customer Dashboard

![Customer Dashboard](customer-dashboard.png)
