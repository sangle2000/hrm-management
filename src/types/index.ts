export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: 'active' | 'on-leave' | 'terminated';
  hireDate: string;
}

export interface Department {
  id: string;
  name: string;
  managerId: string;
  employeeCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'hr';
  avatar?: string;
}

export type StatusColor = {
  bg: string;
  text: string;
}

export const StatusColors: Record<Employee['status'], StatusColor> = {
  active: { bg: '#dcfce7', text: '#166534' },
  'on-leave': { bg: '#fef9c3', text: '#854d0e' },
  terminated: { bg: '#fee2e2', text: '#991b1b' },
};
