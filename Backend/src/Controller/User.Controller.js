import { asyncFunction } from "../Utils/AsyncFunction.js";
import User from "../Model/User.Model.js";
import ApiError from "../Utils/ApiError.js";
import ApiResponse from "../Utils/ApiResponse.js";
import { uploadonCloudinary } from "../Utils/Cloudinary.js";
import { SendResetPasswordEmail } from "../Utils/Email.js";

const GenerateToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const accessToken = await user.GenerateAccessToken();

    const refreshToken = await user.GenerateRefreshToken();

    user.refreshToken = refreshToken;

    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    throw new Error("Something went wrong while generating tokens");
  }
};


export const Signup = async (req, res) => {
  // User Data Will Come From Body
  // Check Required Data Exist
  // Check If User Already Exist 
  // Check If Photo Exist
  // Photo Send To Cloudinary
  // Create a new User 
  // Return Response If All ok
  console.log(req.body);
  
  const { username, fullname, email, password } = req.body;
   
  if ([username, fullname, email, password].some((feild) => feild.trim() === "")) {
    throw new ApiError(400, "Incomplete Information Provided");
  }

  const isUser = await User.findOne({
    $or: [{ email }, { username }]
  })

  if (isUser) {
    throw new ApiError(400, "User With Same Information Already Exist");
  }

  let profilepic = req.files?.profilepic[0].path;

  if (!profilepic) {
    throw new ApiError(400, "Profile Pic Dosent Exist");
  }

  profilepic = await uploadonCloudinary(profilepic);

  if (!profilepic) {
    throw new ApiError(500, "Internal Issue Occured While Uploading Picture. Retry!");
  }

  const user = await User.create({
    username,
    email,
    Fullname: fullname,
    password,
    avatar: profilepic
  });

  const createdUser = await User.findOne({ _id: user._id }).select("-password -refreshToken")

  res.status(200).json(new ApiResponse(200, createdUser, "User Created Succesfully"));
}

export const Login = async (req, res) => {
  //Get Data From Body
  //Check If Data Is Complete
  //Check If User Exist 
  //Check If Password Is Correct
  //Generate Refresh And Access Token 
  // Return Response

  const { email, password } = req.body;

  if (!(email && password)) {
    throw new ApiError(400, "Incomplete Information Provided. Try Again With Proper Information!");
  }

  const isUser = await User.findOne({
    email
  });

  if (!isUser) {
    throw new ApiError(401, "User Dosent Exist. Register First Or Use Correct Email!");
  }

  const isPasswordCorrect = await isUser.isPasswordCorrect(password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Wrong Password. Try Again With Correct Passsword!");
  }

  const { accessToken, refreshToken } = await GenerateToken(isUser._id);

  const options = {
    httpOnly: true,
    secure: false,
    sameSite: "lax", 
    maxAge: 1000 * 60 * 60 * 24 
  };
  const loggedinUser = await User.findById(isUser._id).select(" -refreshToken -password");

  
  return res.status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, loggedinUser, "User Logged In Successfully!"));
}
export const Logout = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user._id,
    {
      $set: {
        refreshToken: "undefined"
      }

    },
    {
      new: true
    }
  )
  const options = {
    httpOnly: true,
    secure: false
  }

  return res.status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "User Logged Out"))
}

export const ChangePassword = asyncFunction(async (req, res) => {
  // Take OldPassword And NewPassword
  // Check If User is LoggedIn And Authorized
  // Check If Old Password Is Correct
  // Update New Password 
  // Return Response

  const { oldPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id);

  if (!user) {
    throw new ApiError(401, "unAuthorized");
  }

  const isPasswordCorrect = await user.isPasswordCorrect(oldPassword);

  if (!isPasswordCorrect) {
    throw new ApiResponse(400, "Incorrect Password!");
  }

  user.password = newPassword;
  user.save({ validateBeforeSave: false });

  res.status(200).json(new ApiResponse(200, {}, "Password Has Been Changed"));
})

export const ForgotPassword = asyncFunction(async (req, res) => {
  const { email } = req.body;

  if (!email) throw new ApiError(400, "Please enter your email");

  const user = await User.findOne({ email });
  if (!user) throw new ApiError(404, "User not found");


  const code = Math.floor(100000 + Math.random() * 900000);


  user.resetCode = code;
  user.resetCodeExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  await user.save({ validateBeforeSave: false });


  const emailSent = await SendResetPasswordEmail(email, code);
  if (!emailSent) throw new ApiError(500, "Failed to send reset email");

  return res.status(200).json({ message: "Reset code sent to email" });
});

export const VerifyResetCode = asyncFunction(async (req, res) => {
  const { email, code } = req.body;

  if (!email || !code) throw new ApiError(400, "Email and code are required");

  const user = await User.findOne({ email });
  if (!user) throw new ApiError(404, "User not found");

  if (user.resetCode !== Number(code))
    throw new ApiError(400, "Invalid reset code");

  if (user.resetCodeExpires < Date.now())
    throw new ApiError(400, "Code expired");

  return res.status(200).json({ message: "Code verified" });
});

export const ResetPassword = asyncFunction(async (req, res) => {
  const { email, code, newPassword } = req.body;

  if (!email || !code || !newPassword)
    throw new ApiError(400, "All fields are required");

  const user = await User.findOne({ email });
  if (!user) throw new ApiError(404, "User not found");

  if (user.resetCode !== Number(code))
    throw new ApiError(400, "Invalid reset code");

  if (user.resetCodeExpires < Date.now())
    throw new ApiError(400, "Code expired");


  user.password = newPassword;


  user.resetCode = null;
  user.resetCodeExpires = null;

  await user.save();

  return res.status(200).json({ message: "Password reset successfully" });
});

export const getCurrentUser = asyncFunction(async (req, res) => {
  console.log(req.user);
  if (req.user === "undefined") {
    throw new ApiError(401, "Login First");
  }

  return res.status(200).json(new ApiResponse(200, req.user, "Currently Logged In User."))
});