import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isRegister) {
      if (!username || !password || !nickname) {
        setError('请填写所有字段');
        return;
      }
      if (password.length < 6) {
        setError('密码至少6位');
        return;
      }
      const success = register(username, password, nickname);
      if (success) {
        navigate('/');
      } else {
        setError('用户名已存在');
      }
    } else {
      if (!username || !password) {
        setError('请输入用户名和密码');
        return;
      }
      const success = login(username, password);
      if (success) {
        navigate('/');
      } else {
        setError('用户名或密码错误');
      }
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-forest-50 via-white to-emerald-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-forest-500 to-forest-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-stone-800">
            {isRegister ? '注册账号' : '欢迎回来'}
          </h1>
          <p className="text-stone-500 mt-2">
            {isRegister ? '创建账号，开始记录你的发现' : '登录以管理物种信息或提交发现'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-stone-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">昵称</label>
                <input
                  type="text"
                  value={nickname}
                  onChange={e => setNickname(e.target.value)}
                  placeholder="你的显示名称"
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">用户名</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="请输入用户名"
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">密码</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="请输入密码"
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-500 transition-all pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-forest-600 to-forest-700 text-white rounded-xl font-semibold hover:from-forest-700 hover:to-forest-800 transition-all shadow-md hover:shadow-lg"
            >
              <LogIn className="w-4 h-4" />
              {isRegister ? '注册' : '登录'}
            </button>
          </form>

          {!isRegister && (
            <div className="mt-4 p-4 bg-stone-50 rounded-xl">
              <p className="text-xs text-stone-500 text-center">
                管理员账号：<span className="font-mono text-stone-600">admin</span> / <span className="font-mono text-stone-600">admin123</span>
              </p>
            </div>
          )}

          <div className="mt-6 text-center">
            <button
              onClick={() => { setIsRegister(!isRegister); setError(''); }}
              className="text-sm text-forest-600 hover:text-forest-700 font-medium"
            >
              {isRegister ? '已有账号？立即登录' : '没有账号？注册新用户'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
