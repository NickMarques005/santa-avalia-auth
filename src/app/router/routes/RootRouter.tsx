import { createBrowserRouter, Navigate } from 'react-router-dom';
import ErrorRoutes from './error/ErrorRoutes';
import { useAuthRoutes } from './auth/AuthRoutes';
import RootLayout from './root';
import AuthPaths from '@/features/auth/constants/paths/authPaths';
import NotFoundErrorPage from '@/features/error/pages/NotFoundPage';
import GenericErrorPage from '@/features/error/pages/GenericErrorPage';

export const useRootRouter = () => {
  const authRoutes = useAuthRoutes();
  const errorRoutes = ErrorRoutes;

  return createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <GenericErrorPage />,
      children: [
        {
          index: true,
          element: <Navigate to={AuthPaths.SIGNIN} replace />,
        },
        ...authRoutes,
        ...errorRoutes,
        {
          path: "*",
          element: <NotFoundErrorPage />, // Rota para caminhos inexistentes
        },
      ],
    },
  ]);
};