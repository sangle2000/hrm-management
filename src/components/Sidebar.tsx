import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, LogOut, Briefcase } from 'lucide-react';
import { useAuthStore } from '../store/auth.store.ts';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuthStore();

  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/', end: true },
    { icon: <Users size={20} />, label: 'Employees', path: '/employees', end: true },
    { icon: <UserPlus size={20} />, label: 'Add Employee', path: '/employees/new' },
    { icon: <Briefcase size={20} />, label: 'Departments', path: '/departments' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">PT</div>
        <h1>PTIT HRM</h1>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink 
                to={item.path} 
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <img src={user?.avatar} alt={user?.name} className="user-avatar" />
          <div className="user-details">
            <p className="user-name">{user?.name}</p>
            <p className="user-role">{user?.role.toUpperCase()}</p>
          </div>
        </div>
        <button onClick={logout} className="logout-btn">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

      <style>{`
        .sidebar {
          width: var(--sidebar-width);
          height: 100vh;
          background: var(--surface);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          position: fixed;
          left: 0;
          top: 0;
        }

        .sidebar-logo {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid var(--border);
        }

        .logo-icon {
          background: var(--primary);
          color: white;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          font-weight: bold;
        }

        .sidebar-logo h1 {
          font-size: 1.25rem;
          color: var(--text-primary);
          font-weight: 700;
        }

        .sidebar-nav {
          flex: 1;
          padding: 20px 12px;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          color: var(--text-secondary);
          border-radius: var(--radius);
          transition: all 0.2s;
          margin-bottom: 4px;
        }

        .nav-link:hover {
          background: #f1f5f9;
          color: var(--primary);
        }

        .nav-link.active {
          background: #eff6ff;
          color: var(--primary);
          font-weight: 600;
        }

        .sidebar-footer {
          padding: 20px;
          border-top: 1px solid var(--border);
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
        }

        .user-details .user-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .user-details .user-role {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          color: var(--danger);
          border-radius: var(--radius);
          border: 1px solid transparent;
          transition: all 0.2s;
        }

        .logout-btn:hover {
          background: #fef2f2;
          border-color: #fee2e2;
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
