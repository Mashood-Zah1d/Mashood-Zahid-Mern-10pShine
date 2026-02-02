import React, { useState } from 'react';
import { Container, LogoutBtn } from '../index';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiChevronDown } from 'react-icons/fi';

function Header() {
  const authStatus = useSelector(state => state.auth.authStatus);
  const user = useSelector(state => state.auth.userData);
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);

  const navItems = [
    { name: 'Home', slug: "/", active: true },
    { name: "Login", slug: "/login", active: !authStatus },
    { name: "Signup", slug: "/signup", active: !authStatus },
    { name: "All Posts", slug: "/all-posts", active: authStatus },
    { name: "Add Post", slug: "/add-post", active: authStatus },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gray-900/70 backdrop-blur-xl border-b border-gray-700 shadow-xl">
      <Container>
        <nav className="flex items-center justify-between h-16 relative">

          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => navigate('/')}
          >
            <div className="w-12 h-12 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-extrabold text-3xl shadow-lg transition-all duration-500 hover:scale-110 hover:shadow-indigo-500/80 animate-pulse-slow">
              N
            </div>
            <span className="text-3xl font-bold tracking-tight bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-purple-400 text-transparent">
              10pShine
            </span>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex ml-auto items-center gap-6">
            {navItems.map(item =>
              item.active && (
                <li key={item.name} className="relative group">
                  <button
                    onClick={() => navigate(item.slug)}
                    className="px-5 py-2 rounded-xl text-sm font-medium text-white
                      transition-all duration-300
                      hover:text-indigo-100
                      before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-0.5 before:bg-indigo-500 before:transition-all before:duration-300 group-hover:before:w-full
                      hover:scale-105"
                  >
                    {item.name}
                  </button>
                </li>
              )
            )}

            {/* Profile Dropdown */}
            {authStatus && user && (
              <li className="relative">
                <button
                  onClick={() => setProfileMenu(!profileMenu)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 transition-all duration-300 hover:scale-[1.02] shadow-md"
                >
                  <img
                    src={user.avatar && user.avatar.startsWith("http") ? user.avatar : "/default-avatar.png"}
                    alt={user.username}
                    className="w-8 h-8 rounded-full object-cover border border-gray-600"
                  />
                  <span className="text-white text-sm font-medium">{user.username}</span>
                  <FiChevronDown className={`text-white transition-transform duration-300 ${profileMenu ? "rotate-180" : ""}`} />
                </button>

                {profileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-xl shadow-xl flex flex-col py-2 z-50 animate-slideDown">
                    <button
                      className="px-4 py-2 text-sm text-white hover:bg-gray-700 hover:text-indigo-400 transition-colors w-full text-left"
                      onClick={() => { navigate('/profile-details'); setProfileMenu(false); }}
                    >
                      Details
                    </button>
                    <button
                      className="px-4 py-2 text-sm text-white hover:bg-gray-700 hover:text-indigo-400 transition-colors w-full text-left"
                      onClick={() => { navigate('/change-password'); setProfileMenu(false); }}
                    >
                      Change Password
                    </button>
                    <LogoutBtn className="px-4 py-2 text-sm text-white hover:bg-red-700/60 transition-colors w-full text-left" onClick={() => setProfileMenu(false)} />
                  </div>
                )}
              </li>
            )}
          </ul>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden ml-auto">
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="p-2 rounded-md text-white hover:bg-gray-700/30 transition-all duration-300"
            >
              {mobileMenu ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenu && (
            <ul className="absolute top-16 right-0 w-64 bg-gray-900/95 backdrop-blur-lg border border-gray-700 rounded-xl shadow-2xl flex flex-col p-4 gap-3 md:hidden animate-slideDown">
              {navItems.map(item =>
                item.active && (
                  <li key={item.name}>
                    <button
                      onClick={() => { navigate(item.slug); setMobileMenu(false); }}
                      className="w-full text-left px-4 py-2 rounded-lg text-white hover:text-indigo-100 hover:bg-indigo-600/25 transition-all duration-300 hover:scale-105"
                    >
                      {item.name}
                    </button>
                  </li>
                )
              )}
              {authStatus && user && (
                <>
                  <li>
                    <button
                      onClick={() => { navigate('/profile-details'); setMobileMenu(false); }}
                      className="w-full text-left px-4 py-2 rounded-lg text-white hover:bg-gray-700 transition-all duration-300 hover:scale-105"
                    >
                      Details
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => { navigate('/change-password'); setMobileMenu(false); }}
                      className="w-full text-left px-4 py-2 rounded-lg text-white hover:bg-gray-700 transition-all duration-300 hover:scale-105"
                    >
                      Change Password
                    </button>
                  </li>
                  <li>
                    <LogoutBtn className="w-full text-left px-4 py-2 rounded-lg text-white hover:bg-red-700/60 transition-all duration-300 hover:scale-105" />
                  </li>
                </>
              )}
            </ul>
          )}

        </nav>
      </Container>
    </header>
  );
}

export default Header;
