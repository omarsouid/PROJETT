import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { School, BookOpen, Calendar, Send } from 'lucide-react';

const Selection = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  // 1. هوني نخزنو البيانات اللي باش يكملها الطالب
  const [formData, setFormData] = useState({
    etablissement: '',
    sujet: '',
    dateDebut: '',
    dateFin: '',
    email: '' // باش نجيبوه مالـ localStorage
  });

  useEffect(() => {
    // 2. أول ما تحل الصفحة، نجبدو بيانات المستخدم اللي خبيناهم في الـ Login
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setFormData(prev => ({ ...prev, email: user.email }));
    } else {
      // إذا لقى حد داخل للصفحة وهو موش عامل Login، يرجعه للـ Login
      navigate('/login');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 3. نبعثو البيانات للسيرفر (الـ Route اللي عملناها في Node.js)
      const res = await axios.put('http://localhost:5000/update-stagiaire', formData);

      if (res.data.Status === "Success") {
        alert("Demande envoyée avec succès !");
        navigate('/dashboard'); // نهزوه للـ Dashboard بعد ما كمل
      }
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'envoi de la demande.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#0f172a] border border-blue-500/20 p-8 rounded-[30px] w-full max-w-2xl shadow-2xl"
      >
        <h2 className="text-white text-2xl font-bold mb-6 flex items-center gap-3">
          <BookOpen className="text-blue-500" />
          Compléter votre dossier de stage
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Etablissement */}
          <div className="space-y-2">
            <label className="text-gray-400 text-sm ml-2">Établissement / Université</label>
            <div className="relative">
              <School className="absolute left-4 top-3.5 text-gray-500" size={18} />
              <input 
                type="text"
                required
                placeholder="Ex: ISI, ESPRIT..."
                className="w-full bg-[#1e293b] border border-slate-700 rounded-xl py-3 px-12 text-white focus:border-blue-500 outline-none"
                onChange={(e) => setFormData({...formData, etablissement: e.target.value})}
              />
            </div>
          </div>

          {/* Sujet */}
          <div className="space-y-2">
            <label className="text-gray-400 text-sm ml-2">Sujet du PFE</label>
            <div className="relative">
              <BookOpen className="absolute left-4 top-3.5 text-gray-500" size={18} />
              <input 
                type="text"
                required
                placeholder="Titre de votre projet"
                className="w-full bg-[#1e293b] border border-slate-700 rounded-xl py-3 px-12 text-white focus:border-blue-500 outline-none"
                onChange={(e) => setFormData({...formData, sujet: e.target.value})}
              />
            </div>
          </div>

          {/* Date Début */}
          <div className="space-y-2">
            <label className="text-gray-400 text-sm ml-2">Date de début</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-3.5 text-gray-500" size={18} />
              <input 
                type="date"
                required
                className="w-full bg-[#1e293b] border border-slate-700 rounded-xl py-3 px-12 text-white focus:border-blue-500 outline-none"
                onChange={(e) => setFormData({...formData, dateDebut: e.target.value})}
              />
            </div>
          </div>

          {/* Date Fin */}
          <div className="space-y-2">
            <label className="text-gray-400 text-sm ml-2">Date de fin</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-3.5 text-gray-500" size={18} />
              <input 
                type="date"
                required
                className="w-full bg-[#1e293b] border border-slate-700 rounded-xl py-3 px-12 text-white focus:border-blue-500 outline-none"
                onChange={(e) => setFormData({...formData, dateFin: e.target.value})}
              />
            </div>
          </div>

          <div className="md:col-span-2 pt-4">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? "Envoi..." : "Confirmer ma demande"}
              <Send size={18} />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Selection;