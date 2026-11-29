import { ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import { useLoading } from '@/shared/hooks/loading/useLoading';
import { firebaseAuthService } from '@/features/auth/services/firebase/FirebaseAuthService';
import { useRequestToast } from '@/shared/hooks/toast/useRequestToast';
import { useAuthService } from '@/features/auth/hooks/useAuthService';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const authLoading = useLoading();
  const { signOut } = useAuthService();
  const { success, error } = useRequestToast();

  const logoutUser = async (navigateTo?: () => Promise<void>) => {
    try {
      await signOut.mutateAsync();

      await firebaseAuthService.logoutFromFirebase();

      if (navigateTo) await navigateTo();

      success('Você deslogou da sua conta com sucesso.');
    } catch (err) {
      console.error('Erro ao fazer logout:', err);
      error('Erro inesperado ao fazer logout. Tente novamente');
    }
  };

  return (
    <AuthContext.Provider value={{ logoutUser, authLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
