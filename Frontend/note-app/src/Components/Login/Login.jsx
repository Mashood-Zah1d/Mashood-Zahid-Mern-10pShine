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

  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (data) => {
    setMessage(null);
    setLoading(true);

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

      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(null), 3000);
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
            Welcome Back
          </h2>
          <p className="text-sm text-gray-400 mt-3">
            Sign in to continue to your notes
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

        <form onSubmit={handleSubmit(login)} className="space-y-5">
          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            {...register("email", { required: true })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            {...register("password", { required: true })}
          />

          <Button
            type="submit"
            disabled={loading}
            className={`
              w-full py-3 mt-2 rounded-2xl
              font-semibold tracking-wide
              bg-gradient-to-r from-indigo-500 via-sky-500 to-purple-500
              hover:from-indigo-600 hover:via-sky-600 hover:to-purple-600
              transition-all duration-300
              hover:scale-[1.02] active:scale-[0.97]
              shadow-lg shadow-indigo-500/30
              disabled:opacity-60 disabled:cursor-not-allowed
            `}
          >
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-6 flex justify-between text-sm text-gray-400">
          <Link
            to="/signup"
            className="font-semibold text-indigo-400 hover:text-indigo-300 transition"
          >
            Create Account
          </Link>
          <Link
            to="/forgot-password"
            className="font-semibold text-indigo-400 hover:text-indigo-300 transition"
          >
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
