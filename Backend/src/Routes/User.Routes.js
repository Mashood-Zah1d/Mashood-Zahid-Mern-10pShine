import { Router } from "express";
import { upload } from "../MiddleWare/Multer.Middleware.js";
import { ChangePassword, ForgotPassword, getCurrentUser, Login, Logout, ResetPassword, Signup, VerifyResetCode } from "../Controller/User.Controller.js";
import { verifyJwt } from "../MiddleWare/Auth.MiddleWare.js";
const router = Router();

router.route("/signup").post(upload.fields([
    {
    name: "profilepic",
    maxCount:1
    }
]),Signup);

router.route("/login").post(Login());
router.route("/getCurrentUser").get(verifyJwt,getCurrentUser());
router.route("/logout").post(verifyJwt,Logout())
router.route("/changePassword").post(verifyJwt,ChangePassword())
router.route("/forgotPassword").post(ForgotPassword())
router.route("/verifyResetCode").post(VerifyResetCode())
router.route('/resetPassword').post(ResetPassword());
export default router;  