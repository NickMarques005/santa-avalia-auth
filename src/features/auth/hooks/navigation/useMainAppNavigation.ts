import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteMainAppPaths } from "@/features/auth/constants/paths/mainAppPaths";
import { consumeReturnUrl } from "@/features/auth/helpers/returnUrl";

export const useMainAppNavigation = () => {
  const { hardNavigateTo, openInNewTab } = useNavigationHelper();

  return {
    navigateToMainRoot: () => hardNavigateTo(CompleteMainAppPaths.ROOT),
    navigateToDesktop: () => hardNavigateTo(consumeReturnUrl() ?? CompleteMainAppPaths.DESKTOP),
    navigateToSettings: () => hardNavigateTo(CompleteMainAppPaths.SETTINGS),
    navigateToHelp: () => hardNavigateTo(CompleteMainAppPaths.HELP),
    navigateToReactivateAccount: (identifier?: string) => {
      const base = CompleteMainAppPaths.REACTIVATE_ACCOUNT;
      const url = identifier
        ? `${base}?identifier=${encodeURIComponent(identifier)}`
        : base;
      hardNavigateTo(url);
    },

    openMainRootInNewTab: () => openInNewTab(CompleteMainAppPaths.ROOT),
    openDashboardInNewTab: () => openInNewTab(CompleteMainAppPaths.DESKTOP),
    openSettingsInNewTab: () => openInNewTab(CompleteMainAppPaths.SETTINGS),
    openHelpInNewTab: () => openInNewTab(CompleteMainAppPaths.HELP),
  };
};
