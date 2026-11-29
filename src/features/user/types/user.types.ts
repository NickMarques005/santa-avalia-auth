import { ProviderType } from "@/shared/types/auth/authProvider.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

export interface UserData {
    _id: string;
    uid: string;
    name: string;
    username: string;
    email: string;
    role: UserRole;
    isEmailVerified?: boolean;
    provider?: ProviderType;
    avatar?: string;
    avatarId?: string | null;
    createdAt?: Date;
    updatedAt?: Date;
}