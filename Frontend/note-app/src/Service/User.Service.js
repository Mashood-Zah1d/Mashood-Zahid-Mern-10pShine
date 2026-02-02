import api from "../Api/api";

export const Signup = async (formData) => {
  try {
    const res = await api.post("users/signup", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || "Unable to signup. Please try again.";
    throw new Error(message);
  }
};

export const Login = async (data) => {
  try {
    const res = await api.post("/users/login", data);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Login failed");
  }
};

export const getCurrentUser = async () => {
  try {
    const res = await api.get("users/getCurrentUser");
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to get user");
  }
};

export const Logout = async () => {
  try {
    const res = await api.post("users/logout", {});
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Logout failed");
  }
};

export const ForgotPassword = async (email) => {
  try {
    const res = await api.post("users/forgotPassword", { email });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to send reset email");
  }
};

export const VerifyResetCode = async (email, code) => {
  try {
    const res = await api.post("users/verifyResetCode", { email, code });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Invalid code");
  }
};

export const ResetPassword = async (email, code, newPassword) => {
  try {
    const res = await api.post("users/resetPassword", { email, code, newPassword });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to reset password");
  }
};

export const ChangePassword = async (oldPassword, newPassword) => {
  try {
    const res = await api.post("/users/change-password", { oldPassword, newPassword });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to change password");
  }
};
