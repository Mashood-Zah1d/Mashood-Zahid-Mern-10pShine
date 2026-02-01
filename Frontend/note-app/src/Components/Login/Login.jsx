import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { login as setUser } from "../../Features/authSlice";
import { Login as Loginapi } from "../../Service/User.Service";
import { Input, Button } from "../index";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  // ✅ Single message state (best practice)
  const [message, setMessage] = useState(null);
  // message = { type: "success" | "error", text: string }

  const login = async (data) => {
    setMessage(null);

    try {
      const res = await Loginapi(data);

      if (!res?.success) {
        throw new Error(res?.message || "Login failed");
      }

      dispatch(setUser(res.data));

      setMessage({
        type: "success",
        text: "Login successful! Redirecting...",
      });

      navigate("/");
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Something went wrong",
      });
    }
  };

  // Optional: auto clear message
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-gray-100 font-sans antialiased">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-8 sm:p-10">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Welcome Back
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Sign in to continue to your notes
          </p>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`px-4 py-3 rounded-lg mb-6 text-sm ${
              message.type === "success"
                ? "bg-green-900/30 text-green-400"
                : "bg-red-900/30 text-red-400"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit(login)}>
          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            className="bg-gray-900 text-gray-100 border-gray-700 focus:border-indigo-500"
            {...register("email", { required: true })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            className="bg-gray-900 text-gray-100 border-gray-700 focus:border-indigo-500"
            {...register("password", { required: true })}
          />

          <Button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition"
          >
            Sign In
          </Button>
        </form>

        {/* Signup link */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-indigo-400 hover:text-indigo-300 font-medium"
          >
            Create one
          </Link>
        </p>
         <Link
            to="/forgot-password"
            className="text-indigo-400 hover:text-indigo-300 font-medium"
          >
            Forgot Password
          </Link>
      </div>
    </div>
  );
}

export default Login;
