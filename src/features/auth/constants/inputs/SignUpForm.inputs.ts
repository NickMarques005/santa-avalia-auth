import { SignUpFormFieldKey } from "@/features/auth/types/authForm.types";
import { LuAtSign, LuMail, LuEye, LuEyeOff, LuKeyRound, LuUser } from "react-icons/lu";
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
    icon: LuUser,
    key: "name",
  },
  {
    id: "username",
    type: "text",
    placeholder: "Nome de usuário",
    icon: LuAtSign,
    key: "username",
  },
  {
    id: "email",
    type: "email",
    placeholder: "Email",
    icon: LuMail,
    key: "email",
  },
  {
    id: "password",
    type: "password",
    placeholder: "Senha",
    icon: LuKeyRound,
    iconRight: {
      show: LuEye,
      hide: LuEyeOff,
    },
    key: "password",
  },
  {
    id: "confirm-password",
    type: "password",
    placeholder: "Confirmar senha",
    icon: LuKeyRound,
    iconRight: {
      show: LuEye,
      hide: LuEyeOff,
    },
    key: "confirmPassword",
  },
];
