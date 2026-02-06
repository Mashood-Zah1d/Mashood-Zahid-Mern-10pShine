import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Input, Button } from "../index";
import { ChangePassword as changePasswordService } from "../../Service/User.Service";

function ChangePassword() {
  const navigate = useNavigate();
  const { register, handleSubmit, watch } = useForm();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const submitPasswordChange = async (data) => {
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await changePasswordService(data.oldPassword, data.newPassword);
      setSuccess("Password changed successfully!");
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black px-4">
      <div className="w-full max-w-md bg-gray-800/90 backdrop-blur-md rounded-3xl shadow-2xl border border-gray-700 p-8 sm:p-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-white">Change Password</h2>
          <p className="text-gray-400 mt-2 text-sm">
            Update your account password securely
          </p>
        </div>

        {error && (
          <div className="bg-red-900/30 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm text-center">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-900/30 text-green-400 px-4 py-3 rounded-lg mb-6 text-sm text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit(submitPasswordChange)} className="space-y-6">
          <Input
            label="Old Password"
            type="password"
            placeholder="Enter current password"
            {...register("oldPassword", { required: "Old password is required" })}
            className="bg-gray-900 text-white placeholder-gray-500 border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />

          <Input
            label="New Password"
            type="password"
            placeholder="Enter new password"
            {...register("newPassword", {
              required: "New password is required",
              minLength: { value: 6, message: "Minimum length is 6" },
            })}
            className="bg-gray-900 text-white placeholder-gray-500 border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500"
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-2 bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
          >
            {loading ? "Updating..." : "Change Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default ChangePassword;
