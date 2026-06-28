import React, { useState } from 'react';
import { ShieldCheck, Eye, EyeOff, Lock, User, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginViewProps {
  onLogin: (name: string, role: string) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [username, setUsername] = useState('budi_admin');
  const [password, setPassword] = useState('pupr123');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Username dan password wajib diisi.');
      return;
    }

    // Basic mock logins
    if (username === 'budi_admin' && password === 'pupr123') {
      onLogin('Budi Santoso, M.T.', 'Administrator');
    } else if (username === 'hendro_pm' && password === 'pm123') {
      onLogin('Ir. Hendro Wibowo', 'Project Manager');
    } else if (username === 'agus_pengawas' && password === 'pengawas123') {
      onLogin('Agus Prasetyo', 'Pengawas Lapangan');
    } else if (username === 'basuki_owner' && password === 'owner123') {
      onLogin('Dr. H. Basuki Hadimuljono', 'Product Owner');
    } else {
      setError('Kredensial salah. Gunakan username/password bawaan, misal budi_admin / pupr123');
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      return;
    }
    setForgotSuccess(`Instruksi pengaturan ulang sandi telah dikirim ke: ${forgotEmail}`);
    setTimeout(() => {
      setShowForgotModal(false);
      setForgotSuccess('');
      setForgotEmail('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden" id="login-container">
      {/* Decorative PUPR-themed background overlays */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950/90 to-slate-950 z-0" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl z-0" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center"
        >
          {/* Mock Logo PUPR */}
          <div className="h-16 w-16 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 border border-blue-400/20 mb-4" id="logo-wrapper">
            <ShieldCheck className="h-9 w-9 text-white" />
          </div>
          
          <h2 className="text-2xl font-bold tracking-tight text-white font-sans sm:text-3xl">
            SMP PUPR
          </h2>
          <p className="mt-1 text-sm text-slate-400 max-w-xs mx-auto">
            Sistem Monitoring Proyek Jalan, Jembatan, dan Fasilitas Umum
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Kementerian Pekerjaan Umum dan Perumahan Rakyat
          </span>
        </motion.div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-slate-950/60 backdrop-blur-xl py-8 px-4 shadow-2xl rounded-xl border border-slate-800/80 sm:px-10"
        >
          <form className="space-y-4" onSubmit={handleSubmit} id="login-form">
            {error && (
              <div className="bg-red-900/30 border border-red-500/30 rounded-md p-3 flex items-start gap-2.5 text-xs text-red-400" id="login-error">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="username" className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
                Nama Pengguna (Username)
              </label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-10 pr-4 py-2 bg-slate-900/95 border border-slate-800 rounded-md text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Contoh: budi_admin"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
                  Kata Sandi (Password)
                </label>
              </div>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-10 py-2 bg-slate-900/95 border border-slate-800 rounded-md text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 bg-slate-900 border-slate-800 rounded transition-colors"
                />
                <label htmlFor="remember-me" className="ml-2 block text-xs text-slate-400 cursor-pointer select-none">
                  Ingat Saya
                </label>
              </div>

              <div className="text-xs">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="font-medium text-blue-400 hover:text-blue-300 hover:underline transition-colors"
                >
                  Lupa Sandi?
                </button>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-md text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer transition-all shadow-blue-600/10"
                id="btn-login"
              >
                Masuk Sistem
              </button>
            </div>
          </form>

          <div className="mt-5 border-t border-slate-800/80 pt-4">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-center mb-2">Akun Contoh Masuk:</h4>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400">
              <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                <span className="font-semibold text-blue-400 block">Admin:</span>
                budi_admin / pupr123
              </div>
              <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                <span className="font-semibold text-amber-400 block">PM:</span>
                hendro_pm / pm123
              </div>
              <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                <span className="font-semibold text-emerald-400 block">Pengawas:</span>
                agus_pengawas / pengawas123
              </div>
              <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
                <span className="font-semibold text-purple-400 block">Owner (PUPR):</span>
                basuki_owner / owner123
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" id="forgot-password-modal">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border border-slate-800 p-5 rounded-xl w-full max-w-sm shadow-2xl relative"
          >
            <h3 className="text-base font-bold text-white mb-2">Reset Kata Sandi</h3>
            <p className="text-xs text-slate-400 mb-4">
              Masukkan alamat email dinas Anda. Kami akan mengirimkan instruksi untuk mengganti sandi Anda.
            </p>
            {forgotSuccess && (
              <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs p-3 rounded-md mb-4">
                {forgotSuccess}
              </div>
            )}
            <form onSubmit={handleForgotPassword} className="space-y-3">
              <div>
                <label className="block text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Email Dinas</label>
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="nama@pupr.go.id"
                  className="mt-1 block w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="px-3 py-1.5 rounded-md text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-md text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all cursor-pointer"
                >
                  Kirim Tautan
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
