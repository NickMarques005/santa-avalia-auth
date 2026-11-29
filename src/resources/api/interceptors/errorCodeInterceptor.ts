import { ErrorCode } from "@/shared/types/api/errorCode.types";
import { authSession } from "../helper/authSessionClient";

export const handleApiErrorCodeInterceptor = (code: ErrorCode) => {
  switch (code) {
    case "SESSION_EXPIRED":
      authSession.handleSessionExpired();
      break;
    case "UNAUTHORIZED_ROLE":
      console.warn("Acesso negado devido ao papel do usuário");
      break;
    default:
      break;
  }
};
