import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input, Button } from "../index";
import { useForm } from "react-hook-form";
import { Signup as signupService } from "../../Service/User.Service";

function Signup() {
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();

  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const signup = async (data) => {
    setMessage(null);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("fullname", data.fullname);
      formData.append("username", data.username);
      formData.append("email", data.email);
      formData.append("password", data.password);

      if (data.profilepic?.[0]) {
        formData.append("profilepic", data.profilepic[0]);
      }

      const res = await signupService(formData);

      if (!res || res.success !== true) {
        throw new Error(res?.message || "Signup failed");
      }

      setMessage({ type: "success", text: res.message });
      reset();
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(null), 4000);
    return () => clearTimeout(t);
  }, [message]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 px-4">
      <div
        className="
          relative w-full max-w-md p-8 sm:p-10
          rounded-3xl
          bg-gradient-to-br from-[#0b1220] via-[#0f172a] to-[#020617]
          border border-white/10
          shadow-[0_30px_80px_-25px_rgba(0,0,0,0.9)]
          transition-all duration-500
          hover:shadow-indigo-500/20
        "
      >

        <div className="absolute inset-0 rounded-3xl bg-indigo-500/10 blur-2xl -z-10" />

        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">
            Create Account
          </h2>
          <p className="text-sm text-gray-400 mt-3">
            Welcome aboard — let’s get you started 🚀
          </p>
        </div>

        {message && (
          <div
            className={`mb-6 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              message.type === "success"
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-rose-500/10 text-rose-400"
            }`}
          >
            {message.text}
          </div>
        )}

        <form
          onSubmit={handleSubmit(signup)}
          className="space-y-5"
          encType="multipart/form-data"
        >
          <Input
            label="Full Name"
            placeholder="John Doe"
            {...register("fullname", { required: true })}
          />

          <Input
            label="Username"
            placeholder="john_doe"
            {...register("username", { required: true })}
          />

          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            {...register("email", { required: true })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            {...register("password", { required: true })}
          />

          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-400">
              Profile Picture
            </label>
            <input
              type="file"
              {...register("profilepic")}
              className="
                block w-full text-xs text-gray-400
                file:mr-4 file:py-2 file:px-4
                file:rounded-xl file:border-0
                file:bg-indigo-500/10 file:text-indigo-300
                hover:file:bg-indigo-500/20
                transition-all
              "
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="
              w-full py-3 mt-6 rounded-2xl
              font-semibold tracking-wide
              bg-gradient-to-r from-indigo-500 via-sky-500 to-purple-500
              hover:from-indigo-600 hover:via-sky-600 hover:to-purple-600
              transition-all duration-300
              hover:scale-[1.03] active:scale-[0.97]
              shadow-lg shadow-indigo-500/30
              disabled:opacity-60 disabled:cursor-not-allowed
            "
          >
            {loading ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-400 hover:text-indigo-300 transition"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
