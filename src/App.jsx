// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login.jsx';
import CompleteProfile from './pages/CompleteProfile.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CreateRequest from './pages/CreateRequest.jsx';
import RequestDetails from './pages/RequestDetails.jsx';
import Profile from './pages/Profile.jsx';
import OnboardingTips from './pages/OnboardingTips.jsx';

function App() {
  // ابدأ بتحميل اليوزر مباشرة من localStorage (مش state في البداية)
  const initialUser = JSON.parse(localStorage.getItem('damlive_user') || 'null');
  const [user, setUser] = useState(initialUser);

  // لو اليوزر اتغير → احفظه في localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('damlive_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('damlive_user');
    }
  }, [user]);

  return (
    <div dir="rtl" style={{ minHeight: '100vh', background: '#fef2f2', fontFamily: 'Tajawal, sans-serif' }}>
      <Routes>
        {/* صفحات عامة (غير محمية) */}
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/onboarding-tips" element={<OnboardingTips />} />

        {/* صفحات محمية: تحقق مباشر بدون useEffect معقد */}
        <Route
          path="/"
          element={user ? <Dashboard user={user} /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/complete-profile"
          element={user ? <CompleteProfile setUser={setUser} /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/profile"
          element={user ? <Profile user={user} setUser={setUser} /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/create-request"
          element={user ? <CreateRequest /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/request/:id"
          element={user ? <RequestDetails user={user} /> : <Navigate to="/login" replace />}
        />

        {/* صفحة 404 */}
        <Route path="*" element={
          <div style={{ padding: '120px 20px', textAlign: 'center', color: '#b91c1c' }}>
            <h1>404 - الصفحة غير موجودة</h1>
            <button 
              onClick={() => window.location.href = '/'}
              style={{ padding: '12px 30px', fontSize: '1.2rem', background: '#16a34a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
              العودة للداشبورد
            </button>
          </div>
        } />
      </Routes>
    </div>
  );
}

export default App;