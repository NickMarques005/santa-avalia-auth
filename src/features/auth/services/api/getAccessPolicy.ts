import { useRequestQuery } from '@/resources/api/useRequestQuery';
import { AUTH_ENDPOINTS } from '@/features/auth/constants/url/server/endpoints';
import { Response } from '@/shared/types/api/response.types';
import { UserRole } from '@/shared/types/auth/userRole.types';

type Role = NonNullable<UserRole>;

/** Regras de acesso públicas: valem só para e-mails fora de `domains`. */
export interface PublicAccessPolicy {
  domains: string[];
  signUpRequired: Role[];
  signInRequired: Role[];
}

export const useGetAccessPolicy = () =>
  useRequestQuery<Response<PublicAccessPolicy>>(
    ['auth', 'access-policy'],
    { endpoint: AUTH_ENDPOINTS.ACCESS_POLICY, method: 'GET' },
    { staleTime: 1000 * 60 * 5, refetchOnWindowFocus: false },
  );

/** "exige e-mail @unisanta.br" quando o cargo exige e-mail institucional nessa ação; senão `null`. */
export const useInstitutionalEmailHint = (action: 'signUp' | 'signIn', role: UserRole): string | null => {
  const policy = useGetAccessPolicy().data?.data;
  if (!policy || !role) return null;
  const required = action === 'signUp' ? policy.signUpRequired : policy.signInRequired;
  if (!required.includes(role)) return null;
  return `exige e-mail ${policy.domains.map((d) => `@${d}`).join(' ou ')}`;
};
