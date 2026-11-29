import React from "react";

export interface RequiredFieldLabelProps {
  htmlFor: string;
  children: React.ReactNode; // texto do title/label
  required?: boolean;
  requiredColor?: string; // override pontual da cor do asterisco
  showRequiredText?: boolean; // exibe o texto sr-only "(obrigatório)" além do asterisco
  className?: string;
}
