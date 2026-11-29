import { JSX, useEffect } from "react";
import { useProtectedAuthRouteHandler } from "@/features/auth/hooks/useProtectedAuthRouteHandler";
import SessionLoader from "@/shared/components/loader/SessionLoader";
import { consumeReturnUrl } from "@/features/auth/helpers/returnUrl";

const ProtectedAuthRoute = ({ children }: { children: JSX.Element }) => {

  const {
    shouldRedirect,
    isChecking,
    fullRedirectUrl,
    authAuthorized,
  } = useProtectedAuthRouteHandler();

  useEffect(() => {
    if (!isChecking && shouldRedirect) {
      window.location.href = consumeReturnUrl() ?? fullRedirectUrl;
    }
  }, [shouldRedirect, isChecking, fullRedirectUrl]);

  if (isChecking || !authAuthorized) {
    return <SessionLoader showMessage={false} />;
  }

  return children;
};

export default ProtectedAuthRoute;