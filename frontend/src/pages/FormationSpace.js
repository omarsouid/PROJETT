import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Users, ArrowLeft, Search, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FormationSpace = () => {
  const navigate = useNavigate();

  // داتا وهمية للدورات التدريبية المتاحة في الـ CNI
  const courses = [
    {
      id: 1,
      title: "Développement React JS Modern",
      instructor: "Sami Ben Ali",
      duration: "40 Heures",
      level: "Avancé",
      students: 120,
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format"
    },
    {
      id: 2,
      title: "Sécurité Informatique & ISO 27001",
      instructor: "Mouna Dridi",
      duration: "30 Heures",
      level: "Intermédiaire",
      students: 85,
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&auto=format"
    },
    {
      id: 3,
      title: "Administration Bases de Données SQL",
      instructor: "Ahmed Toumi",
      duration: "25 Heures",
      level: "Débutant",
      students: 200,
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=500&auto=format"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#1e293b]">
      
      {/* Header */}
      <header className="bg-[#020617] text-white py-12 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <button 
            onClick={() => navigate('/selection')}
            className="flex items-center gap-2 text-blue-400 hover:text-white mb-6 transition-all"
          >
            <ArrowLeft size={20} /> العودة للاختيار
          </button>
          <h1 className="text-4xl font-bold mb-2">مركز التكوين الرقمي 🎓</h1>
          <p className="text-gray-400">طوّر مهاراتك مع أفضل خبراء المركز الوطني للإعلامية</p>
        </div>
        {/* Decorative Circle */}
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        
        {/* Search Bar */}
        <div className="relative mb-12 max-w-xl mx-auto -mt-16 z-20">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="ابحث عن دورة تدريبية..."
            className="w-full pl-12 pr-6 py-4 rounded-2xl shadow-xl border-none focus:ring-2 focus:ring-blue-500 outline-none text-lg"
          />
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <motion.div 
              key={course.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all"
            >
              <div className="h-48 relative">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {course.level}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 line-clamp-2 h-14">{course.title}</h3>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-1"><Clock size={16} /> {course.duration}</div>
                  <div className="flex items-center gap-1"><Users size={16} /> {course.students} طالب</div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">المؤطر</p>
                    <p className="font-semibold text-sm text-blue-600">{course.instructor}</p>
                  </div>
                  <button className="bg-gray-900 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-blue-600 transition-colors">
                    سجل الآن
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default FormationSpace;