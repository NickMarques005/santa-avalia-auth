import { SignUpFormFieldKey } from "@/features/auth/types/authForm.types";
import { FaAt, FaEnvelope, FaEye, FaEyeSlash, FaKey, FaUser } from "react-icons/fa6";
import { IconType } from "react-icons/lib";

export type SignUpFormInputConfig = {
  id: string;
  type: string;
  placeholder: string;
  icon: IconType;
  iconRight?: {
    show: IconType;
    hide: IconType;
  };
  key: SignUpFormFieldKey;
};

export const signUpFormInputs: SignUpFormInputConfig[] = [
  {
    id: "name",
    type: "text",
    placeholder: "Nome completo",
    icon: FaUser,
    key: "name",
  },
  {
    id: "username",
    type: "text",
    placeholder: "Nome de usuário",
    icon: FaAt,
    key: "username",
  },
  {
    id: "email",
    type: "email",
    placeholder: "Email",
    icon: FaEnvelope,
    key: "email",
  },
  {
    id: "password",
    type: "password",
    placeholder: "Senha",
    icon: FaKey,
    iconRight: {
      show: FaEye,
      hide: FaEyeSlash,
    },
    key: "password",
  },
  {
    id: "confirm-password",
    type: "password",
    placeholder: "Confirmar senha",
    icon: FaKey,
    iconRight: {
      show: FaEye,
      hide: FaEyeSlash,
    },
    key: "confirmPassword",
  },
];
