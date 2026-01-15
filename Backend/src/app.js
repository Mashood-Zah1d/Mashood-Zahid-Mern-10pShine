import express from 'express'
import cookieParser from 'cookie-parser';
import cors from 'cors'
const app = express();
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())
app.use(cors({
    origin:process.env.Origin,
    credentials:true
}))

import userRoute from '../src/Routes/User.Routes.js'
import noteRoute from '../src/Routes/Note.Routes.js'

app.use("/api/v1/users",userRoute);
app.use("/api/v1/notes",noteRoute);

export default app;