import React, { createContext, useContext, useState } from 'react';
import { 
  initialProjects, initialEmployees, initialTasks, 
  initialDailyWorkStatus, initialContentCalendar, 
  initialPublishedContent, initialRequests, 
  initialAttendance, initialPerformanceLogs 
} from '../data/mockData';

const GlobalContext = createContext();

export const useGlobalContext = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  
  // The 9 Database Tables
  const [projects] = useState(initialProjects);
  const [employees] = useState(initialEmployees);
  const [tasks, setTasks] = useState(initialTasks);
  const [dailyWorkStatus, setDailyWorkStatus] = useState(initialDailyWorkStatus);
  const [contentCalendar, setContentCalendar] = useState(initialContentCalendar);
  const [publishedContent, setPublishedContent] = useState(initialPublishedContent);
  const [requests, setRequests] = useState(initialRequests);
  const [attendance, setAttendance] = useState(initialAttendance);
  const [performanceLogs, setPerformanceLogs] = useState(initialPerformanceLogs);
  const [chatMessages, setChatMessages] = useState([]);

  // Auth & HR Attendance Automation
  const login = (roleId) => {
    const user = employees.find(u => u.role === roleId);
    if (user) {
      setCurrentUser(user);
      if (['video', 'graphic', 'sound'].includes(user.role)) {
        const today = new Date().toISOString().split('T')[0];
        setAttendance(prev => [...prev, {
          id: Date.now().toString(), userId: user.id, loginTime: new Date().toISOString(), logoutTime: null, date: today
        }]);
      }
    }
  };

  const logout = () => {
    if (currentUser && ['video', 'graphic', 'sound'].includes(currentUser.role)) {
       const today = new Date().toISOString().split('T')[0];
       setAttendance(prev => prev.map(a => 
         (a.userId === currentUser.id && a.logoutTime === null && a.date === today) 
           ? { ...a, logoutTime: new Date().toISOString() } 
           : a
       ));
    }
    setCurrentUser(null);
  };

  // Task & Planning
  const addTask = (task) => setTasks([...tasks, { ...task, id: Date.now().toString() }]);
  const updateTaskStatus = (id, status) => setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));

  // The Universal Engine - Daily Work Status Automation
  const submitDailyWorkStatus = (statusData) => {
    // 1. Save the Daily Work Status
    const newStatus = { ...statusData, id: Date.now().toString(), timestamp: new Date().toISOString() };
    setDailyWorkStatus(prev => [...prev, newStatus]);

    // 2. Automate: Update Task Status
    if (statusData.taskId) {
      updateTaskStatus(statusData.taskId, statusData.taskResult);
    }

    // 3. Automate: Update Performance Logs based on Content Type
    setPerformanceLogs(prev => prev.map(log => {
      if (log.userId === statusData.userId) {
        let updatedLog = { ...log };
        
        // Simple logic block measuring output types based on submission
        if (statusData.contentType === 'Reel' || statusData.contentType === 'Shorts') {
            updatedLog.totalReelsEdited = (updatedLog.totalReelsEdited || 0) + 1;
            updatedLog.totalVideosEdited = (updatedLog.totalVideosEdited || 0) + 1;
        } else if (statusData.contentType === 'Long Video') {
            updatedLog.totalVideosEdited = (updatedLog.totalVideosEdited || 0) + 1;
        } else if (statusData.contentType === 'Thumbnail') {
            updatedLog.totalThumbnailsDesigned = (updatedLog.totalThumbnailsDesigned || 0) + 1;
        } else if (statusData.contentType === 'Poster') {
            updatedLog.totalPostersDesigned = (updatedLog.totalPostersDesigned || 0) + 1;
        }

        updatedLog.totalHoursWorked = (updatedLog.totalHoursWorked || 0) + parseFloat(statusData.totalWorkTime || 0);
        return updatedLog;
      }
      return log;
    }));
  };

  const submitRequest = (req) => setRequests([...requests, { ...req, id: Date.now().toString(), status: 'Pending' }]);
  const sendMessage = (text, channel = 'general') => setChatMessages([...chatMessages, { id: Date.now().toString(), userId: currentUser?.id, text, timestamp: new Date().toISOString(), channel }]);

  return (
    <GlobalContext.Provider value={{
      currentUser, login, logout,
      projects, employees, tasks, addTask, updateTaskStatus,
      dailyWorkStatus, submitDailyWorkStatus,
      contentCalendar, setContentCalendar,
      publishedContent, setPublishedContent,
      requests, submitRequest,
      attendance, performanceLogs,
      chatMessages, sendMessage
    }}>
      {children}
    </GlobalContext.Provider>
  );
};
