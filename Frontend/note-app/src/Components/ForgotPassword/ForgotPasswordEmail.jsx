import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button } from '../index';
import { ForgotPassword } from '../../Service/User.Service';
import { useForm } from 'react-hook-form';

function ForgotPasswordEmail() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const forgotpassword = async (data) => {
    setError('');
    setLoading(true);

   try {
  await ForgotPassword(data.email);
  localStorage.setItem('resetEmail', data.email);
  navigate('/verify-code');
} catch (err) {
  setError(err.message || 'Something went wrong');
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
            Forgot Password
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Enter your email to receive a password reset code
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/30 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(forgotpassword)} className="space-y-6">
          <Input
            label="Email"
            type="email"
            placeholder="name@example.com"
            className="bg-gray-900 text-white placeholder-gray-500 border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500"
            {...register('email', { required: 'Email is required' })}
          />

          <Button
            type="submit"
            className="w-full py-3 mt-2 bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Code'}
          </Button>
        </form>

        {/* Login Link */}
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

export default ForgotPasswordEmail;
