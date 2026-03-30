import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout.tsx';
import { useAuthStore } from './store/auth.store.ts';

// Lazy loading for features
import React, { Suspense } from 'react';

const Dashboard = React.lazy(() => import('./pages/Dashboard.tsx'));
const EmployeeList = React.lazy(() => import('./features/employees/EmployeeList.tsx'));
const EmployeeForm = React.lazy(() => import('./features/employees/EmployeeForm.tsx'));

const LoadingFallback = () => (
  <div className="loading-screen">
    <div className="spinner"></div>
    <style>{`
      .loading-screen {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        width: 100%;
        background: var(--background);
      }
      .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid var(--border);
        border-top: 4px solid var(--primary);
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Protected Routes */}
          <Route element={isAuthenticated ? <DashboardLayout /> : <Navigate to="/login" />}>
            <Route index element={<Dashboard />} />
            <Route path="employees">
              <Route index element={<EmployeeList />} />
              <Route path="new" element={<EmployeeForm />} />
              <Route path="edit/:id" element={<EmployeeForm />} />
            </Route>
            <Route path="departments" element={<div>Coming Soon...</div>} />
          </Route>

          {/* Public Routes */}
          <Route path="/login" element={<div>Login Page (Mocked)</div>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
