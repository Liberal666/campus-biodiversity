import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Leaf, User, LogOut, Shield, PenLine } from 'lucide-react';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { path: '/', label: '首页' },
    { path: '/plants', label: '植物' },
    { path: '/animals', label: '动物' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-forest-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-gradient-to-br from-forest-500 to-forest-700 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif font-bold text-xl text-forest-800 hidden sm:block">
                校园生态图鉴
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-forest-100 text-forest-700'
                    : 'text-stone-600 hover:text-forest-700 hover:bg-forest-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {currentUser && (
              <Link
                to="/submit"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive('/submit')
                    ? 'bg-forest-100 text-forest-700'
                    : 'text-stone-600 hover:text-forest-700 hover:bg-forest-50'
                }`}
              >
                <span className="flex items-center gap-1">
                  <PenLine className="w-4 h-4" /> 投稿
                </span>
              </Link>
            )}
            {currentUser?.role === 'admin' && (
              <Link
                to="/admin"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive('/admin')
                    ? 'bg-amber-100 text-amber-700'
                    : 'text-stone-600 hover:text-amber-700 hover:bg-amber-50'
                }`}
              >
                <span className="flex items-center gap-1">
                  <Shield className="w-4 h-4" /> 管理
                </span>
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-forest-50 rounded-full">
                  <div className="w-6 h-6 bg-forest-200 rounded-full flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-forest-600" />
                  </div>
                  <span className="text-sm font-medium text-forest-700">
                    {currentUser.nickname}
                  </span>
                  {currentUser.role === 'admin' && (
                    <span className="text-xs bg-amber-200 text-amber-700 px-1.5 py-0.5 rounded-full font-medium">
                      管理员
                    </span>
                  )}
                </div>
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="退出登录"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 bg-forest-600 text-white rounded-lg text-sm font-medium hover:bg-forest-700 transition-colors shadow-sm hover:shadow-md"
              >
                登录
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-stone-600 hover:text-forest-600 hover:bg-forest-50 rounded-lg"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-forest-100 bg-white/95 backdrop-blur-md">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium ${
                  isActive(link.path)
                    ? 'bg-forest-100 text-forest-700'
                    : 'text-stone-600 hover:bg-forest-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {currentUser && (
              <Link
                to="/submit"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-sm font-medium text-stone-600 hover:bg-forest-50"
              >
                投稿
              </Link>
            )}
            {currentUser?.role === 'admin' && (
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-sm font-medium text-stone-600 hover:bg-amber-50"
              >
                管理后台
              </Link>
            )}
            <div className="border-t border-stone-100 pt-2 mt-2">
              {currentUser ? (
                <div className="flex items-center justify-between px-4 py-2">
                  <span className="text-sm text-forest-700">{currentUser.nickname}</span>
                  <button
                    onClick={() => { logout(); navigate('/'); setMenuOpen(false); }}
                    className="text-sm text-red-500 hover:text-red-600"
                  >
                    退出
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium text-forest-600"
                >
                  登录 / 注册
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
