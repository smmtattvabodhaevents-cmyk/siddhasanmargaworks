// mockData.js - Initial Seed Data for SIDDHA SANMARGA WORKS

export const initialProjects = [
  { id: 'p1', name: 'Siddha Guru Atmananda Ji', status: 'Active' },
  { id: 'p2', name: 'Supramental Awakening', status: 'Active' },
  { id: 'p3', name: 'Future Projects', status: 'Planning' }
];

export const initialEmployees = [
  { id: 'u1', name: 'Guruji', role: 'admin', dept: 'Management' },
  { id: 'u2', name: 'Akhilesh', role: 'smm', dept: 'Social Media' },
  { id: 'u3', name: 'Uday Kiran', role: 'video', dept: 'Creative Output' },
  { id: 'u4', name: 'Venkat Dass', role: 'video', dept: 'Creative Output' },
  { id: 'u5', name: 'Akhilesh Andekar', role: 'graphic', dept: 'Creative Output' },
  { id: 'u6', name: 'Raushan', role: 'sound', dept: 'Sound Output' },
  { id: 'u7', name: 'HR Lead', role: 'hr', dept: 'Human Resources' }
];

export const initialTasks = [
  {
    id: 't1', title: 'Daily Mahashivratri Reel', type: 'Reel', projectId: 'p1',
    assignedTo: 'u3', assignedBy: 'u2', status: 'Pending',
    deadline: new Date(Date.now() + 86400000).toISOString(), priority: 'High', assets: ['link-to-raw-footage']
  },
  {
    id: 't2', title: 'Morning Satsang Poster', type: 'Graphic', projectId: 'p1',
    assignedTo: 'u5', assignedBy: 'u2', status: 'Submitted',
    deadline: new Date(Date.now() - 3600000).toISOString(), priority: 'Normal', assets: ['link-to-brand-kit']
  }
];

export const initialDailyWorkStatus = [];
export const initialContentCalendar = [];
export const initialPublishedContent = [];
export const initialRequests = [];

export const initialAttendance = [
  { id: 'a1', userId: 'u3', loginTime: new Date(Date.now() - 14400000).toISOString(), logoutTime: null, date: new Date().toISOString().split('T')[0] },
  { id: 'a2', userId: 'u5', loginTime: new Date(Date.now() - 16000000).toISOString(), logoutTime: null, date: new Date().toISOString().split('T')[0] },
];

export const initialPerformanceLogs = [
  { userId: 'u3', totalVideosEdited: 0, totalReelsEdited: 0, totalHoursWorked: 0 },
  { userId: 'u5', totalThumbnailsDesigned: 0, totalPostersDesigned: 0, totalHoursWorked: 0 },
  { userId: 'u6', totalPodcastMinutesEdited: 0, totalHoursWorked: 0 },
];
