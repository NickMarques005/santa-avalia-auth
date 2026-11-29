export type LogoVariant = "default" | "outline-red" | "outline-white";

export interface BaseLogoAppProps {
  showLabel?: boolean;
  isLink?: boolean;
  navigateTo?: string;
  onClick?: () => void;
  variant?: LogoVariant;
  size?: number;
}
