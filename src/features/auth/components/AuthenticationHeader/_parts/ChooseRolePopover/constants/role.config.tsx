import { LuBriefcase, LuShield, LuStar } from "react-icons/lu";
import { RoleConfig } from "../types";

export const ROLE_CONFIG: RoleConfig[] = [
  {
    role: "avaliador",
    label: "Avaliador",
    description: "Visualiza e avalia projetos e colaboradores",
    icon: LuStar,
    colorClass: "avaliador",
  },
  {
    role: "gerente",
    label: "Gerente",
    description: "Gerencia equipes e acompanha resultados",
    icon: LuBriefcase,
    colorClass: "gerente",
  },
  {
    role: "administrador",
    label: "Administrador",
    description: "Acesso total ao sistema e configurações",
    icon: LuShield,
    colorClass: "administrador",
  },
];