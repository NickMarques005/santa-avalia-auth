import { AnimatePresence, motion } from "framer-motion";
import { copyVariants } from "../../constants/backgroundSection.animations";
import styles from "../SignUpBackgroundSection/SignUpBackgroundSection.module.scss";

interface PageCopy {
  title: string;
  subtitle: string;
}

interface SectionFooterProps {
  pages: PageCopy[];
  activePage: number;
  onPageChange: (index: number) => void;
}

const SectionFooter = ({ pages, activePage, onPageChange }: SectionFooterProps) => {
  const current = pages[activePage];

  return (
    <div className={styles.footer}>
      <nav className={styles.pagination} aria-label="Navegação do carrossel">
        {pages.map((_, i) => (
          <button
            key={i}
            className={`${styles.pill} ${i === activePage ? styles.pillActive : ""}`}
            onClick={() => onPageChange(i)}
            aria-label={`Página ${i + 1}`}
            aria-current={i === activePage ? "true" : undefined}
          />
        ))}
      </nav>

      <AnimatePresence mode="wait">
        <motion.div
          key={`copy-${activePage}`}
          className={styles.copy}
          variants={copyVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <h2 className={styles.copyTitle}>{current.title}</h2>
          <p className={styles.copySubtitle}>{current.subtitle}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default SectionFooter;