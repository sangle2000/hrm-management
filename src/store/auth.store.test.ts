import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from './auth.store';
import type { User } from '../types';

describe('useAuthStore', () => {
  beforeEach(() => {
    // Reset Zustand state before each test
    const { logout } = useAuthStore.getState();
    logout();
  });

  it('should have a default state with Rikkei admin', () => {
    const { user, isAuthenticated } = useAuthStore.getState();
    expect(user?.name).toBe('Admin Rikkei');
    expect(isAuthenticated).toBe(true);
  });

  it('should log in a user correctly', () => {
    const mockUser: User = {
      id: 'USR_001',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin',
    };

    const { login } = useAuthStore.getState();
    login(mockUser);

    const { user, isAuthenticated } = useAuthStore.getState();
    expect(user).toEqual(mockUser);
    expect(isAuthenticated).toBe(true);
  });

  it('should log out correctly', () => {
    const mockUser: User = {
      id: 'USR_001',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin',
    };

    const { login, logout } = useAuthStore.getState();
    login(mockUser);
    logout();

    const { user, isAuthenticated } = useAuthStore.getState();
    expect(user).toBeNull();
    expect(isAuthenticated).toBe(false);
  });
});
