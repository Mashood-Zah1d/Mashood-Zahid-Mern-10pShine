import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input, Button, Container } from "../index";
import { useForm } from "react-hook-form";
import { Signup as signupService } from "../../Service/User.Service";

function Signup() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState("");

  const signup = async (data) => {
    setError("");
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

      if (res) {
        navigate("/login");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
            Create Account
          </h2>
          <p className="text-gray-500 mt-2 text-sm">Join us and start organizing your thoughts</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        <form
          className="space-y-4"
          onSubmit={handleSubmit(signup)}
          encType="multipart/form-data"
        >
          <Input
            label="Full Name"
            type="text"
            placeholder="e.g. John Doe"
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            {...register("fullname", { required: true })}
          />

          <Input
            label="Username"
            type="text"
            placeholder="e.g. johndoe123"
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            {...register("username", { required: true })}
          />

          <Input
            label="Email"
            type="email"
            placeholder="name@example.com"
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            {...register("email", { required: true })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Create a strong password"
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            {...register("password", { required: true })}
          />

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Profile Picture</label>
            <input
              type="file"
              {...register("profilepic")}
              className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-indigo-50 file:text-indigo-700
                    hover:file:bg-indigo-100
                  "
            />
          </div>

          <Button type="submit" className="w-full py-3 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/30 transition-all transform hover:-translate-y-0.5">
            Sign Up
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
