export default function BrandPanel() {
  return (
    <section className="brand-panel" aria-label="Constructionsetu vendor workspace">
      <div className="brand-copy">
        <p className="eyebrow">Built for better projects</p>
        <h1>Effortlessly manage your vendor operations.</h1>
        <p className="lede">Manage every vendor project and keep your team moving.</p>
      </div>

      <div className="dashboard-preview" aria-hidden="true">
        <div className="dashboard-window">
          <div className="dashboard-header"><strong>Project overview</strong><span>Updated today</span></div>
          <div className="dashboard-metrics">
            <div className="dashboard-metric"><small>Active projects</small><strong>24</strong><span>+12% this month</span></div>
            <div className="dashboard-metric"><small>Completed</small><strong>18</strong><span>On schedule</span></div>
            <div className="dashboard-metric"><small>Open requests</small><strong>07</strong><span>Needs attention</span></div>
          </div>
          <div className="dashboard-chart">
            <div className="chart-heading"><strong>Weekly activity</strong><span>Last 7 days</span></div>
            <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
          </div>
          <div className="dashboard-rows">
            <span>Project</span><span>Status</span><span>Updated</span>
            <strong>Northside offices</strong><b>In progress</b><span>Today</span>
            <strong>Riverside homes</strong><b>Review</b><span>Yesterday</span>
          </div>
        </div>
        <div className="dashboard-float">
          <small>On-time delivery</small>
          <div className="progress-ring"><span>94%</span></div>
          <small>Great work!</small>
        </div>
      </div>
      <p className="brand-footer">One workspace for your team, vendors, and projects.</p>
    </section>
  );
}
