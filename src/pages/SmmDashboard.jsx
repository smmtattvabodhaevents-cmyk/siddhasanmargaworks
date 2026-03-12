import { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';

export default function SmmDashboard() {
  const { currentUser, logout, tasks, addTask, projects, requests, updateTaskStatus, contentCalendar, setContentCalendar } = useGlobalContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('assignments');

  // Comprehensive Form State matching blueprint
  const [newTask, setNewTask] = useState({ 
    title: '', type: 'Graphic', assignedTo: 'u5', deadline: '',
    projectId: 'p1', priority: 'Normal', referenceLink: '', rawFootageLink: ''
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const [newPlan, setNewPlan] = useState({ date: '', title: '', type: 'Graphic', platform: 'Instagram', responsible: 'u5' });

  const handleCreateTask = (e) => {
    e.preventDefault();
    addTask({ ...newTask, assignedBy: currentUser?.id, status: 'Pending', assets: [newTask.referenceLink, newTask.rawFootageLink].filter(Boolean) });
    setNewTask({ title: '', type: 'Graphic', assignedTo: 'u5', deadline: '', projectId: 'p1', priority: 'Normal', referenceLink: '', rawFootageLink: '' });
    alert("Task Assigned! Team dashboard updated.");
  };

  if (!currentUser || currentUser.role !== 'smm') {
    return <div style={{ padding: '2rem' }}><h2>Access Denied</h2><button onClick={() => navigate('/login')}>Return to Login</button></div>;
  }

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
            <h2>SMM Command</h2>
            <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>{currentUser.name}</div>
        </div>
        <div className="sidebar-nav">
          <button className={`nav-item ${activeTab==='overview'?'active':''}`} onClick={() => setActiveTab('overview')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Overview & Today</button>
          <button className={`nav-item ${activeTab==='assignments'?'active':''}`} onClick={() => setActiveTab('assignments')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Assign Work</button>
          <button className={`nav-item ${activeTab==='calendar'?'active':''}`} onClick={() => setActiveTab('calendar')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Monthly Content Plan</button>
          <button className={`nav-item ${activeTab==='review'?'active':''}`} onClick={() => setActiveTab('review')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Production Review</button>
          <button className={`nav-item ${activeTab==='delivered'?'active':''}`} onClick={() => setActiveTab('delivered')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Delivered Tracker</button>
          <button className={`nav-item ${activeTab==='requests'?'active':''}`} onClick={() => setActiveTab('requests')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Requests Center</button>
        </div>
      </aside>
      
      <main className="main-content">
        <header className="topbar">
            <h2>Social Operations</h2>
            <button className="btn-primary" onClick={handleLogout}>Logout</button>
        </header>
        
        <div className="content-area">
          {activeTab === 'overview' && (
             <div className="grid grid-cols-4">
                <div className="card"><h3>Tasks Pending</h3><p>{tasks.filter(t => t.status === 'Pending' || t.status === 'In Progress').length}</p></div>
                <div className="card"><h3>Review Queue</h3><p>{tasks.filter(t => t.status === 'Submitted').length} Items</p></div>
                <div className="card"><h3>Delivered Month</h3><p>{tasks.filter(t => t.status === 'Completed').length}</p></div>
                <div className="card"><h3>Active Requests</h3><p>{requests.filter(r => r.status === 'Pending').length}</p></div>
             </div>
          )}

          {activeTab === 'assignments' && (
            <div className="card">
              <h3 style={{marginBottom:'1.5rem'}}>Assign New Creative Task</h3>
              <form onSubmit={handleCreateTask} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                
                <div>
                  <label className="text-muted" style={{fontSize:'0.8rem', display:'block', marginBottom:'4px'}}>Project</label>
                  <select value={newTask.projectId} onChange={e => setNewTask({...newTask, projectId: e.target.value})} style={{width:'100%', padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}}>
                    {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                
                <div>
                  <label className="text-muted" style={{fontSize:'0.8rem', display:'block', marginBottom:'4px'}}>Priority</label>
                  <select value={newTask.priority} onChange={e => setNewTask({...newTask, priority: e.target.value})} style={{width:'100%', padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}}>
                    <option value="Normal">Normal</option>
                    <option value="High">High (Urgent)</option>
                  </select>
                </div>

                <div>
                  <label className="text-muted" style={{fontSize:'0.8rem', display:'block', marginBottom:'4px'}}>Content Title</label>
                  <input type="text" placeholder="e.g. Mahashivratri Promo" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} required style={{width:'100%', padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}} />
                </div>

                <div>
                  <label className="text-muted" style={{fontSize:'0.8rem', display:'block', marginBottom:'4px'}}>Content Type</label>
                  <select value={newTask.type} onChange={e => setNewTask({...newTask, type: e.target.value})} style={{width:'100%', padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}}>
                    <option value="Graphic">Graphic / Poster</option>
                    <option value="Reel">Reel / Video</option>
                    <option value="Audio">Audio Mix</option>
                    <option value="Carousel">Carousel</option>
                  </select>
                </div>

                <div>
                  <label className="text-muted" style={{fontSize:'0.8rem', display:'block', marginBottom:'4px'}}>Assign To</label>
                  <select value={newTask.assignedTo} onChange={e => setNewTask({...newTask, assignedTo: e.target.value})} style={{width:'100%', padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}}>
                    <option value="u3">Uday Kiran (Video)</option>
                    <option value="u5">Akhilesh A. (Graphics)</option>
                    <option value="u6">Raushan (Sound)</option>
                  </select>
                </div>

                <div>
                  <label className="text-muted" style={{fontSize:'0.8rem', display:'block', marginBottom:'4px'}}>Deadline</label>
                  <input type="datetime-local" value={newTask.deadline} onChange={e => setNewTask({...newTask, deadline: e.target.value})} required style={{width:'100%', padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}} />
                </div>

                <div>
                  <label className="text-muted" style={{fontSize:'0.8rem', display:'block', marginBottom:'4px'}}>Reference Link (Optional)</label>
                  <input type="url" placeholder="Inspiration link" value={newTask.referenceLink} onChange={e => setNewTask({...newTask, referenceLink: e.target.value})} style={{width:'100%', padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}} />
                </div>

                <div>
                  <label className="text-muted" style={{fontSize:'0.8rem', display:'block', marginBottom:'4px'}}>Raw Footage Link (Optional)</label>
                  <input type="url" placeholder="Drive / Frame.io link" value={newTask.rawFootageLink} onChange={e => setNewTask({...newTask, rawFootageLink: e.target.value})} style={{width:'100%', padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}} />
                </div>

                <div style={{ gridColumn: 'span 2', marginTop: '1rem' }}>
                  <button type="submit" className="btn-primary" style={{width: '100%', padding: '12px'}}>Assign Task to Creative Team</button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'review' && (
             <div className="card">
                <h3>Production Output Status</h3>
                <p className="text-muted">Review creative deliverables submitted via their Daily Work Status.</p>
                <div style={{marginTop:'1.5rem', display:'flex', flexDirection:'column', gap:'1rem'}}>
                  {tasks.filter(t => t.status === 'Submitted').map(t => (
                    <div key={t.id} style={{padding:'1rem', border:'1px solid #e2e8f0', borderRadius:'8px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                      <div>
                        <strong>{t.title}</strong> - <span className="text-muted">{t.type}</span>
                        <div style={{fontSize:'0.8rem', color:'#64748b', marginTop:'4px'}}>Project: {projects.find(p => p.id === t.projectId)?.name}</div>
                      </div>
                      <div style={{ display:'flex', gap:'8px' }}>
                        <button className="btn-primary" onClick={() => updateTaskStatus(t.id, 'Needs Revision')} style={{background:'#ef4444'}}>Request Revision</button>
                        <button className="btn-primary" onClick={() => updateTaskStatus(t.id, 'Completed')} style={{background:'#10b981'}}>Approve & Mark Completed</button>
                      </div>
                    </div>
                  ))}
                  {tasks.filter(t => t.status === 'Submitted').length === 0 && <p>No items currently awaiting review.</p>}
                </div>
             </div>
          )}

          {activeTab === 'delivered' && (
             <div className="card">
                <h3>Delivered Content Tracker</h3>
                <p className="text-muted">Finalized content ready for publishing / already published.</p>
                <table style={{width:'100%', textAlign:'left', borderCollapse:'collapse', marginTop:'1rem'}}>
                  <thead>
                    <tr style={{borderBottom:'1px solid #eee'}}><th style={{padding:'8px'}}>Content Title</th><th>Project</th><th>Type</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {tasks.filter(t => t.status === 'Completed').map(t => (
                      <tr key={t.id} style={{borderBottom:'1px solid #eee'}}>
                        <td style={{padding:'8px', fontWeight:'600'}}>{t.title}</td>
                        <td className="text-muted">{projects.find(p => p.id === t.projectId)?.name}</td>
                        <td>{t.type}</td>
                        <td><span style={{padding:'4px 8px', borderRadius:'12px', fontSize:'0.8rem', background:'#d1fae5', color:'#065f46'}}>Approved</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          )}

          {activeTab === 'requests' && (
             <div className="card">
                <h3>Creative Requests Center</h3>
                <p className="text-muted">Fulfill requests from the creative teams (raw footage, clarification).</p>
                <div style={{marginTop:'1.5rem', display:'flex', flexDirection:'column', gap:'1rem'}}>
                  {requests.map(r => (
                    <div key={r.id} style={{padding:'1rem', borderLeft:'4px solid #f59e0b', background:'#f8fafc', borderRadius:'4px'}}>
                      <div><strong>From {r.userId === 'u3' ? 'Uday' : r.userId === 'u5' ? 'Akhilesh A.' : 'Raushan'}</strong>: {r.message}</div>
                      <div className="text-muted" style={{fontSize:'0.8rem', marginTop:'4px'}}>Status: {r.status}</div>
                    </div>
                  ))}
                  {requests.length === 0 && <p>No active creative requests.</p>}
                </div>
             </div>
          )}

          {activeTab === 'calendar' && (
             <div className="card">
                <h3>Monthly Content Strategy</h3>
                <p className="text-muted" style={{marginBottom:'1rem'}}>Draft content plans without actively assigning them to the target queue yet.</p>
                
                <form onSubmit={e => {
                  e.preventDefault();
                  setContentCalendar([...contentCalendar, { ...newPlan, id: Date.now().toString(), status: 'Planned' }]);
                  setNewPlan({ date: '', title: '', type: 'Graphic', platform: 'Instagram', responsible: 'u5' });
                }} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                  <input type="date" value={newPlan.date} onChange={e => setNewPlan({...newPlan, date: e.target.value})} required style={{padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}} />
                  <input type="text" placeholder="Content Title" value={newPlan.title} onChange={e => setNewPlan({...newPlan, title: e.target.value})} required style={{padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}} />
                  <select value={newPlan.type} onChange={e => setNewPlan({...newPlan, type: e.target.value})} style={{padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}}>
                    <option value="Graphic">Graphic</option>
                    <option value="Reel">Reel</option>
                    <option value="Long Video">Long Video</option>
                  </select>
                  <button type="submit" className="btn-primary">Add to Plan</button>
                </form>

                <table style={{width:'100%', textAlign:'left', borderCollapse:'collapse'}}>
                  <thead>
                    <tr style={{borderBottom:'1px solid #eee'}}><th style={{padding:'8px'}}>Date</th><th>Title</th><th>Type</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {contentCalendar.map(c => (
                      <tr key={c.id} style={{borderBottom:'1px solid #eee'}}>
                        <td style={{padding:'8px'}}>{new Date(c.date).toLocaleDateString()}</td>
                        <td style={{fontWeight:'600'}}>{c.title}</td>
                        <td>{c.type}</td>
                        <td><span style={{padding:'4px 8px', borderRadius:'12px', fontSize:'0.8rem', background: '#e2e8f0'}}>{c.status}</span></td>
                      </tr>
                    ))}
                    {contentCalendar.length === 0 && <tr><td colSpan="4" className="text-muted" style={{padding:'8px'}}>No plans drafted yet.</td></tr>}
                  </tbody>
                </table>
             </div>
          )}
        </div>
      </main>
    </div>
  )
}
