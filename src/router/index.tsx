import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { ProtectedRoute } from './ProtectedRoute';
import { AppLayout } from '../components/Layout/AppLayout';
import { LoadingScreen } from '../components/LoadingScreen';

const Auth = lazy(() => import('../pages/Auth').then(m => ({ default: m.Auth })));
const Dashboard = lazy(() => import('../pages/Dashboard').then(m => ({ default: m.Dashboard })));
const Expenses = lazy(() => import('../pages/Expenses').then(m => ({ default: m.Expenses })));
const Investments = lazy(() => import('../pages/Investments').then(m => ({ default: m.Investments })));
const Reserve = lazy(() => import('../pages/Reserve').then(m => ({ default: m.Reserve })));
const History = lazy(() => import('../pages/History').then(m => ({ default: m.History })));

const SuspenseWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <SuspenseWrapper>
        <Auth />
      </SuspenseWrapper>
    ),
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: (
          <SuspenseWrapper>
            <Dashboard />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'lancamentos',
        element: (
          <SuspenseWrapper>
            <Expenses />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'investimentos',
        element: (
          <SuspenseWrapper>
            <Investments />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'reserva',
        element: (
          <SuspenseWrapper>
            <Reserve />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'historico',
        element: (
          <SuspenseWrapper>
            <History />
          </SuspenseWrapper>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
]);
