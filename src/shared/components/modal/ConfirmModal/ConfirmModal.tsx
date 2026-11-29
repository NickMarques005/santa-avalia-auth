import { FiCheckCircle, FiX } from "react-icons/fi";
import clsx from "clsx";
import { baseModalStyles } from "@shared-styles/components/modal";
import { ConfirmModalProps } from "./types";
import BaseModal from "../BaseModal/BaseModal";

const ConfirmModal = ({ message, onCancel, onConfirm }: ConfirmModalProps) => {
  return (
    <BaseModal size="md" onClose={onCancel}>
      <div className={baseModalStyles.header}>
        <h3 className={clsx(baseModalStyles.title, baseModalStyles.success)}>
          Confirmação
        </h3>
        <button onClick={onCancel} className={baseModalStyles.closeButton}>
          <FiX />
        </button>
      </div>

      <div className={clsx(baseModalStyles.iconWrapper, baseModalStyles.successIcon)}>
        <FiCheckCircle size={40} color="#2ecc71" />
      </div>

      <p className={baseModalStyles.message}>{message}</p>

      <div className={baseModalStyles.actions}>
        <button onClick={onCancel} className={clsx(baseModalStyles.button, baseModalStyles.secondary)}>
          Cancelar
        </button>
        <button onClick={onConfirm} className={clsx(baseModalStyles.button, baseModalStyles.primary)}>
          Confirmar
        </button>
      </div>
    </BaseModal>
  );
};

export default ConfirmModal;
