import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGlobalContext } from '../context/GlobalContext';
import DailyWorkStatusForm from '../components/DailyWorkStatusForm';

export default function CreativeDashboard({ overrideRole }) {
  const params = useParams();
  const role = overrideRole || params.role;
  const navigate = useNavigate();
  const { currentUser, logout, tasks, updateTaskStatus, submitRequest, performanceLogs } = useGlobalContext();
  const [activeTab, setActiveTab] = useState('hub');
  const [requestText, setRequestText] = useState('');

  if (!currentUser || currentUser.role !== role) {
    return <div style={{ padding: '2rem' }}><h2>Access Denied</h2><button onClick={() => navigate('/login')}>Return to Login</button></div>;
  }

  const myTasks = tasks.filter(t => t.assignedTo === currentUser.id);
  const pending = myTasks.filter(t => t.status === 'Pending' || t.status === 'In Progress' || t.status === 'Needs Revision').length;
  const submitted = myTasks.filter(t => t.status === 'Completed' || t.status === 'Submitted').length;
  const myPerformance = performanceLogs.find(l => l.userId === currentUser.id) || {};

  return (
    <div className="dashboard-layout">
      <aside className="sidebar" style={{ background: role === 'video' ? '#1e3a8a' : role === 'graphic' ? '#831843' : '#4c1d95' }}>
        <div className="sidebar-header">
            <h2>{role.toUpperCase()} Workspace</h2>
            <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>{currentUser.name}</div>
        </div>
        <div className="sidebar-nav">
          <button className={`nav-item ${activeTab==='hub'?'active':''}`} onClick={() => setActiveTab('hub')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Visibility Hub</button>
          <button className={`nav-item ${activeTab==='queue'?'active':''}`} onClick={() => setActiveTab('queue')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Target Queue</button>
          <button className={`nav-item ${activeTab==='status'?'active':''}`} onClick={() => setActiveTab('status')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Daily Work Status (EOD)</button>
          <button className={`nav-item ${activeTab==='library'?'active':''}`} onClick={() => setActiveTab('library')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Content Library</button>
          <button className={`nav-item ${activeTab==='requests'?'active':''}`} onClick={() => setActiveTab('requests')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Submit Requests</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
            <h2>{role.charAt(0).toUpperCase() + role.slice(1)} Dashboard</h2>
            <button className="btn-primary" onClick={() => { logout(); navigate('/login'); }}>Logout</button>
        </header>
        
        <div className="content-area">
          {activeTab === 'hub' && (
            <>
              <div className="grid grid-cols-4" style={{ marginBottom: '2rem' }}>
                {role === 'video' && (
                  <>
                    <div className="card"><h3>Total Videos</h3><p>{myPerformance.totalVideosEdited || 0}</p></div>
                    <div className="card"><h3>Total Reels</h3><p>{myPerformance.totalReelsEdited || 0}</p></div>
                    <div className="card"><h3>Hours Logged</h3><p>{myPerformance.totalHoursWorked || 0}h</p></div>
                    <div className="card"><h3>Active Tasks</h3><p>{pending} Pending</p></div>
                  </>
                )}
                {role === 'graphic' && (
                  <>
                    <div className="card"><h3>Total Thumbnails</h3><p>{myPerformance.totalThumbnailsDesigned || 0}</p></div>
                    <div className="card"><h3>Total Posters</h3><p>{myPerformance.totalPostersDesigned || 0}</p></div>
                    <div className="card"><h3>Hours Logged</h3><p>{myPerformance.totalHoursWorked || 0}h</p></div>
                    <div className="card"><h3>Active Tasks</h3><p>{pending} Pending</p></div>
                  </>
                )}
                {role === 'sound' && (
                  <>
                    <div className="card"><h3>Audio Mins</h3><p>{myPerformance.totalPodcastMinutesEdited || 0}m</p></div>
                    <div className="card"><h3>Completed</h3><p>{submitted}</p></div>
                    <div className="card"><h3>Hours Logged</h3><p>{myPerformance.totalHoursWorked || 0}h</p></div>
                    <div className="card"><h3>Active Tasks</h3><p>{pending} Pending</p></div>
                  </>
                )}
              </div>
              <div className="card">
                <h3>Welcome back, {currentUser.name}</h3>
                <p className="text-muted">You have {pending} pending tasks in your Target Queue.</p>
              </div>
            </>
          )}

          {activeTab === 'queue' && (
             <div className="card">
                <h3>Target Queue</h3>
                {myTasks.length === 0 ? <p className="text-muted">No tasks assigned currently.</p> : (
                  <table style={{width:'100%', textAlign:'left', borderCollapse:'collapse', marginTop:'1rem'}}>
                    <thead>
                      <tr style={{borderBottom:'1px solid #eee'}}><th style={{padding:'8px'}}>Task</th><th>Deadline</th><th>Priority</th><th>Status</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                      {myTasks.map(t => (
                        <tr key={t.id} style={{borderBottom:'1px solid #eee'}}>
                          <td style={{padding:'8px', fontWeight:'600'}}>{t.title}</td>
                          <td>{new Date(t.deadline).toLocaleDateString()}</td>
                          <td><span style={{color: t.priority === 'High' ? 'red' : 'inherit'}}>{t.priority}</span></td>
                          <td><span style={{padding:'4px 8px', borderRadius:'12px', fontSize:'0.8rem', background: (t.status==='Pending' || t.status==='In Progress' || t.status==='Needs Revision')?'#fef3c7':'#d1fae5'}}>{t.status}</span></td>
                          <td>
                            {(t.status === 'Pending' || t.status === 'Needs Revision') && (
                               <button className="btn-primary" onClick={() => updateTaskStatus(t.id, 'In Progress')} style={{padding:'4px 10px', fontSize:'0.8rem'}}>Start Work</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
             </div>
          )}

          {activeTab === 'status' && (
             <DailyWorkStatusForm />
          )}

          {activeTab === 'library' && (
             <div className="card">
                <h3>Assigned Content Library</h3>
                <p className="text-muted" style={{marginBottom:'1rem'}}>All raw assets, Google Sheets, and reference docs assigned by SMM are saved here.</p>
             </div>
          )}
          
          {activeTab === 'requests' && (
             <div className="card">
                <h3>Submit Requests to SMM</h3>
                <p className="text-muted" style={{marginBottom:'1rem'}}>Request raw footage, script clarifications, or assets here.</p>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  submitRequest({ userId: currentUser.id, type: 'Creative Request', message: requestText });
                  setRequestText('');
                  alert('Request Submitted successfully!');
                }} style={{display:'flex', flexDirection:'column', gap:'1rem', maxWidth:'500px'}}>
                  <textarea rows="4" value={requestText} onChange={e => setRequestText(e.target.value)} required placeholder="Describe what you need..." style={{width:'100%', padding:'8px', border:'1px solid #ccc', borderRadius:'4px'}}></textarea>
                  <button type="submit" className="btn-primary">Send Request</button>
                </form>
             </div>
          )}
        </div>
      </main>
    </div>
  )
}
