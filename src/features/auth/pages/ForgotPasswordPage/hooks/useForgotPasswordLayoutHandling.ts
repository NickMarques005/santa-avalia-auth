import { useAuthNavigation } from "@/features/auth/hooks/navigation/useAuthNavigation";
import { useState } from "react";

export const useForgotPasswordLayoutHandling = () => {
    const { hardNavigateToSignIn } = useAuthNavigation();

    const [emailSent, setEmailSent] = useState<string | null>(null);

    const handleSuccessEmailSend = (email: string) => {
        setEmailSent(email);
    };

    return {
        hardNavigateToSignIn,
        emailSent,
        handleSuccessEmailSend,
    };
};