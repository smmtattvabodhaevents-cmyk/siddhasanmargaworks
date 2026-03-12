import { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';

export default function HrDashboard() {
  const { currentUser, logout, users, logs, tasks, employees, attendance, performanceLogs, requests, submitRequest } = useGlobalContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [leaveForm, setLeaveForm] = useState({ type: 'Full Day', date: '', reason: '' });

  if (!currentUser || currentUser.role !== 'hr') {
    return <div style={{ padding: '2rem' }}><h2>Access Denied</h2><button onClick={() => navigate('/login')}>Return to Login</button></div>;
  }

  // Active Logins
  const today = new Date().toISOString().split('T')[0];
  const activeLogins = attendance.filter(a => a.date === today && a.logoutTime === null);

  const handleLeaveSubmit = (e) => {
     e.preventDefault();
     submitRequest({ userId: currentUser.id, type: `Leave Request: ${leaveForm.type}`, date: leaveForm.date, message: leaveForm.reason });
     setLeaveForm({ type: 'Full Day', date: '', reason: '' });
     alert("Leave request submitted for processing.");
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar" style={{ background: 'linear-gradient(180deg, #064e3b 0%, #065f46 100%)' }}>
        <div className="sidebar-header">
            <h2>HR Operations</h2>
            <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>{currentUser.name}</div>
        </div>
        <div className="sidebar-nav">
          <button className={`nav-item ${activeTab==='overview'?'active':''}`} onClick={() => setActiveTab('overview')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Employee Overview</button>
          <button className={`nav-item ${activeTab==='attendance'?'active':''}`} onClick={() => setActiveTab('attendance')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Attendance & Hours</button>
          <button className={`nav-item ${activeTab==='leave'?'active':''}`} onClick={() => setActiveTab('leave')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Leave Management</button>
          <button className={`nav-item ${activeTab==='calendar'?'active':''}`} onClick={() => setActiveTab('calendar')} style={{width:'100%', textAlign:'left', border:'none', background:'transparent', cursor:'pointer'}}>Delivered Calendar</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
            <h2>Human Resources Output</h2>
            <button className="btn-primary" onClick={() => { logout(); navigate('/login'); }}>Logout</button>
        </header>

        <div className="content-area">
          {activeTab === 'overview' && (
            <>
               <div className="grid grid-cols-4" style={{marginBottom:'2rem'}}>
                 <div className="card"><h3>Total Team</h3><p>{employees.length} Users</p></div>
                 <div className="card"><h3>Active Now</h3><p>{activeLogins.length} Online</p></div>
                 <div className="card"><h3>Departments</h3><p>4 Active</p></div>
                 <div className="card"><h3>Leave Requests</h3><p>{requests.filter(r => r.type && r.type.includes('Leave') && r.status === 'Pending').length}</p></div>
               </div>

               <div className="card">
                  <h3>Employee Directory</h3>
                  <table style={{ width: '100%', marginTop: '1rem', textAlign: 'left', borderCollapse:'collapse' }}>
                    <thead><tr style={{borderBottom:'1px solid #eee'}}><th style={{padding:'8px'}}>Name</th><th>Role</th><th>Department</th><th>Status</th></tr></thead>
                    <tbody>
                      {employees.map((emp) => {
                         const isOnline = activeLogins.some(a => a.userId === emp.id);
                         return (
                          <tr key={emp.id} style={{borderBottom:'1px solid #eee'}}>
                            <td style={{padding:'8px', fontWeight:'600'}}>{emp.name}</td>
                            <td><span style={{padding:'4px 8px', borderRadius:'12px', fontSize:'0.8rem', background: '#dbeafe'}}>{emp.role.toUpperCase()}</span></td>
                            <td className="text-muted">{emp.dept}</td>
                            <td><span style={{color: isOnline ? '#10b981' : '#94a3b8'}}>● {isOnline ? 'Active' : 'Offline'}</span></td>
                          </tr>
                         )
                      })}
                    </tbody>
                  </table>
               </div>
            </>
          )}

          {activeTab === 'attendance' && (
            <div className="grid grid-cols-2" style={{gap: '1rem'}}>
               <div className="card">
                 <h3>Live Work Logins</h3>
                 <table style={{ width: '100%', marginTop: '1rem', textAlign: 'left', borderCollapse:'collapse' }}>
                   <thead><tr style={{borderBottom:'1px solid #eee'}}><th style={{padding:'8px'}}>Name</th><th>Login Time</th></tr></thead>
                   <tbody>
                     {activeLogins.map((log) => {
                        const emp = employees.find(e => e.id === log.userId);
                        return (
                         <tr key={log.id} style={{borderBottom:'1px solid #eee'}}>
                           <td style={{padding:'8px', fontWeight:'600'}}>{emp?.name}</td>
                           <td className="text-muted">{new Date(log.loginTime).toLocaleTimeString()}</td>
                         </tr>
                        )
                     })}
                     {activeLogins.length === 0 && <tr><td colSpan="2" className="text-muted" style={{ padding: '10px 0' }}>No active workers currently logged in.</td></tr>}
                   </tbody>
                 </table>
               </div>

               <div className="card">
                 <h3>Work Hours & Overtime Monitoring</h3>
                 <p className="text-muted">Total logged hours this pay period based on Daily Status submissions.</p>
                 <table style={{ width: '100%', marginTop: '1rem', textAlign: 'left', borderCollapse:'collapse' }}>
                   <thead><tr style={{borderBottom:'1px solid #eee'}}><th style={{padding:'8px'}}>Name</th><th>Total Hours</th><th>Status</th></tr></thead>
                   <tbody>
                     {performanceLogs.map((log) => {
                        const emp = employees.find(e => e.id === log.userId);
                        const otStatus = (log.totalHoursWorked || 0) > 40 ? 'Overtime' : 'Normal';
                        return (
                         <tr key={log.userId} style={{borderBottom:'1px solid #eee'}}>
                           <td style={{padding:'8px', fontWeight:'600'}}>{emp?.name}</td>
                           <td className="text-muted">{log.totalHoursWorked || 0} hrs</td>
                           <td style={{color: otStatus === 'Overtime' ? '#ef4444' : '#10b981'}}>{otStatus}</td>
                         </tr>
                        )
                     })}
                   </tbody>
                 </table>
               </div>
            </div>
          )}

          {activeTab === 'leave' && (
             <div className="grid grid-cols-2" style={{gap: '1rem'}}>
               <div className="card">
                  <h3>Submit HR Leave Request</h3>
                  <form onSubmit={handleLeaveSubmit} style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                     <select value={leaveForm.type} onChange={e => setLeaveForm({...leaveForm, type: e.target.value})} style={{padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}}>
                       <option>Full Day</option>
                       <option>Half Day</option>
                       <option>Medical Leave</option>
                     </select>
                     <input type="date" value={leaveForm.date} onChange={e => setLeaveForm({...leaveForm, date: e.target.value})} required style={{padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}} />
                     <textarea rows="3" placeholder="Reason for leave" value={leaveForm.reason} onChange={e => setLeaveForm({...leaveForm, reason: e.target.value})} required style={{padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}}></textarea>
                     <button type="submit" className="btn-primary" style={{background:'#065f46'}}>Submit to HR</button>
                  </form>
               </div>
               <div className="card">
                  <h3>Pending Team Requests</h3>
                  <div style={{marginTop:'1rem', display:'flex', flexDirection:'column', gap:'10px'}}>
                     {requests.filter(r => r.type && r.type.includes('Leave')).map(r => {
                        const emp = employees.find(e => e.id === r.userId);
                        return (
                           <div key={r.id} style={{padding:'10px', borderLeft:'4px solid #f59e0b', background:'#f8fafc', borderRadius:'4px'}}>
                              <strong>{emp?.name}</strong> - {r.type} <span className="text-muted">({r.date})</span>
                              <div style={{fontSize:'0.8rem', marginTop:'4px'}}>{r.message}</div>
                           </div>
                        )
                     })}
                     {requests.filter(r => r.type && r.type.includes('Leave')).length === 0 && <p className="text-muted">No pending leave requests.</p>}
                  </div>
               </div>
             </div>
          )}

          {activeTab === 'calendar' && (
             <div className="card">
                <h3>Delivered Content Calendar (Audit)</h3>
                <p className="text-muted">Automated timeline mapping actual work submissions to cross-reference with logged hours.</p>
                <div style={{marginTop:'1.5rem', display:'flex', flexDirection:'column', gap:'1rem'}}>
                  {tasks.filter(t => t.status === 'Submitted' || t.status === 'Completed').map((t, idx) => {
                     const assignee = employees.find(u => u.id === t.assignedTo);
                     return (
                      <div key={idx} style={{padding:'1rem', borderLeft:'4px solid #10b981', background:'#f8fafc', borderRadius:'4px'}}>
                        <strong>{t.title}</strong> completed by {assignee?.name}
                        <div className="text-muted" style={{fontSize:'0.8rem', marginTop:'4px'}}>Project ID: {t.projectId}</div>
                      </div>
                     )
                  })}
                  {tasks.filter(t => t.status === 'Submitted' || t.status === 'Completed').length === 0 && <p>No completed tasks to audit.</p>}
                </div>
             </div>
          )}
        </div>
      </main>
    </div>
  )
}
