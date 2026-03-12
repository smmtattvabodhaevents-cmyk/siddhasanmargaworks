import React, { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';

export default function DailyWorkStatusForm({ onClose }) {
  const { currentUser, tasks, submitDailyWorkStatus } = useGlobalContext();
  
  // Filter tasks assigned to current user that are not yet submitted/completed
  const myPendingTasks = tasks.filter(t => t.assignedTo === currentUser.id && t.status !== 'Completed');

  const [formData, setFormData] = useState({
    userId: currentUser.id,
    employeeName: currentUser.name,
    department: currentUser.dept,
    taskId: '',
    contentTitle: '',
    contentType: 'Reel',
    deliverableOutput: '',
    softwareTools: '',
    startTime: '',
    endTime: '',
    totalWorkTime: '',
    uploadLink: '',
    taskResult: 'Completed',
    remarks: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTaskSelect = (e) => {
    const selectedTaskId = e.target.value;
    const task = myPendingTasks.find(t => t.id === selectedTaskId);
    if (task) {
      setFormData(prev => ({
        ...prev,
        taskId: task.id,
        contentTitle: task.title,
        contentType: task.type
      }));
    } else {
      setFormData(prev => ({ ...prev, taskId: '', contentTitle: '', contentType: 'Reel' }));
    }
  };

  const calculateHours = () => {
    if (formData.startTime && formData.endTime) {
      const start = new Date(`1970-01-01T${formData.startTime}`);
      const end = new Date(`1970-01-01T${formData.endTime}`);
      let diff = (end - start) / (1000 * 60 * 60);
      if (diff < 0) diff += 24; // Handle overnight shift edge case
      setFormData(prev => ({ ...prev, totalWorkTime: diff.toFixed(1) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitDailyWorkStatus(formData);
    alert('Daily Work Status Submitted Successfully! Automation engine triggered.');
    if (onClose) onClose();
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
        Daily Work Status Update
      </h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Employee Name</label>
            <input type="text" value={formData.employeeName} readOnly style={{ width: '100%', padding:'8px', background:'#f8fafc', border:'1px solid #e2e8f0', borderRadius:'4px' }} />
          </div>
          <div>
            <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Department</label>
            <input type="text" value={formData.department} readOnly style={{ width: '100%', padding:'8px', background:'#f8fafc', border:'1px solid #e2e8f0', borderRadius:'4px' }} />
          </div>
        </div>

        <div>
          <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Assigned Task Selection</label>
          <select name="taskId" value={formData.taskId} onChange={handleTaskSelect} style={{ width: '100%', padding:'8px', border:'1px solid #cbd5e1', borderRadius:'4px' }}>
            <option value="">-- Select Task --</option>
            {myPendingTasks.map(t => (
              <option key={t.id} value={t.id}>{t.title} ({t.type})</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
          <div>
            <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Content Title</label>
            <input type="text" name="contentTitle" value={formData.contentTitle} onChange={handleChange} required style={{ width: '100%', padding:'8px', border:'1px solid #cbd5e1', borderRadius:'4px' }} />
          </div>
          <div>
            <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Content Type</label>
            <select name="contentType" value={formData.contentType} onChange={handleChange} style={{ width: '100%', padding:'8px', border:'1px solid #cbd5e1', borderRadius:'4px' }}>
              <option value="Reel">Reel</option>
              <option value="Shorts">Shorts</option>
              <option value="Long Video">Long Video</option>
              <option value="Poster">Poster</option>
              <option value="Thumbnail">Thumbnail</option>
              <option value="Podcast">Podcast Audio</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Deliverable Output Description</label>
          <input type="text" name="deliverableOutput" value={formData.deliverableOutput} onChange={handleChange} placeholder="e.g., Final 60s Reel with captions" required style={{ width: '100%', padding:'8px', border:'1px solid #cbd5e1', borderRadius:'4px' }} />
        </div>

        <div>
          <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Software Tools Used</label>
          <input type="text" name="softwareTools" value={formData.softwareTools} onChange={handleChange} placeholder="e.g., Premiere Pro, Photoshop" required style={{ width: '100%', padding:'8px', border:'1px solid #cbd5e1', borderRadius:'4px' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', alignItems: 'end' }}>
          <div>
            <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Start Time</label>
            <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} onBlur={calculateHours} required style={{ width: '100%', padding:'8px', border:'1px solid #cbd5e1', borderRadius:'4px' }} />
          </div>
          <div>
            <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>End Time</label>
            <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} onBlur={calculateHours} required style={{ width: '100%', padding:'8px', border:'1px solid #cbd5e1', borderRadius:'4px' }} />
          </div>
          <div>
            <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Total Hours</label>
            <input type="number" step="0.1" name="totalWorkTime" value={formData.totalWorkTime} readOnly placeholder="Auto-calc" style={{ width: '100%', padding:'8px', background:'#f8fafc', border:'1px solid #e2e8f0', borderRadius:'4px' }} />
          </div>
        </div>

        <div>
           <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Upload Link</label>
           <input type="url" name="uploadLink" value={formData.uploadLink} onChange={handleChange} placeholder="Google Drive or Frame.io link" required style={{ width: '100%', padding:'8px', border:'1px solid #cbd5e1', borderRadius:'4px' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Task Result</label>
            <select name="taskResult" value={formData.taskResult} onChange={handleChange} style={{ width: '100%', padding:'8px', border:'2px solid var(--primary)', borderRadius:'4px', fontWeight:'600' }}>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Needs Revision">Needs Revision</option>
            </select>
          </div>
          <div>
            <label className="text-muted" style={{ fontSize:'0.8rem', display:'block', marginBottom:'4px' }}>Remarks</label>
            <input type="text" name="remarks" value={formData.remarks} onChange={handleChange} placeholder="Any issues or notes" style={{ width: '100%', padding:'8px', border:'1px solid #cbd5e1', borderRadius:'4px' }} />
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '1rem', padding: '12px' }}>Submit Daily Status & Update System</button>
      </form>
    </div>
  );
}
