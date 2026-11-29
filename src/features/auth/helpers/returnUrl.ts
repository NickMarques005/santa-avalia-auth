import { MainAppUrl } from "@/features/auth/constants/url/main-app/MainAppUrl";

const KEY = "auth_return_url";

/**
 * Guarda o `?redirect=` com que a pessoa chegou ao login (ex.: link de convite), para voltar a ele depois de entrar.
 * Fica no sessionStorage porque o SSO sai da página e volta sem a query. Só aceita URL do app principal (sem open redirect).
 */
export const captureReturnUrl = (): void => {
  const raw = new URLSearchParams(window.location.search).get("redirect");
  if (!raw) return;
  try {
    if (new URL(raw).origin === new URL(MainAppUrl).origin) sessionStorage.setItem(KEY, raw);
  } catch {
    // URL inválida ou storage bloqueado: segue para o destino padrão.
  }
};

export const consumeReturnUrl = (): string | null => {
  try {
    const url = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return url;
  } catch {
    return null;
  }
};
