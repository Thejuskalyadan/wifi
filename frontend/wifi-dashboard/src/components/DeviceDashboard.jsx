import { useEffect, useRef, useState } from 'react';
import PathAnimation from './PathAnimation';
import DotGrid from './DotGrid';

/* ─── Stat Card ────────────────────────────────────────────────── */
function StatCard({ icon, label, value, badge, badgeClass, iconBg }) {
  return (
    <div className="stat-card reveal">
      <div className="stat-icon" style={{ background: iconBg }}>
        {icon}
      </div>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      <span className={`stat-badge ${badgeClass}`}>{badge}</span>
    </div>
  );
}

/* ─── Main Dashboard ────────────────────────────────────────────── */
export default function DeviceDashboard() {
  const [devices, setDevices] = useState([]);
  const [previousDevices, setPreviousDevices] = useState([]);
  const [alert, setAlert] = useState(null);

  /* Fetch devices from backend */
  const fetchDevices = () => {
    fetch('http://localhost:5000/devices')
      .then((res) => res.json())
      .then((data) => {
        const newDevices = data.filter(
          (d) => !previousDevices.some((p) => p.mac === d.mac)
        );
        if (newDevices.length > 0 && previousDevices.length > 0) {
          setAlert(`New device joined: ${newDevices[0].ip}`);
          setTimeout(() => setAlert(null), 6000);
        }
        setPreviousDevices(data);
        setDevices(data);
      })
      .catch(() => {
        // Graceful offline demo — populate with mock data
        setDevices([
          { ip: '192.168.1.101', mac: 'AA:BB:CC:DD:EE:01', vendor: 'Apple Inc.' },
          { ip: '192.168.1.102', mac: 'AA:BB:CC:DD:EE:02', vendor: 'Samsung Electronics' },
          { ip: '192.168.1.103', mac: 'AA:BB:CC:DD:EE:03', vendor: 'Google LLC' },
          { ip: '192.168.1.104', mac: 'AA:BB:CC:DD:EE:04', vendor: 'Xiaomi Communications' },
          { ip: '192.168.1.105', mac: 'AA:BB:CC:DD:EE:05', vendor: 'Intel Corporate' },
        ]);
      });
  };

  useEffect(() => {
    fetchDevices();
    const interval = setInterval(fetchDevices, 5000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previousDevices]);

  /* Scroll-reveal observer */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [devices]);

  return (
    <>
      {/* ── Floating Nav ─────────────────────────────────────── */}
      <nav className="top-nav">
        <span className="nav-logo">⬡ WiFiWatch</span>
        <a href="#hero"        className="nav-link">Overview</a>
        <a href="#signal-grid" className="nav-link">Signal</a>
        <a href="#devices"     className="nav-link">Devices</a>
        <span className="status-pill">
          <span className="online-dot" />
          Live
        </span>
      </nav>

      {/* ── Hero Section ─────────────────────────────────────── */}
      <section id="hero" className="hero">
        <div className="hero-bg-gradient" />

        <p className="section-label" style={{ marginBottom: '0.6rem' }}>
          Network Intelligence Platform
        </p>

        <h1 className="hero-title">
          Monitor Every<br />Device in Real Time
        </h1>

        <p className="hero-subtitle">
          Advanced WiFi network monitoring with live device tracking,
          intrusion detection, and signal visualization — all in one
          unified dashboard.
        </p>

        {/* ── ANIMATION 1: Scroll-synced SVG path draw ─────── */}
        <PathAnimation />

        <a
          href="#signal-grid"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'linear-gradient(135deg, #6c63ff, #00d4ff)',
            color: '#fff',
            fontWeight: 600,
            fontSize: '0.9rem',
            padding: '0.75rem 2rem',
            borderRadius: '999px',
            textDecoration: 'none',
            boxShadow: '0 8px 28px rgba(108,99,255,0.4)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 14px 36px rgba(108,99,255,0.55)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = '';
            e.currentTarget.style.boxShadow = '0 8px 28px rgba(108,99,255,0.4)';
          }}
        >
          Explore Signal Map ↓
        </a>
      </section>

      <div className="section-divider" />

      {/* ── ANIMATION 2: 13×13 Staggered Dot Grid ───────────── */}
      <DotGrid />

      <div className="section-divider" />

      {/* ── Dashboard Data Section ────────────────────────────── */}
      <section id="devices" className="dashboard-section">
        <p className="section-label">Network Overview</p>
        <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
          Connected Devices
        </h2>
        <p className="section-sub" style={{ margin: '0 auto 2.5rem' }}>
          All devices currently active on your local WiFi network,
          updated every 5 seconds automatically.
        </p>

        {/* Alert Banner */}
        {alert && (
          <div className="alert-banner">
            <span>⚠</span>
            <span>{alert}</span>
          </div>
        )}

        {/* Stat Cards */}
        <div className="stats-grid">
          <StatCard
            icon="📡"
            label="Connected Devices"
            value={devices.length}
            badge="Live count"
            badgeClass="badge-accent"
            iconBg="rgba(108,99,255,0.18)"
          />
          <StatCard
            icon="🔒"
            label="Network Status"
            value="Secure"
            badge="No threats"
            badgeClass="badge-success"
            iconBg="rgba(0,229,160,0.14)"
          />
          <StatCard
            icon="🛰️"
            label="Monitoring"
            value="Active"
            badge="5s refresh"
            badgeClass="badge-info"
            iconBg="rgba(0,212,255,0.12)"
          />
        </div>

        {/* Device Table */}
        <div className="device-table-card reveal">
          <div className="table-header-row">
            <span className="table-title">Device Registry</span>
            <span className="table-count-badge">{devices.length} devices</span>
          </div>

          <table>
            <thead>
              <tr>
                <th>Status</th>
                <th>IP Address</th>
                <th>MAC Address</th>
                <th>Vendor</th>
              </tr>
            </thead>
            <tbody>
              {devices.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: 'var(--muted)' }}>
                    Scanning network…
                  </td>
                </tr>
              ) : (
                devices.map((device, i) => (
                  <tr key={i}>
                    <td><span className="online-dot" /></td>
                    <td><span className="ip-chip">{device.ip}</span></td>
                    <td><span className="mac-chip">{device.mac}</span></td>
                    <td><span className="vendor-chip">{device.vendor || '—'}</span></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        color: 'var(--muted)',
        fontSize: '0.8rem',
        borderTop: '1px solid var(--border)',
      }}>
        WiFiWatch · Network Intelligence Platform · {new Date().getFullYear()}
      </footer>
    </>
  );
}
