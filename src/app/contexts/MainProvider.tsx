import React from "react";
import { UserRoleProvider } from "./auth/UserRoleContext";
import { AuthProvider } from "./auth/AuthContext";
import { ModalManagerProvider } from "./ui/ModalManagerContext";
import { SessionStorageProvider } from "./storage/SessionStorageContext";
import { ResponsiveProvider } from "./ui/ResponsiveContext";

const MainProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <SessionStorageProvider>
            <ResponsiveProvider>
                <ModalManagerProvider>
                    <UserRoleProvider>
                        <AuthProvider>
                            {children}
                        </AuthProvider>
                    </UserRoleProvider>
                </ModalManagerProvider>
            </ResponsiveProvider>
        </SessionStorageProvider>
    );
};

export default MainProvider;