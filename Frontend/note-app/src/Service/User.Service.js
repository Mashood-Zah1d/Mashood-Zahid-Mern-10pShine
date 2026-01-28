import axios from 'axios';
import api from '../Api/api';

export const Signup = async (username,fullname,email,password,profilepic) => {
   try {
    const user = await api.post("users/signup",{username,fullname,email,password,profilepic});
    if(user.status !== "200"){
      return user.message;
    }
    return user.data;
   } catch (error) {
    console.log(error.message);
   }
}

export const Login = async (data) => {
  try {
    const response = await api.post("/users/login", data); 
    // response.data = { success, message, data }

    // Always return response.data
    return response.data;
  } catch (err) {
    // If server sends an error response
    if (err.response && err.response.data) {
      throw new Error(err.response.data.message || "Login failed");
    }
    throw new Error(err.message || "Login failed");
  }
};



export const getCurrentUser = async () => {
   try {
    const user = await api.get("users/getCurrentUser");
    return user.data;
   } catch (error) {
    console.log(error.message);
}
}

export const Logout = async () => {
   try {
    const user = await api.post("users/logout",{});
    return user;
   } catch (error) {
    console.log(error.message);
}}

export const ForgotPassword = async (email) => {
  try {
    const res = await api.post("users/forgotPassword", { email });
    return res.data;
  } catch (error) {
    console.log(error.message);
    throw error;
  }
};


export const VerifyResetCode = async (email, code) => {
  try {
    const res = await api.post("users/verifyResetCode", { email, code });
    return res.data;
  } catch (error) {
    console.log(error.message);
    throw error;
  }
};


export const ResetPassword = async (email, code, newPassword) => {
  try {
    const res = await api.post("users/resetPassword", { email, code, newPassword });
    return res.data;
  } catch (error) {
    console.log(error.message);
    throw error;
  }
};