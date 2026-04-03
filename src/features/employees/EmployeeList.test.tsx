import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import EmployeeList from './EmployeeList';
import { employeeService } from '../../services/employee.service';

// Mock the employee service
vi.mock('../../services/employee.service', () => ({
  employeeService: {
    getAll: vi.fn(),
    delete: vi.fn(),
  },
}));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <MemoryRouter>
      {children}
    </MemoryRouter>
  </QueryClientProvider>
);

describe('EmployeeList Component', () => {
  const mockEmployees = [
    {
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phone: '123456789',
      role: 'Developer',
      department: 'IT',
      status: 'active',
      hireDate: '2023-01-01',
    },
    {
      id: '2',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      phone: '987654321',
      role: 'Manager',
      department: 'HR',
      status: 'on-leave',
      hireDate: '2022-05-15',
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
  });

  it('renders loading state initially', () => {
    (employeeService.getAll as any).mockReturnValue(new Promise(() => {})); // Never resolves
    render(<EmployeeList />, { wrapper });
    
    expect(screen.getAllByRole('row').length).toBeGreaterThan(0); // Skeleton rows
  });

  it('renders employee list when data is fetched', async () => {
    (employeeService.getAll as any).mockResolvedValue(mockEmployees);
    render(<EmployeeList />, { wrapper });

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    });
    
    expect(screen.getByText('Developer')).toBeInTheDocument();
    expect(screen.getByText('Manager')).toBeInTheDocument();
  });

  it('filters employees based on search input', async () => {
    (employeeService.getAll as any).mockResolvedValue(mockEmployees);
    render(<EmployeeList />, { wrapper });

    await waitFor(() => expect(screen.getByText('John Doe')).toBeInTheDocument());

    const searchInput = screen.getByPlaceholderText(/Search by name/i);
    fireEvent.change(searchInput, { target: { value: 'Jane' } });

    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
  });

  it('calls delete service when delete button is clicked and confirmed', async () => {
    (employeeService.getAll as any).mockResolvedValue(mockEmployees);
    (employeeService.delete as any).mockResolvedValue({});
    
    // Mock window.confirm
    const confirmSpy = vi.spyOn(window, 'confirm').mockImplementation(() => true);
    
    render(<EmployeeList />, { wrapper });

    await waitFor(() => expect(screen.getByText('John Doe')).toBeInTheDocument());

    const deleteButtons = screen.getAllByTitle('Delete');
    fireEvent.click(deleteButtons[0]);

    expect(confirmSpy).toHaveBeenCalled();
    expect(employeeService.delete).toHaveBeenCalledWith('1');
  });

  it('shows empty state when no employees match search', async () => {
    (employeeService.getAll as any).mockResolvedValue(mockEmployees);
    render(<EmployeeList />, { wrapper });

    await waitFor(() => expect(screen.getByText('John Doe')).toBeInTheDocument());

    const searchInput = screen.getByPlaceholderText(/Search by name/i);
    fireEvent.change(searchInput, { target: { value: 'Nonexistent' } });

    expect(screen.getByText('No employees found in this criteria.')).toBeInTheDocument();
  });
});
