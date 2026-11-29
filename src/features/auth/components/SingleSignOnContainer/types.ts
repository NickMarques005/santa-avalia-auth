import { SSOButtonVariant } from "@/shared/components/toggle/button/SSOButton/types";
import { AuthMode } from "@/features/auth/types/authMode.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

export interface SingleSignOnContainerProps {
    onGoogleSignIn?: () => void;
    onMicrosoftSignIn?: () => void;
    onUnisantaSignIn?: () => void;
    dividerText?: string;
    textType?: "light" | "default";
    userRole: UserRole;
    loading: boolean;
    variant?: SSOButtonVariant;
    mode: AuthMode;
}
