import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '@/api/apiClient';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const DEMO_ACCOUNTS = [
  { label: 'Citizen (Madhapur)', email: 'citizen@sadaksaathi.in' },
  { label: 'Junior Officer', email: 'junior@sadaksaathi.in' },
  { label: 'Road Inspector', email: 'inspector@sadaksaathi.in' },
  { label: 'Executive Engineer', email: 'engineer@sadaksaathi.in' },
  { label: 'District Authority', email: 'district@sadaksaathi.in' },
  { label: 'State Authority', email: 'state@sadaksaathi.in' },
  { label: 'Contractor', email: 'contractor@sadaksaathi.in' },
  { label: 'Admin', email: 'admin@sadaksaathi.in' },
  { label: 'Super Admin', email: 'superadmin@sadaksaathi.in' },
];

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { checkUserAuth } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.auth.login(email, password);
      await checkUserAuth();
      navigate('/profile');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('Sadak@2026');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-5 flex flex-col items-center">
          <img src="/logo.svg" alt="Sadak Saathi" className="w-12 h-12 rounded-xl shadow-xl mb-2" />
          <h1 className="text-2xl font-bold text-white font-sora">Sadak Saathi</h1>
          <p className="text-blue-200/70 mt-0.5 text-xs">Your road companion. Roads made accountable.</p>
        </div>

        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 space-y-5">
          <h2 className="text-xl font-bold text-foreground font-sora text-center">Sign In</h2>

          {error && (
            <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                <Input
                  id="email"
                  type="email"
                  placeholder="citizen@sadaksaathi.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link to="/forgot-password" className="text-xs text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full gradient-primary border-0 text-white h-11" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Sign In
            </Button>
          </form>

          <div className="pt-2 border-t border-border/60">
            <p className="text-[11px] font-semibold text-muted-foreground uppercase mb-2">
              Quick-Fill Hyderabad Demo Logins (Password: Sadak@2026)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => fillDemo(acc.email)}
                  className="text-[11px] px-2 py-1 rounded-md bg-secondary hover:bg-accent text-foreground transition-colors"
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            New to Sadak Saathi?{' '}
            <Link to="/register" className="text-primary font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
