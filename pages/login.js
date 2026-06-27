import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { LogIn, Building2, UserPlus, User, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

export default function Login() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);
  const user = useAuthStore((s) => s.user);
  
  const [activeTab, setActiveTab] = useState('login');
  
  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Register form state
  const [regName, setRegName] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState('buyer');
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) router.replace('/shop');
  }, [user, router]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      toast.success(`Welcome back, ${result.user.name}!`);
      router.push('/shop');
    } else {
      toast.error(result.error);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!regEmail.includes('@') || regEmail.length < 5) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (regPassword.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }
    setLoading(true);
    const result = register(regEmail, regPassword, regName, regCompany, regRole);
    setLoading(false);
    
    if (result.success) {
      toast.success('Registration successful! Please sign in.');
      setEmail(regEmail);
      setPassword(regPassword);
      setActiveTab('login');
      // Reset register state
      setRegName('');
      setRegCompany('');
      setRegEmail('');
      setRegPassword('');
    } else {
      toast.error(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col justify-between">
      <Navbar />
      <main className="pt-28 pb-16 flex items-center justify-center px-4 flex-1">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-slate-800 border border-slate-700 mb-4">
              {activeTab === 'login' ? (
                <Building2 className="text-cyan" size={28} />
              ) : (
                <UserPlus className="text-cyan" size={28} />
              )}
            </div>
            <h1 className="font-orbitron text-2xl text-white">
              {activeTab === 'login' ? 'B2B Partner Login' : 'B2B Partner Registration'}
            </h1>
            <p className="text-slate-400 text-sm mt-2">
              {activeTab === 'login' 
                ? 'Sign in to view wholesale pricing and bulk tiers' 
                : 'Create an account with your own email to access B2B features'}
            </p>
          </div>

          {/* Custom Switcher Tabs */}
          <div className="flex bg-slate-900/80 border border-slate-800 rounded-lg p-1 mb-6">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                activeTab === 'login' 
                  ? 'bg-cyan/20 text-cyan border border-cyan/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                activeTab === 'register' 
                  ? 'bg-cyan/20 text-cyan border border-cyan/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          <div className="glass-card p-6">
            {activeTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Business Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-glass"
                    placeholder="buyer@aquamedi.in"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-glass"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <button type="submit" disabled={loading} className="w-full btn-neon flex items-center justify-center gap-2 disabled:opacity-50 mt-6">
                  <LogIn size={18} />
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="input-glass"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Company Name</label>
                  <input
                    type="text"
                    value={regCompany}
                    onChange={(e) => setRegCompany(e.target.value)}
                    className="input-glass"
                    placeholder="Acme Corp"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="input-glass"
                    placeholder="yourname@domain.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Password (min 6 chars)</label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="input-glass"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Account Type</label>
                  <select
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value)}
                    className="input-glass bg-slate-900 text-slate-300"
                  >
                    <option value="buyer">B2B Buyer (Retailer / Distributer)</option>
                    <option value="supplier">B2B Supplier (Manufacturer / Brand)</option>
                  </select>
                </div>
                <button type="submit" disabled={loading} className="w-full btn-neon flex items-center justify-center gap-2 disabled:opacity-50 mt-6">
                  <UserPlus size={18} />
                  {loading ? 'Creating Account...' : 'Create B2B Account'}
                </button>
              </form>
            )}
          </div>

          <div className="mt-6 p-4 rounded-lg bg-slate-800/40 border border-slate-700/50">
            <p className="text-xs text-slate-500 font-medium mb-2">Demo Accounts</p>
            <div className="space-y-1 text-xs text-slate-400">
              <p><span className="text-slate-300">Buyer:</span> buyer@aquamedi.in / buyer123</p>
              <p><span className="text-slate-300">Supplier:</span> supplier@aquamedi.in / supplier123</p>
            </div>
          </div>

          <p className="text-center text-sm text-slate-500 mt-6">
            Browse catalog without login?{' '}
            <Link href="/shop" className="text-cyan hover:underline">View Products</Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
