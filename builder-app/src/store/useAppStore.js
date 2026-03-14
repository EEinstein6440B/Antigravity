import { useState, useEffect, createContext, useContext } from 'react';

const STORAGE_KEY = 'builderapp_data';

const defaultData = {
  currentUser: {
    id: 'u1',
    name: 'Eric',
    initials: 'EH',
    role: 'Project Manager',
  },
  teamMembers: [
    { id: 'u1', name: 'Eric', initials: 'EH', role: 'Project Manager' },
    { id: 'u2', name: 'Jake', initials: 'JK', role: 'Site Foreman' },
    { id: 'u3', name: 'Maria', initials: 'MR', role: 'Estimator' },
    { id: 'u4', name: 'Sam', initials: 'SB', role: 'Admin' },
  ],
  project: {
    name: 'Neil Hazen House',
    phase: 'Pre-Construction',
    startDate: '2026-03-15',
    endDate: '2026-09-30',
    budget: 485000,
    progress: 12,
  },
  tasks: [
    { id: 't1', text: 'Finalize foundation plans with engineer', assignee: 'u1', priority: 'high', completed: false, type: 'task' },
    { id: 't2', text: 'Call plumber to confirm bid availability', assignee: 'u2', priority: 'high', completed: false, type: 'call' },
    { id: 't3', text: 'Submit permit application to county', assignee: 'u4', priority: 'high', completed: false, type: 'task' },
    { id: 't4', text: 'Follow up with electrician on revised bid', assignee: 'u1', priority: 'medium', completed: false, type: 'call' },
    { id: 't5', text: 'Review HVAC ductwork layout drawings', assignee: 'u3', priority: 'medium', completed: false, type: 'task' },
    { id: 't6', text: 'Schedule site survey for lot grading', assignee: 'u2', priority: 'medium', completed: false, type: 'task' },
    { id: 't7', text: 'Call roofer — get metal roof quote', assignee: 'u1', priority: 'low', completed: false, type: 'call' },
    { id: 't8', text: 'Order soil test report from lab', assignee: 'u2', priority: 'low', completed: true, type: 'task' },
  ],
  clientActions: [
    { id: 'ca1', title: 'Approve kitchen cabinet selections', detail: 'Client reviewing 3 options from Pacific Cabinets', done: false },
    { id: 'ca2', title: 'Sign updated scope of work', detail: 'Sent via DocuSign on 3/8 — awaiting signature', done: false },
    { id: 'ca3', title: 'Provide paint color preferences', detail: 'Interior walls, trim, and accent colors needed', done: false },
  ],
  estimates: [
    { id: 'e1', trade: 'Foundation', company: 'Pacific Concrete', amount: 42000, status: 'approved', bidCount: 3 },
    { id: 'e2', trade: 'Framing', company: 'West Coast Framers', amount: 68000, status: 'approved', bidCount: 2 },
    { id: 'e3', trade: 'Plumbing', company: 'Pending', amount: 28000, status: 'pending', bidCount: 1 },
    { id: 'e4', trade: 'Electrical', company: 'Ohm Electric', amount: 35000, status: 'in-progress', bidCount: 2 },
    { id: 'e5', trade: 'HVAC', company: 'Cool Air Systems', amount: 22000, status: 'approved', bidCount: 3 },
    { id: 'e6', trade: 'Roofing', company: 'Pending', amount: 18000, status: 'pending', bidCount: 0 },
    { id: 'e7', trade: 'Insulation', company: 'GreenWrap Insulation', amount: 9500, status: 'approved', bidCount: 2 },
    { id: 'e8', trade: 'Drywall', company: 'Pending', amount: 15000, status: 'pending', bidCount: 1 },
    { id: 'e9', trade: 'Painting', company: 'Pending', amount: 12000, status: 'not-started', bidCount: 0 },
    { id: 'e10', trade: 'Flooring', company: 'HardSurface Pros', amount: 21000, status: 'in-progress', bidCount: 2 },
    { id: 'e11', trade: 'Cabinets & Counters', company: 'Pacific Cabinets', amount: 38000, status: 'approved', bidCount: 1 },
    { id: 'e12', trade: 'Landscaping', company: 'Pending', amount: 15000, status: 'not-started', bidCount: 0 },
  ],
  contacts: [
    { id: 'c1', name: 'Mike Torres', company: 'Pacific Concrete', role: 'Foundation Contractor', phone: '(808) 555-0112', email: 'mike@pacificconcrete.com', status: 'hired', color: '#6384ff' },
    { id: 'c2', name: 'Ryan Okazaki', company: 'West Coast Framers', role: 'Framing Contractor', phone: '(808) 555-0234', email: 'ryan@wcframers.com', status: 'hired', color: '#34d399' },
    { id: 'c3', name: 'Jenny Liu', company: 'Ohm Electric', role: 'Electrician', phone: '(808) 555-0345', email: 'jenny@ohmelectric.com', status: 'responded', color: '#a78bfa' },
    { id: 'c4', name: 'Keoni Palama', company: 'Island Plumbing', role: 'Plumber', phone: '(808) 555-0456', email: 'keoni@islandplumb.com', status: 'contacted', color: '#fbbf24' },
    { id: 'c5', name: 'Sarah Nakamura', company: 'Cool Air Systems', role: 'HVAC Contractor', phone: '(808) 555-0567', email: 'sarah@coolair.com', status: 'hired', color: '#fb923c' },
    { id: 'c6', name: 'David Park', company: 'HardSurface Pros', role: 'Flooring Contractor', phone: '(808) 555-0678', email: 'david@hardsurface.com', status: 'responded', color: '#f87171' },
    { id: 'c7', name: 'Neil Hazen', company: 'Client', role: 'Homeowner', phone: '(808) 555-0789', email: 'neil@email.com', status: 'hired', color: '#6384ff' },
  ],
  timeline: [
    { label: 'Permitting', start: 0, end: 15, color: '#a78bfa' },
    { label: 'Site Prep', start: 10, end: 25, color: '#fbbf24' },
    { label: 'Foundation', start: 20, end: 40, color: '#6384ff' },
    { label: 'Framing', start: 35, end: 60, color: '#34d399' },
    { label: 'MEP Rough-In', start: 55, end: 75, color: '#fb923c' },
    { label: 'Insulation/Drywall', start: 70, end: 82, color: '#f87171' },
    { label: 'Finishes', start: 78, end: 95, color: '#a78bfa' },
    { label: 'Final Punch', start: 92, end: 100, color: '#34d399' },
  ],
};

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn('Failed to load data from localStorage', e);
  }
  return defaultData;
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Failed to save data to localStorage', e);
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [data, setData] = useState(loadData);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const updateData = (updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      return next;
    });
  };

  const toggleTask = (taskId) => {
    updateData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const addTask = (task) => {
    updateData((prev) => ({
      ...prev,
      tasks: [...prev.tasks, { ...task, id: 't' + Date.now() }],
    }));
  };

  const updateEstimateStatus = (estimateId, status) => {
    updateData((prev) => ({
      ...prev,
      estimates: prev.estimates.map((e) =>
        e.id === estimateId ? { ...e, status } : e
      ),
    }));
  };

  const updateContactStatus = (contactId, status) => {
    updateData((prev) => ({
      ...prev,
      contacts: prev.contacts.map((c) =>
        c.id === contactId ? { ...c, status } : c
      ),
    }));
  };

  const toggleClientAction = (actionId) => {
    updateData((prev) => ({
      ...prev,
      clientActions: prev.clientActions.map((a) =>
        a.id === actionId ? { ...a, done: !a.done } : a
      ),
    }));
  };

  const getTeamMember = (id) => {
    return data.teamMembers.find((m) => m.id === id);
  };

  const resetData = () => {
    setData(defaultData);
  };

  return (
    <AppContext.Provider
      value={{
        data,
        updateData,
        toggleTask,
        addTask,
        updateEstimateStatus,
        updateContactStatus,
        toggleClientAction,
        getTeamMember,
        resetData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used within AppProvider');
  return ctx;
}
