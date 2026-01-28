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

      localStorage.removeItem('resetEmail');
      localStorage.removeItem('resetCode');

      navigate('/login');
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
          Reset Password
        </h2>
        <p className="text-gray-500 mb-6 text-center text-sm">
          Set a new strong password for your account
        </p>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(resetpassword)} className="space-y-4">
          <Input
            label="New Password"
            type="password"
            placeholder="New password"
            {...register('newPassword', { required: true, minLength: 6 })}
          />

          <Button
            type="submit"
            className="w-full shadow-lg shadow-indigo-500/30"
            disabled={loading}
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
