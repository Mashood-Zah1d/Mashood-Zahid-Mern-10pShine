import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { errorHandler } from './MiddleWare/errorHandler.js';
import { verifyJwt } from './MiddleWare/Auth.MiddleWare.js';

const app = express();

// Body parser
app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true,limit:"16kb"}));

// Static files
app.use(express.static("public"));

// Cookie parser
app.use(cookieParser());

// CORS middleware **must come BEFORE any routes or JWT check**
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true // required for sending cookies
}));

// Routes that do NOT require auth
import userRoute from '../src/Routes/User.Routes.js'
app.use("/api/v1/users", userRoute); // login, signup, getCurrentUser (maybe protected later)

// JWT verification for protected routes only
import noteRoute from '../src/Routes/Note.Routes.js'
app.use("/api/v1/notes", verifyJwt, noteRoute);

// Error handler **must be last**
app.use(errorHandler);

export default app;
