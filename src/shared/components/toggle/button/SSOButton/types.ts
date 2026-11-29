import { SSOProvider } from "@/shared/types/auth/authProvider.types";

export type SSOButtonVariant = "default" | "admin" | "ocean" | "dark-default" | "dark-admin";

export interface SSOButtonProps {
  onClick?: () => void;
  type?: "submit" | "reset" | "button";
  provider: SSOProvider;
  variant?: SSOButtonVariant;
  disabled?: boolean;
}