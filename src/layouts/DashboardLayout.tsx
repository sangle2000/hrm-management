import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const DashboardLayout: React.FC = () => {
  return (
    <div className="layout-container">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <h2>Welcome back, Admin!</h2>
            <p>Here's what's happening in your organization today.</p>
          </div>
          <div className="topbar-right">
            <button className="primary-btn">
              Download Report
            </button>
          </div>
        </header>
        <div className="content-container">
          <Outlet />
        </div>
      </main>

      <style>{`
        .layout-container {
          display: flex;
          min-height: 100vh;
        }

        .main-content {
          margin-left: var(--sidebar-width);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .topbar {
          height: var(--header-height);
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .topbar-left h2 {
          font-size: 1.1rem;
          color: var(--text-primary);
          font-weight: 600;
        }

        .topbar-left p {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .primary-btn {
          background: var(--primary);
          color: white;
          padding: 10px 20px;
          border-radius: var(--radius);
          font-weight: 600;
          font-size: 0.875rem;
          transition: background 0.2s;
        }

        .primary-btn:hover {
          background: var(--primary-hover);
        }

        .content-container {
          padding: 32px;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }

        @media (max-width: 768px) {
          .main-content {
            margin-left: 0;
          }
          .sidebar {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
