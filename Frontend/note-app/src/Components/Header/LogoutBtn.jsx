import React from 'react'
import { Logout } from '../../Service/User.Service';
import { useDispatch } from 'react-redux'
import { logout } from '../../Features/authSlice';
import { useNavigate } from 'react-router-dom';
function LogoutBtn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const LogoutHandler = async () => {
    try {
      const result = await Logout();

      if (result?.data.success=== true) {
        dispatch(logout())
        navigate("/login");
      }
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  }
  return (
    <button
      onClick={LogoutHandler}
      className='ml-2 px-4 py-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-all duration-200'
    >
      Logout
    </button>
  )
}

export default LogoutBtn