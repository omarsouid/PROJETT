import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// استيراد الصفحات (Pages)
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard"; 
import WaitingApproval from "./pages/WaitingApproval";
import StudentDashboard from "./pages/StudentDashboard"; 
import SelectionPage from "./pages/SelectionPage"; 
import FormationSpace from "./pages/FormationSpace"; 

// --- 1. الـ ProtectedRoute (العسّاس) ---
// هذا المكون يمنع الدخول لأي صفحة إلا إذا كان فما "token" في الـ localStorage
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    // إذا ما فماش توكن، يرجّعو لباج الـ Login طول
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* --- المسارات المفتوحة (Public) --- */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* --- المسارات المحميّة (Private) --- */}
        {/* استعملنا ProtectedRoute باش نحميو الصفحات الحساسة */}
        
        <Route path="/selection" element={
          <ProtectedRoute> 
            <SelectionPage /> 
          </ProtectedRoute>
        } />
        
        <Route path="/waiting-approval" element={
          <ProtectedRoute> 
            <WaitingApproval /> 
          </ProtectedRoute>
        } />
        
        {/* مسار لوحة تحكم الأدمن (Admin Dashboard) */}
        <Route path="/dashboard" element={
          <ProtectedRoute> 
            <Dashboard /> 
          </ProtectedRoute>
        } />
        
        {/* مسار لوحة تحكم الطالب (Student Dashboard) */}
        {/* تأكد إنك استعملت navigate('/student-dashboard') في ملف الـ Login */}
        <Route path="/student-dashboard" element={
          <ProtectedRoute> 
            <StudentDashboard /> 
          </ProtectedRoute>
        } />

        <Route path="/formation-space" element={
          <ProtectedRoute> 
            <FormationSpace /> 
          </ProtectedRoute>
        } />

        {/* --- 404 Redirect --- */}
        {/* إذا كتب أي URL غلط، يرجعو آلياً للـ Login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;