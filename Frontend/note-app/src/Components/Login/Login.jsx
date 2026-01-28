import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { login as setUser } from "../../Features/authSlice";
import { Login as Loginapi } from "../../Service/User.Service";
import { Input, Button } from "../index";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState("");
  const [response, setResponse] = useState("");

  const login = async (data) => {
    setError("");
    setResponse("");

    try {
      const res = await Loginapi(data); // API returns { success, data: user, message }

      if (!res.success) throw new Error(res.message);

      // ✅ Set user in Redux immediately
      dispatch(setUser(res.data));  

      setResponse("Login successful! Redirecting...");
      navigate("/"); // now Home.jsx can read userData immediately
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
            Welcome Back
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Sign in to continue to your notes
          </p>
        </div>

        {response && (
          <div className="bg-green-50 text-green-600 px-4 py-3 rounded-lg mb-6 text-sm">
            {response}
          </div>
        )}
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit(login)}>
          <div className="space-y-1">
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: true })}
            />
          </div>

          <div className="space-y-1">
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              {...register("password", { required: true })}
            />
          </div>

          <Button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Login;
