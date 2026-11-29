import { IconType } from "react-icons/lib";

export interface BaseInputFieldProps {
  id: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  leftIcon?: IconType;
  rightIcon?: IconType;
  iconSize?: number;
  iconColor?: string;
  disabled?: boolean;
  onLeftIconPress?: () => void;
  onRightIconPress?: () => void;
}