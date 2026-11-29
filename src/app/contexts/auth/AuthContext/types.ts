import { LoadingStructure } from "@/shared/types/loading/loading.types";

export interface AuthContextType {
  logoutUser: (navigateTo?: () => Promise<void>) => Promise<void>;
  authLoading: LoadingStructure;
}