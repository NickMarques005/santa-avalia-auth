import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, MotionProps, Variants } from "framer-motion";
import styles from "./BasePopover.module.scss";
import { BasePopoverProps, DEFAULT_POPOVER_PLACEMENT } from "./types";
import { useBasePopoverBehavior } from "./hooks/useBasePopoverBehavior";
import { dropIn } from "../popoverAnimations";

type Props = BasePopoverProps & MotionProps;

/**
 * Aplica um limite máximo a um valor CSS, usando min() quando há um cap em px.
 */
function withCap(value: string | number, capPx: number | undefined): string {
  const normalized = typeof value === "number" ? `${value}px` : value;
  return capPx ? `min(${normalized}, ${capPx}px)` : normalized;
}

/**
 * Retorna um novo objeto sem as chaves especificadas.
 */
function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const result = { ...obj };
  for (const key of keys) delete result[key];
  return result;
}

const BasePopover: React.FC<Props> = ({
  isOpen,
  onClose,
  children,
  className,
  animation = dropIn,
  style,
  triggerRef,
  autoPosition = true,
  placement = DEFAULT_POPOVER_PLACEMENT,
  maxWidth,
  overflowEnabled = true,
  ...motionProps
}) => {
  const { setFloatingRef, floatingStyle, dimensions } = useBasePopoverBehavior({
    isOpen,
    onClose,
    triggerRef,
    placement,
    autoPosition,
    maxWidth,
  });

  if (typeof document === "undefined") return null;

  const merged: React.CSSProperties = { ...floatingStyle };

  // Altura
  if (style?.height !== undefined) {
    merged.height = withCap(style.height as string | number, dimensions.maxHeight);
    merged.overflowY = overflowEnabled ? "auto" : "hidden";
  } else if (style?.maxHeight !== undefined) {
    merged.maxHeight = withCap(style.maxHeight as string | number, dimensions.maxHeight);
    merged.overflowY = overflowEnabled ? "auto" : "hidden";
  } else if (dimensions.maxHeight) {
    merged.maxHeight = `${dimensions.maxHeight}px`;
    merged.overflowY = overflowEnabled ? "auto" : "hidden";
  }

  // Largura
  if (style?.width !== undefined) {
    merged.width = withCap(style.width as string | number, dimensions.maxWidth);
  } else if (style?.maxWidth !== undefined) {
    merged.maxWidth = withCap(style.maxWidth as string | number, dimensions.maxWidth);
    merged.width = "100%";
  } else if (maxWidth !== undefined) {
    merged.width = "100%";
  } else {
    merged.width = "fit-content";
    merged.minWidth = "100px";
    if (dimensions.maxWidth) merged.maxWidth = `${dimensions.maxWidth}px`;
  }

  // Demais estilos
  if (style) {
    Object.assign(
      merged,
      omit(style, ["height", "maxHeight", "width", "maxWidth"])
    );
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={setFloatingRef}
          className={`${styles.popoverContainer} ${className ?? ""}`}
          style={merged}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={animation as Variants}
          {...(motionProps as MotionProps)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default BasePopover;