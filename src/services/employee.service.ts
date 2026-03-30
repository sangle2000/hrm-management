import type { Employee } from '../types/index.ts';
import { sleep, SLEEP_MS } from './api.ts';
import { mockEmployees } from '../data/mockEmployees.ts';

// Initial state from mock data
let employees: Employee[] = [...mockEmployees];

export const employeeService = {
  getAll: async (): Promise<Employee[]> => {
    await sleep(SLEEP_MS);
    return [...employees];
  },

  getById: async (id: string): Promise<Employee | undefined> => {
    await sleep(SLEEP_MS);
    return employees.find(e => e.id === id);
  },

  create: async (data: Omit<Employee, 'id'>): Promise<Employee> => {
    await sleep(SLEEP_MS);
    const newEmployee = { ...data, id: Math.random().toString(36).substr(2, 9) };
    employees = [newEmployee, ...employees];
    return newEmployee;
  },

  update: async (id: string, data: Partial<Employee>): Promise<Employee> => {
    await sleep(SLEEP_MS);
    employees = employees.map(e => e.id === id ? { ...e, ...data } : e);
    const updated = employees.find(e => e.id === id);
    if (!updated) throw new Error('Employee not found');
    return updated;
  },

  delete: async (id: string): Promise<void> => {
    await sleep(SLEEP_MS);
    employees = employees.filter(e => e.id !== id);
  }
};
