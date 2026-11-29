import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { useRef } from "react";

/**
 * Hook para gerenciar a abertura/fechamento do ChooseRolePopover
 * com uma ref de trigger vinculada ao botão que o abre.
 */
export function useChooseRolePopover() {
  const { isOpen, open, close, toggle } = useSimpleToggle(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  return {
    isOpen,
    open,
    close,
    toggle,
    triggerRef,
  };
}

export default useChooseRolePopover;