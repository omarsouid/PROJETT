import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, UserPlus, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({ nom: '', prenom: '', email: '', password: '' });
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (values.password !== confirmPassword) {
      alert("الرجاء التثبت: كلمات المرور غير متطابقة !");
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/register', values);
      if (res.data.Status === "Success") {
        alert("Compte créé avec succès !");
        navigate('/');
      }
    } catch (err) {
      alert("Erreur: Email déjà utilisé ou problème serveur");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-600/5 blur-[120px] rounded-full" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-[30px] border border-white/10 w-full max-w-md z-10 shadow-2xl"
      >
        <h2 className="text-white text-3xl font-bold text-center mb-8 tracking-tighter">Créer un Compte</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex gap-4">
            <input type="text" placeholder="Nom" required className="w-1/2 bg-white/5 border border-white/10 p-3 rounded-xl text-white outline-none focus:border-blue-500 transition-all" onChange={e => setValues({...values, nom: e.target.value})} />
            <input type="text" placeholder="Prénom" required className="w-1/2 bg-white/5 border border-white/10 p-3 rounded-xl text-white outline-none focus:border-blue-500 transition-all" onChange={e => setValues({...values, prenom: e.target.value})} />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-500" size={18} />
            <input type="email" placeholder="Email" required className="w-full bg-white/5 border border-white/10 p-3 pl-10 rounded-xl text-white outline-none focus:border-blue-500 transition-all" onChange={e => setValues({...values, email: e.target.value})} />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-500" size={18} />
            <input type="password" placeholder="Mot de passe" required className="w-full bg-white/5 border border-white/10 p-3 pl-10 rounded-xl text-white outline-none focus:border-blue-500 transition-all" onChange={e => setValues({...values, password: e.target.value})} />
          </div>
          <div className="relative">
            <ShieldCheck className="absolute left-3 top-3.5 text-gray-500" size={18} />
            <input type="password" placeholder="Confirmer mot de passe" required className="w-full bg-white/5 border border-white/10 p-3 pl-10 rounded-xl text-white outline-none focus:border-blue-500 transition-all" onChange={e => setConfirmPassword(e.target.value)} />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
            <UserPlus size={20} /> S'inscrire
          </button>
        </form>
        <div className="mt-6 text-center text-gray-400">
          <Link to="/" className="flex items-center justify-center gap-2 hover:text-white transition-colors text-sm">
            <ArrowLeft size={16} /> Retour au Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;