import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';

export default function Dashboard() {
  const { data, toggleTask, addTask, toggleClientAction, getTeamMember } = useAppStore();
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ text: '', assignee: 'u1', priority: 'medium', type: 'task' });
  const [filter, setFilter] = useState('all'); // all, mine, calls

  const openTasks = data.tasks.filter((t) => !t.completed);
  const completedTasks = data.tasks.filter((t) => t.completed);
  const pendingCalls = data.tasks.filter((t) => t.type === 'call' && !t.completed);
  const approvedBudget = data.estimates
    .filter((e) => e.status === 'approved')
    .reduce((sum, e) => sum + e.amount, 0);

  let filteredTasks = data.tasks;
  if (filter === 'mine') {
    filteredTasks = data.tasks.filter((t) => t.assignee === data.currentUser.id);
  } else if (filter === 'calls') {
    filteredTasks = data.tasks.filter((t) => t.type === 'call');
  }

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.text.trim()) return;
    addTask({ ...newTask, completed: false });
    setNewTask({ text: '', assignee: 'u1', priority: 'medium', type: 'task' });
    setShowAddTask(false);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <h1>📊 Dashboard</h1>
        <p>{data.project.name} — {data.project.phase}</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-card-icon">📋</div>
          <div className="stat-card-value">{openTasks.length}</div>
          <div className="stat-card-label">Open Tasks</div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-card-icon">📞</div>
          <div className="stat-card-value">{pendingCalls.length}</div>
          <div className="stat-card-label">Calls to Make</div>
        </div>
        <div className="stat-card green">
          <div className="stat-card-icon">💵</div>
          <div className="stat-card-value">${(approvedBudget / 1000).toFixed(0)}k</div>
          <div className="stat-card-label">Approved Bids</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-card-icon">📈</div>
          <div className="stat-card-value">{data.project.progress}%</div>
          <div className="stat-card-label">Overall Progress</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Tasks & Calls */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">📋 Tasks & Calls</div>
            <button className="btn btn-primary btn-sm" onClick={() => setShowAddTask(true)}>
              + Add
            </button>
          </div>

          {/* Filter Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {[
              { key: 'all', label: 'All' },
              { key: 'mine', label: 'My Tasks' },
              { key: 'calls', label: '📞 Calls' },
            ].map((f) => (
              <button
                key={f.key}
                className={`btn btn-sm ${filter === f.key ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="task-list">
            {filteredTasks.filter((t) => !t.completed).map((task) => {
              const member = getTeamMember(task.assignee);
              return (
                <div
                  key={task.id}
                  className={`task-item ${task.completed ? 'completed' : ''}`}
                  onClick={() => toggleTask(task.id)}
                >
                  <div className="task-checkbox">
                    {task.completed ? '✓' : ''}
                  </div>
                  <span className="task-text">
                    {task.type === 'call' ? '📞 ' : ''}{task.text}
                  </span>
                  <span className={`task-priority ${task.priority}`}>{task.priority}</span>
                  {member && <span className="task-assignee">{member.name}</span>}
                </div>
              );
            })}

            {filteredTasks.filter((t) => t.completed).length > 0 && (
              <>
                <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-muted)', padding: '8px 0 4px', marginTop: 8 }}>
                  ✅ Completed ({filteredTasks.filter((t) => t.completed).length})
                </div>
                {filteredTasks.filter((t) => t.completed).map((task) => {
                  const member = getTeamMember(task.assignee);
                  return (
                    <div
                      key={task.id}
                      className="task-item completed"
                      onClick={() => toggleTask(task.id)}
                    >
                      <div className="task-checkbox">✓</div>
                      <span className="task-text">{task.text}</span>
                      {member && <span className="task-assignee">{member.name}</span>}
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          {/* Client Action Items */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">🏠 Client Action Items</div>
              <span className="card-subtitle">
                {data.clientActions.filter((a) => !a.done).length} pending
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
              {data.clientActions.map((action) => (
                <div
                  key={action.id}
                  className="client-action"
                  style={{ opacity: action.done ? 0.5 : 1, cursor: 'pointer' }}
                  onClick={() => toggleClientAction(action.id)}
                >
                  <span className="client-action-icon">
                    {action.done ? '✅' : '⏳'}
                  </span>
                  <div className="client-action-text">
                    <h4 style={{ textDecoration: action.done ? 'line-through' : 'none' }}>
                      {action.title}
                    </h4>
                    <p>{action.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Project Timeline */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">📅 Project Timeline</div>
              <span className="card-subtitle">
                {data.project.startDate} → {data.project.endDate}
              </span>
            </div>

            <div style={{ marginBottom: 'var(--space-md)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 'var(--fs-xs)', color: 'var(--text-muted)' }}>
                <span>Overall Progress</span>
                <span>{data.project.progress}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill blue"
                  style={{ width: `${data.project.progress}%` }}
                />
              </div>
            </div>

            <div className="timeline">
              {data.timeline.map((item, i) => (
                <div key={i} className="timeline-item">
                  <span className="timeline-label">{item.label}</span>
                  <div className="timeline-bar-container">
                    <div
                      className="timeline-bar"
                      style={{
                        left: `${item.start}%`,
                        width: `${item.end - item.start}%`,
                        backgroundColor: item.color,
                      }}
                    >
                      {item.end - item.start > 12 ? item.label : ''}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {showAddTask && (
        <div className="modal-overlay" onClick={() => setShowAddTask(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Add New Task</h3>
            <form onSubmit={handleAddTask}>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="What needs to be done?"
                  value={newTask.text}
                  onChange={(e) => setNewTask({ ...newTask, text: e.target.value })}
                  autoFocus
                />
              </div>
              <div className="form-group">
                <label className="form-label">Type</label>
                <select
                  className="form-select"
                  value={newTask.type}
                  onChange={(e) => setNewTask({ ...newTask, type: e.target.value })}
                >
                  <option value="task">Task</option>
                  <option value="call">Phone Call</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Assign To</label>
                <select
                  className="form-select"
                  value={newTask.assignee}
                  onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                >
                  {data.teamMembers.map((m) => (
                    <option key={m.id} value={m.id}>{m.name} — {m.role}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select
                  className="form-select"
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddTask(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
