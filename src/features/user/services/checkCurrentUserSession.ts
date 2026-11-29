import { useRequestQuery } from '@/resources/api/useRequestQuery';
import { USER_ENDPOINTS } from "@/features/user/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";

export const useCheckCurrentUserSession = () => {
  return useRequestQuery<Response<null>>(
    ['auth', 'session', 'check'],
    {
      endpoint: USER_ENDPOINTS.CHECK_CURRENT_SESSION,
      method: 'GET',
    },
    {
      enabled: false,
      retry: false,
      refetchOnWindowFocus: false,
    }
  );
};