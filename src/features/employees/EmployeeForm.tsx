import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';
import { employeeService } from '../../services/employee.service.ts';

const schema = yup.object({
  firstName: yup.string().required('First name is required').min(2, 'Min 2 characters'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().matches(/^[0-9+]+$/, 'Invalid phone number').required('Phone is required'),
  role: yup.string().required('Role is required'),
  department: yup.string().required('Department is required'),
  status: yup.string().oneOf(['active', 'on-leave', 'terminated']).required('Status is required'),
  hireDate: yup.string().required('Hire date is required'),
}).required();

type FormData = yup.InferType<typeof schema>;

const EmployeeForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      status: 'active',
      hireDate: new Date().toISOString().split('T')[0]
    }
  });

  // Fetch employee if editing
  const { data: employeeData, isLoading: isFetching } = useQuery({
    queryKey: ['employee', id],
    queryFn: () => employeeService.getById(id!),
    enabled: isEdit,
  });

  useEffect(() => {
    if (employeeData) {
      reset({
        firstName: employeeData.firstName,
        lastName: employeeData.lastName,
        email: employeeData.email,
        phone: employeeData.phone,
        role: employeeData.role,
        department: employeeData.department,
        status: employeeData.status,
        hireDate: employeeData.hireDate
      });
    }
  }, [employeeData, reset]);

  // Mutations
  const mutation = useMutation({
    mutationFn: (data: FormData) => isEdit 
      ? employeeService.update(id!, data as any) 
      : employeeService.create(data as any),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      navigate('/employees');
    }
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
  };

  if (isEdit && isFetching) return <div>Loading...</div>;

  return (
    <div className="employee-form-page animate-fade-in">
      <header className="form-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>
        <h1>{isEdit ? 'Edit Employee' : 'Add New Employee'}</h1>
      </header>

      <div className="form-card">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-grid">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" {...register('firstName')} className={errors.firstName ? 'error' : ''} />
              {errors.firstName && <span className="error-msg"><AlertCircle size={14}/> {errors.firstName.message}</span>}
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input type="text" {...register('lastName')} className={errors.lastName ? 'error' : ''} />
              {errors.lastName && <span className="error-msg"><AlertCircle size={14}/> {errors.lastName.message}</span>}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" {...register('email')} className={errors.email ? 'error' : ''} />
              {errors.email && <span className="error-msg"><AlertCircle size={14}/> {errors.email.message}</span>}
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" {...register('phone')} className={errors.phone ? 'error' : ''} />
              {errors.phone && <span className="error-msg"><AlertCircle size={14}/> {errors.phone.message}</span>}
            </div>

            <div className="form-group">
              <label>Job Role</label>
              <input type="text" {...register('role')} className={errors.role ? 'error' : ''} placeholder="e.g. Software Engineer" />
              {errors.role && <span className="error-msg"><AlertCircle size={14}/> {errors.role.message}</span>}
            </div>

            <div className="form-group">
              <label>Department</label>
              <select {...register('department')} className={errors.department ? 'error' : ''}>
                <option value="">Select Department</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Product">Product</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
              </select>
              {errors.department && <span className="error-msg"><AlertCircle size={14}/> {errors.department.message}</span>}
            </div>

            <div className="form-group">
              <label>Status</label>
              <select {...register('status')} className={errors.status ? 'error' : ''}>
                <option value="active">Active</option>
                <option value="on-leave">On Leave</option>
                <option value="terminated">Terminated</option>
              </select>
              {errors.status && <span className="error-msg"><AlertCircle size={14}/> {errors.status.message}</span>}
            </div>

            <div className="form-group">
              <label>Hire Date</label>
              <input type="date" {...register('hireDate')} className={errors.hireDate ? 'error' : ''} />
              {errors.hireDate && <span className="error-msg"><AlertCircle size={14}/> {errors.hireDate.message}</span>}
            </div>
          </div>

          <div className="form-footer">
            <button type="button" onClick={() => navigate('/employees')} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="submit-btn primary-btn flex items-center justify-center gap-2">
              <Save size={18} />
              <span>{isSubmitting ? 'Saving...' : 'Save Employee'}</span>
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .employee-form-page {
          max-width: 900px;
          margin: 0 auto;
        }

        .form-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .back-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-secondary);
          font-weight: 500;
          font-size: 0.875rem;
          padding: 8px 12px;
          border-radius: var(--radius);
        }

        .back-btn:hover {
          color: var(--primary);
          background: #f1f5f9;
        }

        .form-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 32px;
          box-shadow: var(--shadow);
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .form-group input, 
        .form-group select {
          padding: 10px 14px;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          font-size: 0.95rem;
          outline: none;
          transition: all 0.2s;
        }

        .form-group input:focus, 
        .form-group select:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .form-group input.error, 
        .form-group select.error {
          border-color: var(--danger);
        }

        .error-msg {
          color: var(--danger);
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .form-footer {
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: flex-end;
          gap: 16px;
        }

        .cancel-btn {
          padding: 10px 24px;
          border-radius: var(--radius);
          font-weight: 600;
          color: var(--text-secondary);
          transition: background 0.2s;
        }

        .cancel-btn:hover {
          background: #f1f5f9;
        }

        @media (max-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default EmployeeForm;
