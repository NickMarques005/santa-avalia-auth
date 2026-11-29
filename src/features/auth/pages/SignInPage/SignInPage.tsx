import SignInCard from "./components/SignInCard";
import AuthenticationHeader from "@/features/auth/components/AuthenticationHeader";

import styles from "./SignInPage.module.scss";
import { useUserRole } from "@/app/contexts/auth/UserRoleContext";
import { useResponsive } from "@/app/contexts/ui/ResponsiveContext";
import videos from "@/shared/utils/ui/videos/videos";
import images from "@/shared/utils/ui/images/images";
import usePreloadImages from "@/shared/hooks/ui/usePreloadImages";

const SignInPage = () => {
  const { userRole, clearRole } = useUserRole();

  const { isMobileLargeDown } = useResponsive();

  const oceanVideo = videos.login.login_background_video;
  const seahorseVideo = videos.login.login_seahorse_background_video;

  const oceanPoster = images.authentication_images.background.sign_in_ocean_poster;
  const seahorsePoster = images.authentication_images.background.sign_in_seahorse_poster;

  usePreloadImages([oceanPoster, seahorsePoster]); // Preload dos posters para evitar tela preta antes dos vídeos carregarem

  return (
    <div className={styles.container}>
      <div className={styles.background}>
        <video
          className={styles.oceanVideo}
          src={oceanVideo}
          poster={oceanPoster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        <video
          className={styles.seahorseVideo}
          src={seahorseVideo}
          poster={seahorsePoster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        <div className={styles.gradientOverlay} aria-hidden="true" />
        <div className={styles.bottomFade} aria-hidden="true" />
      </div>

      <div className={styles.bubbles} aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className={styles.bubble} />
        ))}
      </div>

      <AuthenticationHeader
        isMobile={isMobileLargeDown}
        clearRole={clearRole}
        showLabel={!isMobileLargeDown}
        buttonScheme={"white"}
      />

      <main className={styles.content}>
        <SignInCard userRole={userRole} />
      </main>
    </div>
  );
};

export default SignInPage;