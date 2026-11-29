import { AnimatePresence, motion } from "framer-motion";
import { cardsAreaVariants } from "../../constants/backgroundSection.animations";
import FirstSectionCards from "../FirstSectionCards";
import SecondSectionCards from "../SecondSectionCards";
import styles from "../SignUpBackgroundSection/SignUpBackgroundSection.module.scss";

interface CardsAreaProps {
  activePage: number;
}

const CardsArea = ({ activePage }: CardsAreaProps) => (
  <>
    <div className={`${styles.cardsArea} ${styles.cardsAreaRight}`}>
      <AnimatePresence mode="wait">
        {activePage === 0 && (
          <motion.div
            key="page-1-cards"
            variants={cardsAreaVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <FirstSectionCards />
          </motion.div>
        )}
      </AnimatePresence>
    </div>

    <div className={`${styles.cardsArea} ${styles.cardsAreaLeft}`}>
      <AnimatePresence mode="wait">
        {activePage === 1 && (
          <motion.div
            key="page-2-cards"
            variants={cardsAreaVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <SecondSectionCards />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </>
);

export default CardsArea;