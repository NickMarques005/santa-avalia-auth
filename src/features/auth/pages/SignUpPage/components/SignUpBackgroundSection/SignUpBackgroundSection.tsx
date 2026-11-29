import { useState, useEffect } from "react";
import styles from "./SignUpBackgroundSection.module.scss";
import { SignUpBackgroundSectionProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import { useResponsive } from "@/app/contexts/ui/ResponsiveContext";
import MascotSlot from "../MascotSlot";
import CardsArea from "../CardsArea";
import SectionFooter from "../SectionFooter";
import usePreloadImages from "@/shared/hooks/ui/usePreloadImages";

const BG_IMAGES = {
  admin: images.authentication_images.background.sign_up_background_admin,
  default: images.authentication_images.background.sign_up_background_default,
};

const PRELOAD_IMAGES = [
  BG_IMAGES.admin,
  BG_IMAGES.default,
  images.authentication_images.background.sign_up_seahorse_page_1,
  images.authentication_images.background.sign_up_seahorse_page_2,
];

const CAROUSEL_PAGES = [
  {
    title: "Potencialize os projetos dos seus alunos",
    subtitle: "Avaliações estruturadas e feedback preciso para impulsionar o aprendizado acadêmico.",
  },
  {
    title: "Eleve a performance da gestão de eventos",
    subtitle: "Coordene avaliadores, distribua formulários e consolide resultados em tempo real.",
  },
];

const AUTOPLAY_INTERVAL_MS = 10_000;

const SignUpBackgroundSection = ({ userRole }: SignUpBackgroundSectionProps) => {
  const [activePage, setActivePage] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const { isMobileLargeDown } = useResponsive();
  usePreloadImages(PRELOAD_IMAGES); // Preload das imagens para evitar delays no carrossel

  const isAdmin = userRole === "administrador";
  const bgImage = isAdmin ? BG_IMAGES.admin : BG_IMAGES.default;
  const totalPages = CAROUSEL_PAGES.length;

  const goToPage = (index: number) => {
    if (index === activePage) return;
    setDirection(index > activePage ? 1 : -1);
    setActivePage(index);
  };

  // Autoplay do carrossel
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActivePage((prev) => (prev + 1) % totalPages);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [activePage, totalPages]);

  return (
    <div
      className={`${styles.root} ${isAdmin ? styles.admin : styles.red}`}
      aria-hidden="true"
    >
      <div
        className={styles.gradientBg}
        style={{ "--bg-image": `url(${bgImage})` } as React.CSSProperties}
      />
      <div className={styles.noiseOverlay} />

      <div className={styles.innerWrapper}>
        <div className={styles.contentConstraint}>
          <MascotSlot
            activePage={activePage}
            direction={direction}
            side="left"
            isMobile={isMobileLargeDown}
          />
          <MascotSlot
            activePage={activePage}
            direction={direction}
            side="right"
            isMobile={isMobileLargeDown}
          />
          <CardsArea activePage={activePage} />
        </div>

        <SectionFooter
          pages={CAROUSEL_PAGES}
          activePage={activePage}
          onPageChange={goToPage}
        />
      </div>
    </div>
  );
};

export default SignUpBackgroundSection;