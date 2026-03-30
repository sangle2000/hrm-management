import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Users, UserCheck, UserMinus, Briefcase, TrendingUp, Clock, ChevronRight } from 'lucide-react';
import { employeeService } from '../services/employee.service.ts';

const Dashboard: React.FC = () => {
  const { data: employees, isLoading } = useQuery({
    queryKey: ['employees'],
    queryFn: employeeService.getAll,
  });

  // Calculate dynamic stats
  const totalEmployees = employees?.length || 0;
  const activeEmployees = employees?.filter(e => e.status === 'active').length || 0;
  const onLeaveEmployees = employees?.filter(e => e.status === 'on-leave').length || 0;
  
  const departments = Array.from(new Set(employees?.map(e => e.department) || []));
  const deptCount = departments.length;

  // Distribution data for chart
  const deptDistribution = departments.map(dept => ({
    name: dept,
    count: employees?.filter(e => e.department === dept).length || 0,
    percentage: totalEmployees > 0 
      ? ((employees?.filter(e => e.department === dept).length || 0) / totalEmployees) * 100 
      : 0
  })).sort((a, b) => b.count - a.count).slice(0, 6);

  const stats = [
    { title: 'Total Employees', value: totalEmployees, icon: <Users size={24} />, color: '#2563eb', trend: '+4.5%' },
    { title: 'Active', value: activeEmployees, icon: <UserCheck size={24} />, color: '#10b981', trend: '+2.1%' },
    { title: 'On Leave', value: onLeaveEmployees, icon: <UserMinus size={24} />, color: '#f59e0b', trend: '-1.4%' },
    { title: 'Departments', value: deptCount, icon: <Briefcase size={24} />, color: '#8b5cf6', trend: '0%' },
  ];

  if (isLoading) return <div className="loading-state">Syncing HR Database...</div>;

  return (
    <div className="dashboard-page animate-fade-in">
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <p className="stat-title">{stat.title}</p>
              <h3 className="stat-value">{stat.value}</h3>
            </div>
            <div className="stat-trend" style={{ color: stat.trend.startsWith('+') ? '#10b981' : '#ef4444' }}>
              <TrendingUp size={16} />
              <span>{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-charts">
        <div className="chart-card premium-chart">
          <div className="card-header">
            <div>
              <h3>Employee Distribution</h3>
              <p className="text-secondary small">Headcount by Department</p>
            </div>
            <button className="text-btn">View All</button>
          </div>
          
          <div className="distribution-list">
            {deptDistribution.map((dept, i) => (
              <div key={i} className="distribution-item">
                <div className="dist-header">
                  <span className="dist-name">{dept.name}</span>
                  <span className="dist-value">{dept.count} <span className="text-muted">({Math.round(dept.percentage)}%)</span></span>
                </div>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ 
                      width: `${dept.percentage}%`, 
                      backgroundColor: ['#2563eb', '#8b5cf6', '#10b981', '#f59e0b', '#06b6d4', '#f43f5e'][i % 6] 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card recent-activity">
          <div className="card-header">
            <h3>Recent New Hires</h3>
            <Clock size={18} className="text-secondary" />
          </div>
          <ul className="activity-list">
            {employees?.slice(0, 4).map((emp, i) => (
              <li key={emp.id} className="activity-item">
                <div className="avatar-small">
                  {emp.firstName[0]}{emp.lastName[0]}
                </div>
                <div className="activity-details">
                  <p className="activity-text"><strong>{emp.firstName} {emp.lastName}</strong></p>
                  <p className="activity-sub">{emp.role} • {emp.department}</p>
                </div>
                <ChevronRight size={16} className="text-muted" />
              </li>
            ))}
          </ul>
          <button className="secondary-btn w-full mt-4">Browse Directory</button>
        </div>
      </div>

      <style>{`
        .dashboard-page {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .loading-state {
          padding: 60px;
          text-align: center;
          color: var(--text-secondary);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
        }

        .stat-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          position: relative;
        }

        .stat-icon {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .stat-title {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .stat-trend {
          position: absolute;
          top: 16px;
          right: 16px;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .dashboard-charts {
          display: grid;
          grid-template-columns: 1.8fr 1.2fr;
          gap: 24px;
        }

        .chart-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 24px;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 28px;
        }

        .card-header h3 {
          font-size: 1.125rem;
          margin-bottom: 4px;
        }

        .small { font-size: 0.8125rem; }
        .text-muted { color: #94a3b8; }
        .text-btn { color: var(--primary); font-size: 0.8125rem; font-weight: 600; }

        .distribution-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .distribution-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .dist-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
        }

        .dist-name {
          font-weight: 500;
          color: var(--text-primary);
        }

        .dist-value {
          font-weight: 600;
          color: var(--text-primary);
        }

        .progress-bar-bg {
          height: 8px;
          background: #f1f5f9;
          border-radius: 99px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          border-radius: 99px;
          transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .activity-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 0;
        }

        .avatar-small {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #eff6ff;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .activity-details {
          flex: 1;
        }

        .activity-text {
          font-size: 0.875rem;
          color: var(--text-primary);
        }

        .activity-sub {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .secondary-btn {
          padding: 10px;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          font-weight: 600;
          font-size: 0.8125rem;
          color: var(--text-primary);
        }

        .secondary-btn:hover { background: #f8fafc; }
        .w-full { width: 100%; }
        .mt-4 { margin-top: 16px; }

        @media (max-width: 1024px) {
          .dashboard-charts {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
