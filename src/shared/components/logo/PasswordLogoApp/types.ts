export type PasswordLogoVariant = "default" | "outline-white";

export interface PasswordLogoAppProps {
  isLink?: boolean;
  navigateTo?: string;
  onClick?: () => void;
  variant?: PasswordLogoVariant;
  size?: number;
}
