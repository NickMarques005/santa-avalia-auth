import React from "react";

export type MainButtonVariant = "filled" | "outlined" | "ghost" | "glass";
export type MainButtonScheme  = "primary" | "neutral" | "white" | "blue";
export type MainButtonSize    = "sm" | "md" | "lg";

export interface MainButtonProps extends React.ComponentPropsWithRef<"button"> {
  variant?:   MainButtonVariant;
  scheme?:    MainButtonScheme;
  size?:      MainButtonSize;
  fullWidth?: boolean;
}