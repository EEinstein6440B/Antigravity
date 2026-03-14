import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';

const STATUS_OPTIONS = ['not-started', 'pending', 'in-progress', 'approved', 'rejected'];

const statusLabels = {
  'not-started': 'Not Started',
  'pending': 'Pending',
  'in-progress': 'In Progress',
  'approved': 'Approved',
  'rejected': 'Rejected',
};

export default function Estimates() {
  const { data, updateEstimateStatus } = useAppStore();
  const [filterStatus, setFilterStatus] = useState('all');

  const estimates = filterStatus === 'all'
    ? data.estimates
    : data.estimates.filter((e) => e.status === filterStatus);

  const totalEstimated = data.estimates.reduce((s, e) => s + e.amount, 0);
  const totalApproved = data.estimates
    .filter((e) => e.status === 'approved')
    .reduce((s, e) => s + e.amount, 0);
  const pendingCount = data.estimates.filter(
    (e) => e.status === 'pending' || e.status === 'not-started'
  ).length;
  const approvedCount = data.estimates.filter((e) => e.status === 'approved').length;

  return (
    <div>
      <div className="page-header">
        <h1>💰 Estimates & Bids</h1>
        <p>Track bids, costs, and contractor selections for {data.project.name}</p>
      </div>

      {/* Summary Stats */}
      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-card-icon">✅</div>
          <div className="stat-card-value">{approvedCount}</div>
          <div className="stat-card-label">Approved Trades</div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-card-icon">⏳</div>
          <div className="stat-card-value">{pendingCount}</div>
          <div className="stat-card-label">Awaiting Bids</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-card-icon">💵</div>
          <div className="stat-card-value">${(totalApproved / 1000).toFixed(0)}k</div>
          <div className="stat-card-label">Approved Total</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-card-icon">📊</div>
          <div className="stat-card-value">${(totalEstimated / 1000).toFixed(0)}k</div>
          <div className="stat-card-label">Total Estimated</div>
        </div>
      </div>

      {/* Budget Progress */}
      <div className="card" style={{ marginBottom: 'var(--space-lg)' }}>
        <div className="card-header">
          <div className="card-title">Budget Allocation</div>
          <span className="card-subtitle">
            ${totalApproved.toLocaleString()} of ${data.project.budget.toLocaleString()} budget
          </span>
        </div>
        <div className="progress-bar" style={{ height: 10 }}>
          <div
            className={`progress-fill ${totalApproved / data.project.budget > 0.9 ? 'red' : totalApproved / data.project.budget > 0.7 ? 'yellow' : 'green'}`}
            style={{ width: `${Math.min((totalApproved / data.project.budget) * 100, 100)}%` }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 'var(--fs-xs)', color: 'var(--text-muted)' }}>
          <span>{((totalApproved / data.project.budget) * 100).toFixed(1)}% allocated</span>
          <span>${(data.project.budget - totalApproved).toLocaleString()} remaining</span>
        </div>
      </div>

      {/* Trades Table */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Trades Breakdown</div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className={`btn btn-sm ${filterStatus === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilterStatus('all')}
            >
              All
            </button>
            <button
              className={`btn btn-sm ${filterStatus === 'pending' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilterStatus('pending')}
            >
              Pending
            </button>
            <button
              className={`btn btn-sm ${filterStatus === 'approved' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilterStatus('approved')}
            >
              Approved
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Trade</th>
                <th>Company</th>
                <th>Estimate</th>
                <th>Bids</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {estimates.map((est) => (
                <tr key={est.id}>
                  <td style={{ fontWeight: 600 }}>{est.trade}</td>
                  <td style={{ color: est.company === 'Pending' ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                    {est.company}
                  </td>
                  <td>${est.amount.toLocaleString()}</td>
                  <td>
                    <span style={{
                      color: est.bidCount === 0 ? 'var(--accent-red)' : est.bidCount < 3 ? 'var(--accent-yellow)' : 'var(--accent-green)',
                      fontWeight: 600,
                    }}>
                      {est.bidCount}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${est.status}`}>
                      {statusLabels[est.status]}
                    </span>
                  </td>
                  <td>
                    <select
                      className="form-select"
                      style={{ padding: '4px 28px 4px 8px', fontSize: 'var(--fs-xs)', minWidth: 110 }}
                      value={est.status}
                      onChange={(e) => updateEstimateStatus(est.id, e.target.value)}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{statusLabels[s]}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
