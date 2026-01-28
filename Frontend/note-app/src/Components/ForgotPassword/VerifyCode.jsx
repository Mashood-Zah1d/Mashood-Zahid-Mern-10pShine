import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button, Container } from '../index';
import { VerifyResetCode } from '../../Service/User.Service';
import { useForm } from 'react-hook-form';

function VerifyCode() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Get email from localStorage
  const email = localStorage.getItem('resetEmail');

  const verifycode = async (data) => {
    setError('');
    setLoading(true);
    try {
      const res = await VerifyResetCode(email, data.code);
      if (res) {
        // Store code in localStorage for next step
        localStorage.setItem('resetCode', data.code);
        navigate('/reset-password'); // go to next page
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
          Verify Code
        </h2>
        <p className="text-gray-500 mb-6 text-center text-sm">
          Enter the 6-digit code sent to <strong>{email}</strong>
        </p>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(verifycode)} className="space-y-4">
          <Input
            label="Verification Code"
            type="number"
            placeholder="000000"
            {...register('code', { required: true })}
            className="tracking-widest text-center"
          />

          <Button
            type="submit"
            className="w-full shadow-lg shadow-indigo-500/30"
            disabled={loading}
          >
            {loading ? 'Verifying...' : 'Verify Code'}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default VerifyCode;
