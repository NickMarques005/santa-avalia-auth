import useScrollToTop from "@/shared/hooks/ui/scroll/useScrollToTop";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useScrollToTop({
        dependencies: [pathname],
        behavior: "auto",
    });

    return null;
};

export default ScrollToTop;