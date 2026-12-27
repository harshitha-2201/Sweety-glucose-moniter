# Sweety – Blood Glucose Tracker

A full-stack blood glucose tracking application that allows users to record daily glucose readings, manage their records, and monitor their progress through daily and monthly reports.

## Features

- User registration and login with JWT authentication.
- Secure password hashing using bcrypt.
- Add, view, update, and delete glucose readings.
- Record readings across four time slots:
  - Morning
  - After breakfast
  - After lunch
  - After dinner
- Daily glucose reports.
- Month-to-date reports.
- Previous-month reports.
- Dashboard with glucose summaries.
- User-specific reading records.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React

**Backend**
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcrypt

## Project Structure

```text
Sweety-Glucose-Tracker/
├── client/
│   ├── src/
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── scripts/
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the application:

- Node.js and npm
- PostgreSQL
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/harshitha-2201/Sweety-glucose-moniter.git
cd Sweety-glucose-moniter
```

### 1. Database Setup

1. Open PostgreSQL using pgAdmin or psql.
2. Create a database named `sweety_db`.
3. Run the SQL commands/schema scripts provided in the server project to create the required tables.

### 2. Backend Setup

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` as a reference and configure your PostgreSQL credentials and JWT secret.

Start the backend:

```bash
npm start
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Glucose Readings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/readings` | Add a reading |
| GET | `/api/readings` | Get user readings |
| PUT | `/api/readings/:id` | Update a reading |
| DELETE | `/api/readings/:id` | Delete a reading |

### Reports

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reports/daily?date=YYYY-MM-DD` | Daily report |
| GET | `/api/reports/month-to-date?date=YYYY-MM-DD` | Month-to-date report |
| GET | `/api/reports/previous-month?date=YYYY-MM-DD` | Previous-month report |

Protected endpoints require a valid JWT bearer token.

## Testing

- Backend API endpoints were tested using Postman.
- Authentication and protected routes were checked.
- Reading creation, retrieval, updating, and deletion were tested.
- Daily and monthly report endpoints were tested.
- Frontend functionality was tested through the application.

## Notes

### Assumptions
- Each user can maintain their own glucose records.
- A maximum of four readings can be recorded per day, one for each supported time slot.
- Glucose values are recorded in mg/dL.
- The application uses PostgreSQL for persistent data storage.

### Future Improvements
- Add automated backend and frontend tests.
- Improve data visualization with interactive charts.
- Add reminders for recording glucose readings.
- Deploy the application for public access.

## Author

Developed as a full-stack application using React.js, Node.js, Express.js, and PostgreSQL.
