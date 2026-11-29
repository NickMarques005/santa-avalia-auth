import { ErrorMessageColor, ErrorMessagePosition } from "@/shared/types/components/error.types";
import { BaseInputFieldProps } from "../BaseInputField";

export interface FormInputFieldProps extends BaseInputFieldProps {
  errorMessage?: string;
  errorMessageColor?: ErrorMessageColor;
  errorMessagePosition?: ErrorMessagePosition;
  /** Força o erro em texto (`errorMessage`) em vez do `ErrorBalloon`, independente do breakpoint atual. */
  forceErrorMessage?: boolean;
  showTitle?: boolean;
  title?: string;
  titleColor?: "default" | "light" | "dark" | "custom";
  /** Exibe o asterisco de campo obrigatório junto ao title (requer `showTitle` + `title`). */
  required?: boolean;
  requiredColor?: string;
  showRequiredText?: boolean;
  theme?: "default" | "settings" | "form" | "admin" | "ocean" | "dark-default" | "dark-admin" | string;
  variant?: "default" | "flat" | string;
  maxWidth?: string;
}