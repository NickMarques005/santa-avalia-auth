import { Response } from '@/shared/types/api/response.types';
import { useRequestMutation } from '@/resources/api/useRequestMutation';
import { AUTH_ENDPOINTS } from '@/features/auth/constants/url/server/endpoints';
import { VerifyAccountPayload } from '@/features/auth/types/verifyAccount.types';

export function useVerifyAccountWithPassword() {
  return useRequestMutation<Response<null>, VerifyAccountPayload>({
    requestConfig: ({ token, password }) => ({
      endpoint: AUTH_ENDPOINTS.VERIFY_ACCOUNT,
      method: 'POST',
      data: { token, password },
    }),
  });
}