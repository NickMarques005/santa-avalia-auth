import { IconType } from "react-icons/lib";

export interface BaseIconProps {
    name: IconType;
    size?: number;
    color?: string;
    hasHover?: boolean;
    style?: React.CSSProperties | undefined;
}