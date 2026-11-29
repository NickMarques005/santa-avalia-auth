import { useResponsive } from "@/app/contexts/ui/ResponsiveContext";
import { useAuthNavigation } from "@/features/auth/hooks/navigation/useAuthNavigation";

export const useResetPasswordLayoutHandling = () => {
    /**Navegação*/
    const { hardNavigateToSignIn } = useAuthNavigation();

    /**Responsividade*/
    const { isBetween } = useResponsive();
    const isMobile = isBetween("mobileSmall", "tabletSmall");

    return {
        hardNavigateToSignIn,
        isMobile
    }
}