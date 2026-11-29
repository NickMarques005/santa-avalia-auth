export type UserRole = "avaliador" | "gerente" | "administrador" | null;

export const USER_ROLE_LABEL: Record<string, string> = {
  avaliador: "avaliador",
  gerente: "gerente",
  administrador: "administrador",
};