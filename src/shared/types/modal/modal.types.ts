export type ModalType =
"DELETE_ACCOUNT" | "EXPIRE_SESSION";

export type ModalInstance = ModalBase;

export interface ModalBase {
  id: string;
  type: ModalType;
  props: Record<string, unknown>;
  isBlocking: boolean;
  onClose?: () => void;
  priority: number;
}