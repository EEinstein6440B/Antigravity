import { useAppStore } from '../store/useAppStore';

const STATUS_OPTIONS = ['contacted', 'responded', 'hired'];

const statusLabels = {
  contacted: 'Contacted',
  responded: 'Responded',
  hired: 'Hired',
};

export default function Contacts() {
  const { data, updateContactStatus } = useAppStore();

  const hired = data.contacts.filter((c) => c.status === 'hired').length;
  const pending = data.contacts.filter((c) => c.status !== 'hired').length;

  return (
    <div>
      <div className="page-header">
        <h1>👥 Contacts</h1>
        <p>Manage contractors, subs, and client contacts for {data.project.name}</p>
      </div>

      {/* Summary */}
      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-card-icon">✅</div>
          <div className="stat-card-value">{hired}</div>
          <div className="stat-card-label">Hired</div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-card-icon">🔄</div>
          <div className="stat-card-value">{pending}</div>
          <div className="stat-card-label">In Process</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-card-icon">👥</div>
          <div className="stat-card-value">{data.contacts.length}</div>
          <div className="stat-card-label">Total Contacts</div>
        </div>
      </div>

      {/* Contact Cards */}
      <div className="contacts-grid">
        {data.contacts.map((contact) => (
          <div key={contact.id} className="contact-card">
            <div className="contact-top">
              <div
                className="contact-avatar"
                style={{ background: `linear-gradient(135deg, ${contact.color}, ${contact.color}88)` }}
              >
                {contact.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div className="contact-name">{contact.name}</div>
                <div className="contact-role">{contact.company} — {contact.role}</div>
              </div>
              <span className={`status-badge ${contact.status}`}>
                {statusLabels[contact.status] || contact.status}
              </span>
            </div>

            <div className="contact-details">
              <div className="contact-detail-row">
                <span>📞</span>
                <span>{contact.phone}</span>
              </div>
              <div className="contact-detail-row">
                <span>✉️</span>
                <span>{contact.email}</span>
              </div>
            </div>

            <div style={{ marginTop: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-muted)' }}>Status:</span>
              <select
                className="form-select"
                style={{ padding: '4px 28px 4px 8px', fontSize: 'var(--fs-xs)', flex: 1 }}
                value={contact.status}
                onChange={(e) => updateContactStatus(contact.id, e.target.value)}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{statusLabels[s]}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
