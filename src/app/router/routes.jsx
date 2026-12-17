import { Navigate } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import ExpensesPage from '../pages/ExpensesPage'
import IncomePage from '../pages/IncomePage'
import { ReportsPage } from '../../pages/reports'
import LoginLayout from '../layouts/LoginLayout'
import { AuthPage } from '../../pages/auth'
import { ProtectedRoute } from './ProtectedRoute'
import { PublicRoute } from './PublicRoute'

const routes = [
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="/expenses" replace /> },
          { path: 'expenses', element: <ExpensesPage /> },
          { path: 'income', element: <IncomePage /> },
          { path: 'reports', element: <ReportsPage /> },
        ],
      },
    ],
  },
  {
    element: <PublicRoute />,
    children: [
      {
        path: '/login',
        element: <LoginLayout />,
        children: [
          { index: true, element: <AuthPage /> },
        ],
      },
    ],
  },
]

export default routes
