import React from 'react';
import { useSelector } from 'react-redux';
import { Container } from '../Components/index';
import { useNavigate } from 'react-router-dom';
import { FiEdit2 } from 'react-icons/fi';

function UserDetail() {
  const user = useSelector(state => state.auth.userData); // get logged-in user
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <p>No user data found. Please log in.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black py-12 px-4">
      <Container>
        <div className="max-w-md mx-auto bg-gray-800/90 backdrop-blur-md rounded-3xl shadow-2xl border border-gray-700 p-8 sm:p-10">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-white">Your Profile</h2>
            <button
              onClick={() => navigate('/change-password')}
              className="flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300 font-semibold"
            >
              <FiEdit2 /> Edit Password
            </button>
          </div>

          {/* Profile Info */}
          <div className="flex flex-col items-center gap-4 mb-6">
            <img
              src={user.avatar && user.avatar.startsWith("http") ? user.avatar : "/default-avatar.png"}
              alt={user.username}
              className="w-24 h-24 rounded-full border-2 border-indigo-500 object-cover shadow-lg"
            />
            <h3 className="text-xl font-semibold text-white">{user.username}</h3>
            <p className="text-gray-400 text-sm">{user.email}</p>
          </div>

          {/* Details */}
          <div className="bg-gray-900/70 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex justify-between text-gray-300">
              <span className="font-medium">Username:</span>
              <span className="text-white">{user.username}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span className="font-medium">Email:</span>
              <span className="text-white">{user.email}</span>
            </div>
            {/* Add more user details here if available */}
          </div>

          {/* Optional Action */}
          <button
            onClick={() => navigate('/all-posts')}
            className="mt-6 w-full py-3 bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
          >
            Go to Posts
          </button>

        </div>
      </Container>
    </div>
  );
}

export default UserDetail;
