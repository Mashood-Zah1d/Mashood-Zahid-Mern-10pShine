# Note App – MERN Stack Application

A full-stack Note Taking Application built using the MERN Stack (MongoDB, Express.js, React.js, Node.js).  
This application allows users to securely register, login, and manage their personal notes with full CRUD functionality.

---

## Features

### Authentication
- User Registration
- User Login
- JWT-based Authentication
- Protected Routes
- Password Hashing using bcrypt
- Secure HTTP-only Cookies

### Notes Management
- Create Notes
- View All Notes
- Update Notes
- Delete Notes
- Notes linked to authenticated users

### Security
- Encrypted Password Storage
- JWT Verification Middleware
- CORS Configuration
- Centralized Error Handling

### Testing & Code Quality
- Unit Testing using Jest
- API Testing using Supertest
- SonarQube Integration
- ESLint Configuration

---

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS / Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Testing
- Jest
- Supertest

### Development Tools
- Nodemon
- ESLint
- SonarQube

---

## Project Structure

```
Note-App/
│
├── Backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── tests/
│   ├── app.js
│   └── server.js
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Mashood-Zah1d/Mashood-Zahid-Mern-10pShine/tree/develop
cd note-app
```

---

## Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run the backend server:

```bash
npm run dev
```

Backend will run on:

```
http://localhost:8000
```

---

## Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## Authentication Flow

1. User registers with email and password.
2. Password is hashed using bcrypt before saving.
3. JWT token is generated upon login.
4. Token is stored in HTTP-only cookie.
5. Middleware verifies JWT for protected routes.
6. Only authenticated users can access their notes.

---

## Running Tests

Inside the Backend folder:

```bash
npm test
```

Testing includes:
- Unit Tests
- API Integration Tests

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT generation |

---


## Author

Mashood Zahid  


---

