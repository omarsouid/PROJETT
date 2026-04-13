import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, User, Settings, LogOut, 
  Building2, Briefcase, Camera, 
  Clock, ShieldCheck, Mail, MessageSquare, Send, Bell, Info
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [profileImg, setProfileImg] = useState(null);
  const fileInputRef = useRef(null);
  const chatEndRef = useRef(null);

  // --- État des données utilisateur ---
  const [userData, setUserData] = useState({
    fullName: "Ayoub Dridi",
    email: "ayoub.dridi@iset.tn",
    institution: "ISET Rades",
    department: "Informatique & Développement",
    phone: "+216 55 123 456",
    status: "Accepté" // هذي الخانة الجديدة اللي زدناها
  });

  // --- État du Chat ---
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "مرحباً أيوب! أنا مساعدك الذكي في بوابة CNI. كيف أستطيع مساعدتك في مشروع الـ PFE اليوم؟" }
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = { role: 'user', text: chatInput };
    setMessages(prev => [...prev, userMsg]);
    const promptToSend = chatInput;
    setChatInput("");
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: promptToSend })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', text: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: "Désolé Ayoub, il y a une erreur de connexion avec le serveur IA." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImg(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <motion.div key="dash" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 text-left">
            <div className="relative bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-[2.5rem] p-12 text-white shadow-2xl overflow-hidden border border-white/5">
                <div className="relative z-10 max-w-2xl">
                   <h1 className="text-4xl font-black mb-4 tracking-tight uppercase italic">Tableau de Bord</h1>
                   <p className="text-slate-400 text-lg leading-relaxed">
                     Bienvenue, <span className="text-blue-400 font-bold">{userData.fullName}</span>. Votre suivi de stage au CNI est prêt.
                   </p>
                </div>
                <div className="absolute top-1/2 right-[-5%] -translate-y-1/2 opacity-10 rotate-12">
                   <LayoutDashboard size={280} />
                </div>
            </div>

            {/* Statistiques rapides مع إضافة خانة الـ Statut */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
                <div className="p-5 bg-blue-500/10 text-blue-600 rounded-2xl"><Clock size={32} /></div>
                <div>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em]">Jours Restants</p>
                  <p className="text-3xl font-black text-slate-800">45 Jours</p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
                <div className="p-5 bg-orange-500/10 text-orange-600 rounded-2xl"><Briefcase size={32} /></div>
                <div>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em]">Statut du Projet</p>
                  <p className="text-3xl font-black text-slate-800 italic uppercase">En Cours</p>
                </div>
              </div>

              {/* الخانة الجديدة: État de Demande */}
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
                <div className={`p-5 rounded-2xl ${userData.status === 'Accepté' ? 'bg-green-500/10 text-green-600' : 'bg-yellow-500/10 text-yellow-600'}`}>
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em]">État de Demande</p>
                  <p className={`text-3xl font-black italic uppercase ${userData.status === 'Accepté' ? 'text-green-600' : 'text-yellow-600'}`}>
                    {userData.status}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'chat':
        return (
          <motion.div key="chat" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="h-[75vh] flex flex-col bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                <MessageSquare size={24} />
              </div>
              <div className="text-left">
                <h2 className="text-xl font-black italic uppercase tracking-tighter">AI Mentor</h2>
                <p className="text-[10px] text-green-500 font-black uppercase tracking-widest italic">En Ligne</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30" style={{ direction: 'rtl' }}>
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[70%] p-5 rounded-[2rem] font-medium text-sm shadow-sm ${
                    msg.role === 'user' 
                    ? 'bg-[#020617] text-white rounded-tr-none' 
                    : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="text-xs text-slate-400 italic text-right">L'IA est en train de réfléchir...</div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-6 bg-white border-t border-slate-100">
              <div className="relative flex items-center" style={{ direction: 'rtl' }}>
                <input 
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Posez votre question à l'IA..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pr-6 pl-16 outline-none focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700 text-right"
                />
                <button onClick={handleSendMessage} disabled={isTyping} className="absolute left-2 p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg disabled:opacity-50">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        );

      default: return <div className="p-10 text-slate-400">Section en construction...</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f1f5f9] font-sans">
      <aside className="w-72 bg-[#020617] text-white hidden md:flex flex-col p-8 sticky h-screen top-0 z-50">
        <div className="mb-14 px-2 flex items-center gap-4 group cursor-pointer" onClick={() => setActiveSection('dashboard')}>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black italic text-xl shadow-lg">C</div>
            <h1 className="text-2xl font-black tracking-tighter uppercase italic leading-none text-left">CNI<br/><span className="text-[10px] text-blue-500 tracking-[0.3em] font-bold uppercase italic">Portal</span></h1>
        </div>
        
        <nav className="flex-1 space-y-3">
          {[
            { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
            { id: 'chat', name: 'AI Assistant', icon: MessageSquare },
            { id: 'profile', name: 'Mon Profil', icon: User },
            { id: 'settings', name: 'Paramètres', icon: Settings },
          ].map((item) => (
            <button key={item.id} onClick={() => setActiveSection(item.id)} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${activeSection === item.id ? 'bg-blue-600 text-white shadow-xl translate-x-2' : 'text-slate-500 hover:bg-white/5 hover:text-white'}`}>
              <item.icon size={22} /> 
              <span className="text-[11px] font-black uppercase tracking-widest italic">{item.name}</span>
            </button>
          ))}
        </nav>

        <button onClick={() => navigate('/')} className="flex items-center gap-4 px-5 py-4 text-red-400 mt-auto hover:bg-red-500/10 rounded-2xl transition-all font-black uppercase tracking-widest text-[11px] italic">
          <LogOut size={20} /> <span>Déconnexion</span>
        </button>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-24 bg-white/70 backdrop-blur-xl border-b border-slate-200 flex items-center px-12 justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4 italic font-black text-left">
            <div className="w-1 h-8 bg-blue-600 rounded-full"></div>
            <h2 className="text-xl text-slate-800 uppercase tracking-tighter">{activeSection}</h2>
          </div>
          
          <div className="flex items-center gap-6">
              <button className="p-3 bg-white rounded-2xl text-slate-400 hover:text-blue-600 hover:shadow-lg transition-all border border-slate-100 relative group">
                <Bell size={22} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white group-hover:animate-ping"></span>
              </button>
          </div>
        </header>

        <div className="p-12 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </main>
      <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
    </div>
  );
};

export default StudentDashboard;