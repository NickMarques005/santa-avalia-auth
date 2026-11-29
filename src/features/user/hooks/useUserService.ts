import { useCheckCurrentUserSession } from "@/features/user/services/checkCurrentUserSession";

export const useUserService = () => {
  const checkCurrentUserSession = useCheckCurrentUserSession();

  return {
    checkCurrentUserSession
  };
};