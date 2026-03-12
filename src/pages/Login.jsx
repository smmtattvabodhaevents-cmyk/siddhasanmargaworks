import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();

  const handleMockLogin = (role) => {
    if (role === 'admin') navigate('/admin');
    if (role === 'smm') navigate('/smm');
    if (role === 'video') navigate('/creative/video');
    if (role === 'graphic') navigate('/creative/graphic');
    if (role === 'sound') navigate('/creative/sound');
    if (role === 'hr') navigate('/hr');
  };

  return (
    <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-sidebar)' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Siddha Sanmarga Works</h2>
        <p className="text-muted" style={{ marginBottom: '2rem' }}>Select your role to isolate your environment.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button className="btn-primary" onClick={() => handleMockLogin('admin')}>Admin / Guruji</button>
          <button className="btn-primary" onClick={() => handleMockLogin('smm')}>Social Media Manager</button>
          <button className="btn-primary" onClick={() => handleMockLogin('video')} style={{ background: '#3b82f6' }}>Video Editor Dashboard</button>
          <button className="btn-primary" onClick={() => handleMockLogin('graphic')} style={{ background: '#ec4899' }}>Graphic Designer Dashboard</button>
          <button className="btn-primary" onClick={() => handleMockLogin('sound')} style={{ background: '#8b5cf6' }}>Sound Designer Dashboard</button>
          <button className="btn-primary" onClick={() => handleMockLogin('hr')} style={{ background: '#10b981' }}>HR Dashboard</button>
        </div>
      </div>
    </div>
  );
}
