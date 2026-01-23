import React from 'react'
import { Logout } from '../../Service/User.Service'
import { useDispatch } from 'react-redux'
import { logout } from '../../Features/authSlice';
function LogoutBtn() {
    const dispatch = useDispatch();
    
    const LogoutHandler = async() => {
       try {
        const result = await Logout();
 
        if(result === 200) {
         dispatch(logout())
        }
       } catch (error) {
         console.error("Logout failed:", error.message);
       }
    }
  return (
    <button className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'>Logout</button>
  )
}

export default LogoutBtn