import { UserRole } from "@/shared/types/auth/userRole.types";
import { Placement } from "@floating-ui/react";
import { RefObject } from "react";
import { IconType } from "react-icons/lib";

export interface ChooseRolePopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  currentRole?: UserRole;
  onSelectRole: (role: UserRole) => void;
  placement?: Placement;
}

export interface RoleConfig {
  role: UserRole;
  label: string;
  description: string;
  icon: IconType;
  colorClass: string;
}