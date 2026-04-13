import React, { useState } from 'react'; 
import { motion, AnimatePresence } from 'framer-motion';
import { User, Lock, ArrowRight, XCircle, Clock } from 'lucide-react'; 
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState(null); 

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorStatus(null); 
    
    try {
      const res = await axios.post('http://localhost:5000/login', { email, password });

      if (res.data.Status === "Success") {
        if (res.data.role === 'admin') {
          localStorage.setItem('token', 'true');
          navigate('/dashboard');
        } else {
          // تنظيف الحالة: تنحي الفراغات وتردها حروف كبيرة
          const dbStatus = res.data.user.statut ? res.data.user.statut.trim().toUpperCase() : "";

          if (dbStatus === 'SOUTENU') {
            localStorage.setItem('token', 'true');
            navigate('/student-dashboard'); 
          } else {
            // تطلع الميساج الأصفر متاع الانتظار
            setErrorStatus(`Votre dossier est actuellement: ${res.data.user.statut || 'En cours'}.`);
            localStorage.removeItem('token');
          }
        }
      } else {
        alert(res.data.Message);
      }
    } catch (err) {
      alert("Erreur de connexion. Vérifiez le backend.");
    } finally {
      setLoading(false);
      setTimeout(() => setErrorStatus(null), 6000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-4 relative overflow-hidden">
      <AnimatePresence>
        {errorStatus && (
          <motion.div initial={{ y: -100 }} animate={{ y: 20 }} exit={{ y: -100 }} className="fixed top-0 z-[100] w-full max-w-md">
            <div className="flex items-center gap-3 p-4 rounded-2xl border border-amber-500/50 bg-amber-500/10 text-amber-500 backdrop-blur-xl shadow-2xl">
              <Clock size={24} />
              <span className="font-bold text-sm">{errorStatus}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#0f172a]/80 backdrop-blur-xl p-10 rounded-[35px] shadow-2xl w-full max-w-md border border-blue-500/20 z-10">
        <div className="flex justify-center mb-6"><img src="/logocni.png" alt="CNI" className="w-20 h-20 object-contain" /></div>
        <h2 className="text-white text-3xl font-black text-center mb-8 italic">PORTAL <span className="text-blue-500 text-not-italic">CNI</span></h2>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative"><User className="absolute left-4 top-4 text-gray-500" size={20} /><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full bg-[#1e293b]/50 border border-blue-500/10 rounded-2xl py-4 px-12 text-white focus:ring-2 focus:ring-blue-500/40 outline-none" /></div>
          <div className="relative"><Lock className="absolute left-4 top-4 text-gray-500" size={20} /><input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mot de passe" className="w-full bg-[#1e293b]/50 border border-blue-500/10 rounded-2xl py-4 px-12 text-white focus:ring-2 focus:ring-blue-500/40 outline-none" /></div>
          <button type="submit" disabled={loading} className="w-full bg-blue-700 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg">{loading ? "Vérification..." : "Se Connecter"} <ArrowRight size={20} /></button>
          <div className="text-center pt-2"><Link to="/register" className="text-blue-400 text-sm">Créer un compte</Link></div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;