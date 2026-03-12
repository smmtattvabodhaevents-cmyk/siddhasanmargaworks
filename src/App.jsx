import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GlobalProvider, useGlobalContext } from './context/GlobalContext';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import SmmDashboard from './pages/SmmDashboard';
import CreativeDashboard from './pages/CreativeDashboard';
import HrDashboard from './pages/HrDashboard';

const AutoLogin = ({ roleId, children }) => {
  const { currentUser, login } = useGlobalContext();
  
  useEffect(() => {
    if (!currentUser || currentUser.role !== roleId) {
      login(roleId);
    }
  }, [currentUser, login, roleId]);

  if (!currentUser || currentUser.role !== roleId) return null;
  return children;
};

function App() {
  return (
    <GlobalProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Direct Auto-Login Routes for Demo */}
          <Route path="/admin" element={<AutoLogin roleId="admin"><AdminDashboard /></AutoLogin>} />
          <Route path="/socialmedia" element={<AutoLogin roleId="smm"><SmmDashboard /></AutoLogin>} />
          <Route path="/Videoediting" element={<AutoLogin roleId="video"><CreativeDashboard overrideRole="video" /></AutoLogin>} />
          <Route path="/graphic" element={<AutoLogin roleId="graphic"><CreativeDashboard overrideRole="graphic" /></AutoLogin>} />
          <Route path="/sound" element={<AutoLogin roleId="sound"><CreativeDashboard overrideRole="sound" /></AutoLogin>} />
          <Route path="/hr" element={<AutoLogin roleId="hr"><HrDashboard /></AutoLogin>} />

          {/* Default route redirects to admin */}
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </BrowserRouter>
    </GlobalProvider>
  );
}

export default App;
