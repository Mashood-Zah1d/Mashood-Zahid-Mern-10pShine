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
    <div className="min-h-screen flex items-center justify-center bg-gradient from-indigo-500 to-purple-500 p-4">
      <Container>
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            Verify Code
          </h2>
          <p className="text-gray-600 mb-6 text-center">
            Enter the 6-digit code sent to <strong>{email}</strong>
          </p>

          {error && (
            <p className="text-red-500 mb-4 text-center">{error}</p>
          )}

          <form onSubmit={handleSubmit(verifycode)} className="space-y-4">
            <Input
              label="Verification Code"
              type="number"
              placeholder="Enter 6-digit code"
              {...register('code', { required: true })}
              className="w-full border border-gray-300 rounded-lg p-2"
            />

            <Button
              type="submit"
              className="w-full"
              bgColor="bg-indigo-600"
              textColor="text-white"
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Verify Code'}
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
}

export default VerifyCode;
