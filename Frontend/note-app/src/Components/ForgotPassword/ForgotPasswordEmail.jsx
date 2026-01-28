import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button, Container } from '../index';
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
      const res = await ForgotPassword(data.email);
      if (res) {
        // Store email in localStorage or state to use in next step
        localStorage.setItem('resetEmail', data.email);
        navigate('/verify-code'); // go to next page
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[50vh] py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
          Forgot Password
        </h2>
        <p className="text-gray-500 mb-6 text-center text-sm">
          Enter your email to receive a password reset code
        </p>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(forgotpassword)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="name@example.com"
            {...register('email', { required: true })}
          />

          <Button
            type="submit"
            className="w-full shadow-lg shadow-indigo-500/30"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Code'}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default ForgotPasswordEmail;
