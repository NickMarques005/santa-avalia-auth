import { AnimatePresence, motion } from "framer-motion";
import { mascotVariants } from "../../constants/backgroundSection.animations";
import images from "@/shared/utils/ui/images/images";
import styles from "../SignUpBackgroundSection/SignUpBackgroundSection.module.scss";

const PAGE_IMAGES = [
  images.authentication_images.background.sign_up_seahorse_page_1,
  images.authentication_images.background.sign_up_seahorse_page_2,
];

interface MascotSlotProps {
  activePage: number;
  direction: 1 | -1;
  side: "left" | "right";
  isMobile: boolean;
}

// No mobile, apenas o slot direito é renderizado (fixo no canto)
const MascotSlot = ({ activePage, direction, side, isMobile }: MascotSlotProps) => {
  const image = PAGE_IMAGES[activePage];
  const slotClass = `${styles.mascotSlot} ${styles[side === "left" ? "mascotSlotLeft" : "mascotSlotRight"]}`;

  if (isMobile) {
    if (side === "left") return null;
    return (
      <div className={slotClass}>
        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.div
            key={`mascot-mobile-${activePage}`}
            className={styles.mascotItem}
            custom={direction}
            variants={mascotVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {image
              ? <img src={image} alt="" className={styles.mascotImg} />
              : <div className={styles.mascotPlaceholder} />
            }
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // Desktop: cada slot aparece apenas na página correspondente
  const isVisible = side === "left" ? activePage === 0 : activePage === 1;

  return (
    <div className={slotClass}>
      <AnimatePresence mode="popLayout" custom={direction}>
        {isVisible && (
          <motion.div
            key={`mascot-${activePage}`}
            className={styles.mascotItem}
            custom={direction}
            variants={mascotVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {image
              ? <img src={image} alt="" className={styles.mascotImg} />
              : <div className={styles.mascotPlaceholder} />
            }
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MascotSlot;