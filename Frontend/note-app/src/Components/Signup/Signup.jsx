import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input, Button } from "../index";
import { useForm } from "react-hook-form";
import { Signup as signupService } from "../../Service/User.Service";

function Signup() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  // ✅ Single message state
  const [message, setMessage] = useState(null);
  // { type: "success" | "error", text: string }

  const signup = async (data) => {
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("username", data.username);
      formData.append("fullname", data.fullname);
      formData.append("email", data.email);
      formData.append("password", data.password);

      if (data.profilepic?.[0]) {
        formData.append("profilepic", data.profilepic[0]);
      }

      const res = await signupService(formData);

      if (!res?.success) {
        throw new Error(res?.message || "Signup failed");
      }

      setMessage({
        type: "success",
        text: "Account created successfully! Redirecting to login...",
      });

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Something went wrong",
      });
    }
  };

  // Optional auto-clear
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-gray-100 font-sans antialiased px-4">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-8 sm:p-10">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Create Account
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Join us and start organizing your thoughts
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
        <form
          className="space-y-4"
          onSubmit={handleSubmit(signup)}
          encType="multipart/form-data"
        >
          <Input
            label="Full Name"
            type="text"
            placeholder="e.g. John Doe"
            {...register("fullname", { required: true })}
          />

          <Input
            label="Username"
            type="text"
            placeholder="e.g. johndoe123"
            {...register("username", { required: true })}
          />

          <Input
            label="Email"
            type="email"
            placeholder="name@example.com"
            {...register("email", { required: true })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Create a strong password"
            {...register("password", { required: true })}
          />

          {/* Profile Pic */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-300">
              Profile Picture
            </label>
            <input
              type="file"
              {...register("profilepic")}
              className="
                block w-full text-sm text-gray-400
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-indigo-900/40 file:text-indigo-300
                hover:file:bg-indigo-900/60
              "
            />
          </div>

          <Button
            type="submit"
            className="w-full py-3 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/30 transition transform hover:-translate-y-0.5"
          >
            Sign Up
          </Button>
        </form>

        {/* Login Link */}
        <p className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
