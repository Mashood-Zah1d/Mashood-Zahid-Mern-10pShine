import User from "../Model/User.Model.js";
import ApiError from "../Utils/ApiError.js";
import ApiResponse from "../Utils/ApiResponse.js";
import { uploadonCloudinary } from "../Utils/Cloudinary.js";
import { SendResetPasswordEmail } from "../Utils/Email.js";

export const GenerateToken = async (userId, UserModel = User) => {
  const user = await UserModel.findById(userId);
  if (!user) throw new Error("User not found");

  const accessToken = await user.GenerateAccessToken();
  const refreshToken = await user.GenerateRefreshToken();

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return { accessToken, refreshToken };
};

// --------- SIGNUP ---------
export const Signup = (UserModel = User, cloudinaryUpload = uploadonCloudinary) =>
  async (req, res) => {
    const { username, fullname, email, password } = req.body;

    if ([username, fullname, email, password].some(f => !f?.trim())) {
      throw new ApiError(400, "Incomplete Information Provided");
    }

    const existingUser = await UserModel.findOne({ $or: [{ email }, { username }] });
    if (existingUser) throw new ApiError(400, "User With Same Information Already Exist");

    let avatar = req.files?.profilepic?.[0]?.path;
    if (avatar) avatar = await cloudinaryUpload(avatar);

    const user = await UserModel.create({
      username,
      Fullname: fullname,
      email,
      password,
      avatar
    });

    const createdUser = await UserModel.findById(user._id).select("-password -refreshToken");

    return res.status(200).json(new ApiResponse(200, createdUser, "User Created Successfully"));
  };

// --------- LOGIN ---------
export const Login = (UserModel = User, generateTokenFn = GenerateToken) =>
  async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) throw new ApiError(400, "Incomplete Information Provided!");

    const user = await UserModel.findOne({ email });
    if (!user) throw new ApiError(401, "User Doesn't Exist");

    const isPasswordCorrect = await user.isPasswordCorrect(password);
    if (!isPasswordCorrect) throw new ApiError(401, "Wrong Password");

    const { accessToken, refreshToken } = await generateTokenFn(user._id, UserModel);

    const options = { httpOnly: true, secure: false, sameSite: "lax", maxAge: 1000 * 60 * 60 * 24 };
    const loggedInUser = await UserModel.findById(user._id).select("-password -refreshToken");

    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json(new ApiResponse(200, loggedInUser, "User Logged In Successfully!"));
  };

// --------- LOGOUT ---------
export const Logout = (UserModel = User) =>
  async (req, res) => {
    await UserModel.findByIdAndUpdate(req.user._id, { refreshToken: "undefined" }, { new: true });
    const options = { httpOnly: true, secure: false };

    return res
      .status(200)
      .clearCookie("accessToken", options)
      .clearCookie("refreshToken", options)
      .json(new ApiResponse(200, {}, "User Logged Out"));
  };

// --------- CHANGE PASSWORD ---------
export const ChangePassword = (UserModel = User) =>
  async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    const user = await UserModel.findById(req.user._id);
    if (!user) throw new ApiError(401, "Unauthorized");

    const isCorrect = await user.isPasswordCorrect(oldPassword);
    if (!isCorrect) throw new ApiError(400, "Incorrect Password");

    user.password = newPassword;
    await user.save({ validateBeforeSave: false });

    return res.status(200).json(new ApiResponse(200, {}, "Password Has Been Changed"));
  };

// --------- FORGOT PASSWORD ---------
export const ForgotPassword = (UserModel = User, SendEmail = SendResetPasswordEmail) =>
  async (req, res) => {
    const { email } = req.body;
    if (!email) throw new ApiError(400, "Email Required");

    const user = await UserModel.findOne({ email });
    if (!user) throw new ApiError(404, "User Not Found");

    const code = Math.floor(100000 + Math.random() * 900000);
    user.resetCode = code;
    user.resetCodeExpires = Date.now() + 10 * 60 * 1000;
    await user.save({ validateBeforeSave: false });

    const emailSent = await SendEmail(email, code);
    if (!emailSent) throw new ApiError(500, "Failed to send reset email");

    return res.status(200).json(new ApiResponse(200, {}, "Reset Code Sent To Email"));
  };

// --------- VERIFY RESET CODE ---------
export const VerifyResetCode = (UserModel = User) =>
  async (req, res) => {
    const { email, code } = req.body;
    if (!email || !code) throw new ApiError(400, "Email and Code Required");

    const user = await UserModel.findOne({ email });
    if (!user) throw new ApiError(404, "User Not Found");
    if (user.resetCode !== Number(code)) throw new ApiError(400, "Invalid Reset Code");
    if (user.resetCodeExpires < Date.now()) throw new ApiError(400, "Code Expired");

    return res.status(200).json(new ApiResponse(200, {}, "Code Verified"));
  };

// --------- RESET PASSWORD ---------
export const ResetPassword = (UserModel = User) =>
  async (req, res) => {
    const { email, code, newPassword } = req.body;
    if (!email || !code || !newPassword) throw new ApiError(400, "All Fields Required");

    const user = await UserModel.findOne({ email });
    if (!user) throw new ApiError(404, "User Not Found");
    if (user.resetCode !== Number(code)) throw new ApiError(400, "Invalid Reset Code");
    if (user.resetCodeExpires < Date.now()) throw new ApiError(400, "Code Expired");

    user.password = newPassword;
    user.resetCode = null;
    user.resetCodeExpires = null;
    await user.save({ validateBeforeSave: false });

    return res.status(200).json(new ApiResponse(200, {}, "Password Reset Successfully"));
  };

// --------- GET CURRENT USER ---------
export const getCurrentUser = (UserModel = User) =>
  async (req, res) => {
    if (!req.user) throw new ApiError(401, "Login First");
    return res.status(200).json(new ApiResponse(200, req.user, "Currently Logged In User"));
  };
