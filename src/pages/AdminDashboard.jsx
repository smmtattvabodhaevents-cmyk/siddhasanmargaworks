import { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { currentUser, logout, users, tasks, logs, projects, employees, attendance, performanceLogs, updateTaskStatus } = useGlobalContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id || null);

  if (!currentUser || currentUser.role !== 'admin') {
    return <div style={{ padding: '2rem' }}><h2>Access Denied</h2><button onClick={() => navigate('/login')}>Return to Login</button></div>;
  }

  const creatives = employees.filter(u => ['video', 'graphic', 'sound'].includes(u.role));
  const activeLogins = attendance.filter(a => a.date === new Date().toISOString().split('T')[0] && a.logoutTime === null);

  // Global Metrics
  const totalVideos = performanceLogs.reduce((acc, log) => acc + (log.totalVideosEdited || 0), 0);
  const totalDesigns = performanceLogs.reduce((acc, log) => acc + (log.totalThumbnailsDesigned || 0) + (log.totalPostersDesigned || 0), 0);
  
  const projectTasks = tasks.filter(t => t.projectId === selectedProjectId);

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
            <h2>Guruji / Admin Hub</h2>
            <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>{currentUser.name}</div>
        </div>
        <div className="sidebar-nav">
          <button className={`nav-item ${activeTab==='overview'?'active':''}`} onClick={() => setActiveTab('overview')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Global Analytics</button>
          <button className={`nav-item ${activeTab==='projects'?'active':''}`} onClick={() => setActiveTab('projects')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Project Drill-Down</button>
          <button className={`nav-item ${activeTab==='approvals'?'active':''}`} onClick={() => setActiveTab('approvals')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Content Approvals</button>
          <button className={`nav-item ${activeTab==='team'?'active':''}`} onClick={() => setActiveTab('team')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Team Productivity</button>
          <button className={`nav-item ${activeTab==='calendar'?'active':''}`} onClick={() => setActiveTab('calendar')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Delivered Calendar</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
            <h2>Organizational Oversight</h2>
            <button className="btn-primary" onClick={() => { logout(); navigate('/login'); }}>Logout</button>
        </header>
        
        <div className="content-area">
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-4" style={{marginBottom:'2rem'}}>
                <div className="card"><h3>Total Videos Made</h3><p className="text-primary" style={{fontSize:'2rem', margin:'10px 0'}}>{totalVideos}</p>This Month</div>
                <div className="card"><h3>Total Designs</h3><p className="text-primary" style={{fontSize:'2rem', margin:'10px 0'}}>{totalDesigns}</p>This Month</div>
                <div className="card"><h3>Live Workers</h3><p className="text-primary" style={{fontSize:'2rem', margin:'10px 0', color:'#10b981'}}>{activeLogins.length}</p>Active Now</div>
                <div className="card"><h3>Pending Tasks</h3><p className="text-primary" style={{fontSize:'2rem', margin:'10px 0', color:'#f59e0b'}}>{tasks.filter(t => t.status !== 'Completed' && t.status !== 'Published').length}</p>In Pipeline</div>
              </div>
              
              <div className="card">
                 <h3>Recent Organization Activity</h3>
                 <p className="text-muted">High-level view of all recent task completions.</p>
                 <table style={{ width: '100%', marginTop: '1rem', textAlign: 'left', borderCollapse:'collapse' }}>
                   <thead><tr style={{borderBottom:'1px solid #eee'}}><th style={{padding:'8px'}}>Content</th><th>Project</th><th>Status</th></tr></thead>
                   <tbody>
                     {tasks.slice(-5).reverse().map((t) => (
                       <tr key={t.id} style={{borderBottom:'1px solid #eee'}}>
                         <td style={{padding:'8px', fontWeight:'600'}}>{t.title}</td>
                         <td className="text-muted">{projects.find(p=>p.id===t.projectId)?.name}</td>
                         <td><span style={{padding:'4px 8px', borderRadius:'12px', fontSize:'0.8rem', background:'#e2e8f0'}}>{t.status}</span></td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
              </div>
            </>
          )}

          {activeTab === 'projects' && (
             <div className="card">
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem'}}>
                  <h3>Project Management Explorer</h3>
                  <select value={selectedProjectId} onChange={(e) => setSelectedProjectId(e.target.value)} style={{padding:'8px', borderRadius:'4px', border:'1px solid #ccc', minWidth:'250px'}}>
                    {projects.map(p => <option key={p.id} value={p.id}>{p.name} ({p.status})</option>)}
                  </select>
                </div>
                
                <div className="grid grid-cols-3" style={{marginBottom:'2rem'}}>
                   <div style={{padding:'15px', background:'#f8fafc', borderRadius:'8px', border:'1px solid #e2e8f0'}}>
                     <div className="text-muted" style={{fontSize:'0.8rem'}}>Total Project Content</div>
                     <div style={{fontSize:'1.5rem', fontWeight:'bold'}}>{projectTasks.length} Assets</div>
                   </div>
                   <div style={{padding:'15px', background:'#f8fafc', borderRadius:'8px', border:'1px solid #e2e8f0'}}>
                     <div className="text-muted" style={{fontSize:'0.8rem'}}>Currently Published</div>
                     <div style={{fontSize:'1.5rem', fontWeight:'bold', color:'#0ea5e9'}}>{projectTasks.filter(t=>t.status==='Published').length} Live</div>
                   </div>
                   <div style={{padding:'15px', background:'#f8fafc', borderRadius:'8px', border:'1px solid #e2e8f0'}}>
                     <div className="text-muted" style={{fontSize:'0.8rem'}}>Pending Works</div>
                     <div style={{fontSize:'1.5rem', fontWeight:'bold', color:'#f59e0b'}}>{projectTasks.filter(t=>t.status!=='Published'&&t.status!=='Completed').length} Pending</div>
                   </div>
                </div>

                <h4>Active Team & Assigned Work</h4>
                <table style={{ width: '100%', marginTop: '1rem', textAlign: 'left', borderCollapse:'collapse' }}>
                   <thead><tr style={{borderBottom:'1px solid #eee'}}><th style={{padding:'8px'}}>Content Title</th><th>Assignee</th><th>Type</th><th>Status</th></tr></thead>
                   <tbody>
                     {projectTasks.map((t) => (
                       <tr key={t.id} style={{borderBottom:'1px solid #eee'}}>
                         <td style={{padding:'8px', fontWeight:'600'}}>{t.title}</td>
                         <td className="text-muted">{employees.find(e=>e.id===t.assignedTo)?.name}</td>
                         <td>{t.type}</td>
                         <td><span style={{padding:'4px 8px', borderRadius:'12px', fontSize:'0.8rem', background: t.status==='Published'?'#bae6fd':t.status==='Completed'?'#d1fae5':'#fef3c7'}}>{t.status}</span></td>
                       </tr>
                     ))}
                     {projectTasks.length === 0 && <tr><td colSpan="4" className="text-muted" style={{padding:'10px 0'}}>No assets mapped to this project yet.</td></tr>}
                   </tbody>
                </table>
             </div>
          )}

          {activeTab === 'approvals' && (
             <div className="card">
                <h3>Final Content Approval Center</h3>
                <p className="text-muted">Review SMM-approved ("Completed") content before it gets "Published" live.</p>
                <div style={{marginTop:'1.5rem', display:'flex', flexDirection:'column', gap:'1rem'}}>
                  {tasks.filter(t => t.status === 'Completed').map(t => (
                    <div key={t.id} style={{padding:'1rem', border:'1px solid #e2e8f0', borderRadius:'8px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                      <div>
                        <strong>{t.title}</strong> - <span className="text-muted">{t.type}</span>
                        <div style={{fontSize:'0.8rem', color:'#64748b', marginTop:'4px'}}>Project: {projects.find(p => p.id === t.projectId)?.name}</div>
                      </div>
                      <div style={{ display:'flex', gap:'8px' }}>
                        <button className="btn-primary" onClick={() => updateTaskStatus(t.id, 'Needs Revision')} style={{background:'#ef4444'}}>Send Back</button>
                        <button className="btn-primary" onClick={() => updateTaskStatus(t.id, 'Published')} style={{background:'#0ea5e9'}}>Approve & Publish</button>
                      </div>
                    </div>
                  ))}
                  {tasks.filter(t => t.status === 'Completed').length === 0 && <p>No completed items awaiting final publish approval.</p>}
                </div>
             </div>
          )}

          {activeTab === 'team' && (
             <div className="card">
                <h3>Creative Team Productivity</h3>
                <p className="text-muted">Unrestricted view of individual working hours and lifetime outputs.</p>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginTop:'1.5rem'}}>
                  {creatives.map(c => {
                     const logs = performanceLogs.find(l => l.userId === c.id) || {};
                     return (
                       <div key={c.id} style={{padding:'1rem', border:'1px solid #e2e8f0', borderRadius:'8px', position:'relative'}}>
                         <strong>{c.name}</strong> <span className="text-muted">({c.role.toUpperCase()})</span>
                         <div style={{position:'absolute', top:'1rem', right:'1rem', fontSize:'0.8rem', color:'#10b981', fontWeight:'bold'}}>{logs.totalHoursWorked || 0} hrs logged</div>
                         
                         <div style={{marginTop:'1rem', fontSize:'0.9rem', display:'flex', justifyContent:'space-between', background:'#f8fafc', padding:'8px', borderRadius:'4px'}}>
                           <span>Assigned: {tasks.filter(t => t.assignedTo === c.id).length}</span>
                           <span style={{color:'#0ea5e9'}}>Published: {tasks.filter(t => t.assignedTo === c.id && t.status === 'Published').length}</span>
                         </div>
                       </div>
                     )
                  })}
                </div>
             </div>
          )}

          {activeTab === 'calendar' && (
             <div className="card">
                <h3>Global Delivered Calendar</h3>
                <p className="text-muted">High-level timeline of all Published / Approved assets.</p>
                <div style={{marginTop:'1.5rem', display:'flex', flexDirection:'column', gap:'1rem'}}>
                  {tasks.filter(t => t.status === 'Published' || t.status === 'Completed').map((t, idx) => {
                     const assignee = employees.find(u => u.id === t.assignedTo);
                     return (
                      <div key={idx} style={{padding:'1rem', borderLeft:'4px solid #4f46e5', background:'#f8fafc', borderRadius:'4px'}}>
                        <strong>{t.title}</strong> completed by {assignee?.name}
                        <div className="text-muted" style={{fontSize:'0.8rem', marginTop:'4px'}}>Project ID: {t.projectId} | Status: <span style={{color: t.status==='Published'?'#0ea5e9':'#10b981', fontWeight:'600'}}>{t.status}</span></div>
                      </div>
                     )
                  })}
                </div>
             </div>
          )}
        </div>
      </main>
    </div>
  )
}
