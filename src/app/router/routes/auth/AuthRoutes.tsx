import { lazy } from "react";
import { RouteObject, Navigate, Outlet } from "react-router-dom";
import AuthPaths from "@/features/auth/constants/paths/authPaths";
import ProtectedAuthRoute from "../protected/ProtectedAuthRoute";

const SignInPage = lazy(() => import("@/features/auth/pages/SignInPage"));
import("@/features/auth/pages/SignInPage"); // preload
const SignUpPage = lazy(() => import("@/features/auth/pages/SignUpPage"));
const VerifyAccountPage = lazy(
  () => import("@/features/auth/pages/VerifyAccountPage"),
);
const AccountVerifiedPage = lazy(
  () => import("@/features/auth/pages/AccountVerifiedPage"),
);
const ForgotPasswordPage = lazy(
  () => import("@/features/auth/pages/ForgotPasswordPage"),
);
const ResetPasswordPage = lazy(
  () => import("@/features/auth/pages/ResetPasswordPage/ResetPasswordPage"),
);
const RedirectProviderPage = lazy(
  () => import("@/features/auth/pages/RedirectProviderPage"),
);

export const useAuthRoutes = (): RouteObject[] => {
  return [
    // Redirecionamento da raiz para /entrar
    {
      path: "/",
      element: <Navigate to={AuthPaths.SIGNIN} replace />,
    },

    // Rotas protegidas por cargo
    {
      element: (
        <ProtectedAuthRoute>
          <Outlet />
        </ProtectedAuthRoute>
      ),
      children: [
        {
          path: AuthPaths.SIGNIN,
          element: <SignInPage />,
        },
        {
          path: AuthPaths.SIGNUP,
          element: <SignUpPage />,
        },
      ],
    },

    // Rotas que não precisam de cargo
    {
      path: AuthPaths.FORGOT_PASSWORD,
      element: <ForgotPasswordPage />,
    },
    {
      path: AuthPaths.RESET_PASSWORD,
      element: <ResetPasswordPage />,
    },
    {
      path: AuthPaths.VERIFY_ACCOUNT,
      element: <VerifyAccountPage />,
    },
    {
      path: AuthPaths.VERIFY_ACCOUNT_SUCCESS,
      element: <AccountVerifiedPage />,
    },
    {
      path: AuthPaths.REDIRECT_PROVIDER,
      element: <RedirectProviderPage />,
    },
  ];
};
