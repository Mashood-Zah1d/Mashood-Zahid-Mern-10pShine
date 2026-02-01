import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button } from '../index';
import { ResetPassword as resetPasswordApi } from '../../Service/User.Service';
import { useForm } from 'react-hook-form';

function ResetPassword() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const email = localStorage.getItem('resetEmail');
  const code = localStorage.getItem('resetCode');

  const resetpassword = async (data) => {
    setError('');
    setLoading(true);
    try {
      await resetPasswordApi(email, code, data.newPassword);

      // Clear stored email and code
      localStorage.removeItem('resetEmail');
      localStorage.removeItem('resetCode');

      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black px-4">
      <div className="w-full max-w-md bg-gray-800/90 backdrop-blur-md rounded-3xl shadow-2xl border border-gray-700 p-8 sm:p-10">

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-white">
            Reset Password
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Set a new strong password for your account
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/30 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(resetpassword)} className="space-y-6">
          <Input
            label="New Password"
            type="password"
            placeholder="Enter new password"
            className="bg-gray-900 text-white placeholder-gray-500 border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500"
            {...register('newPassword', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
          />

          <Button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
            disabled={loading}
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </Button>
        </form>

        {/* Back to login */}
        <p className="mt-6 text-center text-gray-400 text-sm">
          Remembered your password?{' '}
          <span
            onClick={() => navigate('/login')}
            className="font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer transition-colors"
          >
            Sign In
          </span>
        </p>

      </div>
    </div>
  );
}

export default ResetPassword;
