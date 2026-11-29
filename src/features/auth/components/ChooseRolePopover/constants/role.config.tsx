import { FaBriefcase, FaShield, FaStar } from "react-icons/fa6";
import { RoleConfig } from "../types";

export const ROLE_CONFIG: RoleConfig[] = [
  {
    role: "avaliador",
    label: "Avaliador",
    description: "Visualiza e avalia projetos e colaboradores",
    icon: FaStar,
    colorClass: "avaliador",
  },
  {
    role: "gerente",
    label: "Gerente",
    description: "Gerencia equipes e acompanha resultados",
    icon: FaBriefcase,
    colorClass: "gerente",
  },
  {
    role: "administrador",
    label: "Administrador",
    description: "Acesso total ao sistema e configurações",
    icon: FaShield,
    colorClass: "administrador",
  },
];