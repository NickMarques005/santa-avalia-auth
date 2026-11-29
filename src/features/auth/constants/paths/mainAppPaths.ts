import { MainAppUrl } from "../url/main-app/MainAppUrl";

type CompleteMainAppPaths = {
  [K in keyof typeof MainAppPaths]: string;
};

export const MainAppPaths = {
  ROOT: "/",
  DESKTOP: "/app",
  SETTINGS: "/app/configuracoes",
  HELP: "/ajuda",
  HELP_FAQ: "/ajuda/faq",
  HELP_CONTACT: "/ajuda/contato",
  REACTIVATE_ACCOUNT: "/reativar-conta"
};

export const CompleteMainAppPaths: CompleteMainAppPaths = Object.fromEntries(
  Object.entries(MainAppPaths).map(([key, path]) => {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    return [key, `${MainAppUrl}${normalizedPath}`];
  })
) as CompleteMainAppPaths;
