// 1. أهم حاجة: الـ Imports لازم يكونوا موجودين الفوق
import React, { useState, useEffect } from 'react'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Shield, Search, Check, X, LogOut, Trash2 } from 'lucide-react';

const Dashboard = () => {
    const [requests, setRequests] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const fetchRequests = async () => {
        try {
            const res = await axios.get('http://localhost:5000/all-requests');
            setRequests(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            console.error("Erreur fetch:", err);
        }
    };

    useEffect(() => { 
        fetchRequests(); 
    }, []);

    const handleAction = async (id, status) => {
        try {
            const res = await axios.put(`http://localhost:5000/update-status/${id}`, { status });
            if (res.data.Status === "Success") {
                fetchRequests(); 
            }
        } catch (err) {
            alert("Erreur de connexion au serveur");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Supprimer ce compte ?")) {
            try {
                await axios.delete(`http://localhost:5000/delete-request/${id}`);
                fetchRequests();
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white p-8">
            <div className="max-w-6xl mx-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold flex items-center gap-2">
                            <Shield className="text-blue-500" /> PORTAL CNI
                        </h1>
                        <p className="text-slate-500 text-sm">Admin Management</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 text-slate-500" size={18} />
                            <input 
                                className="bg-slate-900 border border-slate-800 pl-10 pr-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Search..."
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button onClick={() => navigate('/')} className="bg-rose-600/20 text-rose-500 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-rose-600 hover:text-white transition-all">
                            <LogOut size={18} /> Exit
                        </button>
                    </div>
                </header>

                <div className="bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-md">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-slate-400 text-[10px] uppercase tracking-widest font-black">
                            <tr>
                                <th className="p-6">Candidate</th>
                                <th className="p-6">Status</th>
                                <th className="p-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {requests && requests
                                .filter(r => r.nom && r.nom.toLowerCase().includes(searchTerm.toLowerCase()))
                                .map((req) => (
                                <tr key={req.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="p-6">
                                        <div className="font-bold text-lg">{req.nom} {req.prenom}</div>
                                        <div className="text-sm text-slate-500">{req.email}</div>
                                    </td>
                                    <td className="p-6">
                                        <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tighter border ${
                                            req.statut === 'Soutenu' ? 'bg-emerald-500/20 text-emerald-500 border-emerald-500/20' :
                                            req.statut === 'Refusé' ? 'bg-rose-500/20 text-rose-500 border-rose-500/20' :
                                            'bg-amber-500/20 text-amber-500 border-amber-500/20'
                                        }`}>
                                            {req.statut || 'En attente'}
                                        </span>
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex justify-end gap-3">
                                            {(!req.statut || req.statut === 'En attente') ? (
                                                <>
                                                    <button onClick={() => handleAction(req.id, 'Soutenu')} className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl hover:bg-emerald-500 hover:text-white transition-all">
                                                        <Check size={20} />
                                                    </button>
                                                    <button onClick={() => handleAction(req.id, 'Refusé')} className="p-3 bg-rose-500/10 text-rose-500 rounded-xl hover:bg-rose-600 hover:text-white transition-all">
                                                        <X size={20} />
                                                    </button>
                                                </>
                                            ) : (
                                                <button onClick={() => handleDelete(req.id)} className="p-3 bg-slate-800 text-slate-400 rounded-xl hover:bg-rose-600 hover:text-white transition-all">
                                                    <Trash2 size={20} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// 2. الميساج متاع الـ export لازم يكون موجود لوطة باش الـ App.js يلقاه
export default Dashboard