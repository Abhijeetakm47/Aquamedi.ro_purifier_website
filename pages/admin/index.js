import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Lock } from 'lucide-react';
import { getAdminPassword, isAdminAuthenticated, setAdminAuth } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isAdminAuthenticated()) {
      router.replace('/admin/dashboard');
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const expected = getAdminPassword();
    if (password.trim() === expected) {
      setAdminAuth(true);
      toast.success('Welcome, Admin!');
      await router.replace('/admin/dashboard');
    } else {
      toast.error('Invalid password');
    }
    setLoading(false);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <p className="font-orbitron text-cyan animate-pulse">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-4">
      <div className="glass-card p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Lock className="text-cyan mx-auto mb-4" size={40} />
          <h1 className="font-orbitron text-2xl text-white">Admin Login</h1>
          <p className="text-gray-400 text-sm mt-2">Aquamedi Dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-gray-400 text-sm">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-glass mt-1"
              placeholder="Enter admin password"
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" disabled={loading} className="w-full btn-neon disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="text-gray-500 text-xs text-center mt-6">
          Default password: <span className="text-cyan">aquamedi@admin123</span>
        </p>
        <p className="text-gray-600 text-xs text-center mt-2">
          URL: <span className="text-gray-400">/admin/dashboard</span>
        </p>
      </div>
    </div>
  );
}
