import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "./RedirectProviderPage.module.scss";
import BaseLoaderBox from "@/shared/components/loader/BaseLoaderBox";
import { FaGoogle, FaMicrosoft } from "react-icons/fa6";
import { useAuthNavigation } from "@/features/auth/hooks/navigation/useAuthNavigation";

const RedirectProviderPage = () => {
  const { navigateToSignIn } = useAuthNavigation();
  const [params] = useSearchParams();
  const provider = params.get("provider");

  // Validação e fallback
  useEffect(() => {
    if (!provider || !["Google", "Microsoft"].includes(provider)) {
      navigateToSignIn();
    }
    // Só deve revalidar quando o parâmetro provider mudar; navigateToSignIn é recriada
    // a cada render e incluí-la faria o efeito rodar (e navegar) a cada render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider]);

  const ProviderIcon = useMemo(() => {
    if (provider === "Google") return FaGoogle;
    if (provider === "Microsoft") return FaMicrosoft;
    return null;
  }, [provider]);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.loadingContainer}>
          <div className={styles.loaderWrapper}>
            <BaseLoaderBox size={160} />
            {ProviderIcon && (
              <div className={styles.iconWrapper}>
                <ProviderIcon className={styles.icon} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedirectProviderPage;