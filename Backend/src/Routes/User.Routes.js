import { Router } from "express";
import { upload } from "../MiddleWare/Multer.Middleware.js";
import { Login, Signup } from "../Controller/User.Controller.js";

const router = Router();

router.route("/signup").post(upload.fields([
    {
    name: "profilepic",
    maxCount:1
    }
]),Signup);

router.route("/login").post(Login);

export default router;