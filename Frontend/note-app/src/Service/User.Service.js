import axios from 'axios';
import api from '../Api/api.js';

export const Signup = async (username,fullname,email,password,profilepic) => {
   try {
    const user = await api.post("users/signup",{username,fullname,email,password,profilepic});
    return user;
   } catch (error) {
    console.log(error.message);
   }
}

export const Login = async (email,password) => {
   try {
    const user = await api.post("users/signup",{email,password});
    return user;
   } catch (error) {
    console.log(error.message);
   }

}

export const getCurrentUser = async () => {
   try {
    const user = await api.get("users/getCurrentUser");
    return user.data;
   } catch (error) {
    console.log(error.message);
}}
