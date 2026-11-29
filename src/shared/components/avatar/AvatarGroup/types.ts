import { AvatarGroupMember } from "@/shared/types/components/avatar.types";

export interface AvatarGroupProps {
    members: AvatarGroupMember[];
    maxVisible?: number;
    label?: string;
    size?: number;
}