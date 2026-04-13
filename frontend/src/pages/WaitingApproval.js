import React from 'react';
import { Clock, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WaitingPage = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#020617] p-6 text-white">
            <div className="max-w-md w-full bg-[#0f172a] p-10 rounded-[40px] border border-blue-500/20 text-center shadow-2xl">
                <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-500 animate-pulse">
                    <Clock size={40} />
                </div>
                <h2 className="text-2xl font-bold mb-4">Compte en attente</h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                    Salut ! Ton inscription a bien été reçue. Un administrateur du CNI doit valider ton compte avant que tu puisses accéder à ton espace.
                </p>
                <button 
                    onClick={() => navigate('/')} 
                    className="flex items-center justify-center gap-2 w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/10"
                >
                    <LogOut size={18} /> Quitter
                </button>
            </div>
        </div>
    );
};
export default WaitingPage;