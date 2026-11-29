import { ModalInstance, ModalType } from "@/shared/types/modal/modal.types";

export type ModalOpenParams = {
  type: ModalType;
  props?: Record<string, unknown>;
  options?: ModalOptions;
};

export type ModalManagerContextType = {
  openModal: (params: ModalOpenParams) => string;
  closeModal: (id?: string) => void;
  replaceModal: (params: ModalOpenParams) => string;
  updateModal: (id: string, newProps: Partial<Record<string, unknown>>) => void;
  clearModals: () => void;
  modals: ModalInstance[];
  topModal: ModalInstance | null;
};

export type ModalOptions = {
  id?: string;
  isBlocking?: boolean;
  onClose?: () => void;
  priority?: number;
  replace?: boolean;
};