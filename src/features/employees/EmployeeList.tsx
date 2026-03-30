import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2, Mail, Phone, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { employeeService } from '../../services/employee.service.ts';
import { StatusColors } from '../../types/index.ts';

const EmployeeList: React.FC = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Queries
  const { data: employees, isLoading, isError } = useQuery({
    queryKey: ['employees'],
    queryFn: employeeService.getAll,
  });

  // Mutations
  const deleteMutation = useMutation({
    mutationFn: (id: string) => employeeService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    },
  });

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      deleteMutation.mutate(id);
    }
  };

  // Filter and Paginate
  const { paginatedEmployees, totalPages, totalItems } = useMemo(() => {
    const filtered = employees?.filter(emp => 
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    const pages = Math.ceil(filtered.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    
    return {
      paginatedEmployees: filtered.slice(start, start + itemsPerPage),
      totalPages: pages || 1,
      totalItems: filtered.length
    };
  }, [employees, searchTerm, currentPage, itemsPerPage]);

  // Reset page when search or items per page changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);

  if (isError) return <div>Error loading employees...</div>;

  return (
    <div className="employee-list-page animate-fade-in">
      <header className="page-header">
        <div>
          <h1>Employee Management</h1>
          <p>Total {employees?.length || 0} employees registered in the system.</p>
        </div>
        <Link to="/employees/new" className="primary-btn flex items-center gap-2">
          <Plus size={18} />
          <span>Add Employee</span>
        </Link>
      </header>

      <div className="table-controls">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search by name, email or role..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="filter-btn">
          <Filter size={18} />
          <span>Filters</span>
        </button>
      </div>

      <div className="table-container shadow-sm">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Role & Department</th>
              <th>Status</th>
              <th>Contact</th>
              <th>Hire Date</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array(5).fill(0).map((_, i) => (
                <tr key={i} className="skeleton-row">
                  <td colSpan={6}><div className="skeleton-line"></div></td>
                </tr>
              ))
            ) : paginatedEmployees.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-state">No employees found in this criteria.</td>
              </tr>
            ) : (
              paginatedEmployees.map((emp) => (
                <tr key={emp.id} className="employee-row">
                  <td>
                    <div className="name-cell">
                      <div className="avatar-placeholder">
                        {emp.firstName[0]}{emp.lastName[0]}
                      </div>
                      <div className="name-details">
                        <p className="full-name">{emp.firstName} {emp.lastName}</p>
                        <p className="emp-id">#E72-0{emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="role-cell">
                      <p className="role-text">{emp.role}</p>
                      <p className="dept-text">{emp.department}</p>
                    </div>
                  </td>
                  <td>
                    <span className="status-badge" style={{ backgroundColor: StatusColors[emp.status].bg, color: StatusColors[emp.status].text }}>
                      {emp.status}
                    </span>
                  </td>
                  <td>
                    <div className="contact-cell">
                      <div className="contact-item"><Mail size={14} /> {emp.email}</div>
                      <div className="contact-item"><Phone size={14} /> {emp.phone}</div>
                    </div>
                  </td>
                  <td>{emp.hireDate}</td>
                  <td>
                    <div className="actions-cell">
                      <Link to={`/employees/edit/${emp.id}`} className="action-btn edit" title="Edit">
                        <Edit2 size={16} />
                      </Link>
                      <button onClick={() => handleDelete(emp.id)} className="action-btn delete" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination UI */}
        <div className="pagination-container">
          <div className="pagination-left">
            <div className="pagination-info">
              Showing <span>{paginatedEmployees.length}</span> of <span>{totalItems}</span> results
            </div>
            <div className="page-size-selector">
              <select 
                value={itemsPerPage} 
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
              >
                <option value={5}>5 per page</option>
                <option value={10}>10 per page</option>
                <option value={20}>20 per page</option>
                <option value={50}>50 per page</option>
              </select>
            </div>
          </div>

          <div className="pagination-controls">
            <button 
              className="page-btn" 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={18} />
            </button>
            
            {Array.from({ length: totalPages }).map((_, i) => (
              <button 
                key={i} 
                className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button 
              className="page-btn" 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .employee-list-page { display: flex; flex-direction: column; gap: 24px; }
        .page-header { display: flex; justify-content: space-between; align-items: flex-start; }
        .page-header h1 { font-size: 1.5rem; margin-bottom: 4px; }
        .page-header p { color: var(--text-secondary); }

        .table-controls { display: flex; gap: 16px; }
        .search-box { flex: 1; display: flex; align-items: center; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 0 16px; }
        .search-box input { width: 100%; border: none; padding: 12px; outline: none; font-size: 0.95rem; background: transparent; }
        .search-box .search-icon { color: var(--text-secondary); }

        .filter-btn { display: flex; align-items: center; gap: 8px; background: var(--surface); border: 1px solid var(--border); padding: 10px 16px; border-radius: var(--radius); color: var(--text-primary); font-weight: 500; }

        .table-container { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }
        .employee-table { width: 100%; border-collapse: collapse; font-size: 0.925rem; }
        .employee-table th { text-align: left; padding: 16px 24px; background: #f8fafc; border-bottom: 1px solid var(--border); color: var(--text-secondary); font-weight: 600; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.05em; }
        .employee-table td { padding: 16px 24px; border-bottom: 1px solid var(--border); vertical-align: middle; }
        .employee-row:hover { background: #f8fafc; }

        .name-cell { display: flex; align-items: center; gap: 12px; }
        .avatar-placeholder { width: 36px; height: 36px; background: #e2e8f0; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.75rem; color: var(--primary); }
        .full-name { font-weight: 600; color: var(--text-primary); }
        .emp-id { font-size: 0.75rem; color: var(--text-secondary); }

        .role-text { font-weight: 500; color: var(--text-primary); }
        .dept-text { font-size: 0.8rem; color: var(--text-secondary); }

        .status-badge { padding: 4px 10px; border-radius: 99px; font-size: 0.75rem; font-weight: 600; text-transform: capitalize; }
        .contact-cell { display: flex; flex-direction: column; gap: 4px; font-size: 0.8rem; color: var(--text-secondary); }
        .contact-item { display: flex; align-items: center; gap: 6px; }

        .actions-cell { display: flex; justify-content: flex-end; gap: 8px; }
        .action-btn { width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: var(--text-secondary); transition: all 0.2s; }
        .action-btn:hover { background: #f1f5f9; }
        .action-btn.edit:hover { color: var(--primary); background: #eff6ff; }
        .action-btn.delete:hover { color: var(--danger); background: #fef2f2; }

        .pagination-container { display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; border-top: 1px solid var(--border); background: var(--surface); }
        .pagination-left { display: flex; align-items: center; gap: 20px; }
        .pagination-info { font-size: 0.875rem; color: var(--text-secondary); }
        .pagination-info span { font-weight: 600; color: var(--text-primary); }
        
        .page-size-selector select { padding: 6px 10px; border-radius: 6px; border: 1px solid var(--border); font-size: 0.8125rem; color: var(--text-primary); outline: none; background: white; }
        
        .pagination-controls { display: flex; gap: 6px; }
        .page-btn { min-width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border); border-radius: 8px; background: white; font-size: 0.875rem; font-weight: 500; color: var(--text-primary); transition: all 0.2s; }
        .page-btn:hover:not(:disabled) { border-color: var(--primary); color: var(--primary); }
        .page-btn.active { background: var(--primary); color: white; border-color: var(--primary); }
        .page-btn:disabled { color: #cbd5e1; cursor: not-allowed; }

        .skeleton-line { height: 48px; background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%); background-size: 200% 100%; border-radius: 6px; animation: shine 1.5s infinite; }
        @keyframes shine { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .empty-state { text-align: center; padding: 60px !important; color: var(--text-secondary); font-style: italic; }
        .text-right { text-align: right !important; } .flex { display: flex; } .items-center { align-items: center; } .gap-2 { gap: 8px; }
      `}</style>
    </div>
  );
};

export default EmployeeList;
