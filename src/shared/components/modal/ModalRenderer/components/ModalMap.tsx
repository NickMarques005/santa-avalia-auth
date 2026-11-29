import DeleteAccountModal from "@/shared/components/modal/DeleteAccountModal";
import SessionExpiredModal from "@/shared/components/modal/SessionExpiredModal";
import { ModalType } from "@/shared/types/modal/modal.types";

// Registro heterogêneo: cada modal tem seu próprio shape de props (DeleteAccountModalProps,
// SessionExpiredModalProps, ...), então não há um ComponentType único que satisfaça todos ao
// mesmo tempo sem perder a checagem de props de cada modal individualmente.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ModalMap: Record<ModalType, React.ComponentType<any>> = {
  DELETE_ACCOUNT: DeleteAccountModal,
  EXPIRE_SESSION: SessionExpiredModal,
};