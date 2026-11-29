import { motion } from "framer-motion";
import {
  FiList,
  FiStar,
  FiClock,
} from "react-icons/fi";
import styles from "./FirstSectionCards.module.scss";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.04 } },
  exit:    { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 18, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)",
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -10, filter: "blur(4px)",
    transition: { duration: 0.28, ease: [0.4, 0, 1, 1] } },
};

// Card 1: Painel de Avaliações
const CATEGORIES = [
  { tag: "Tecnologia", tagColor: "#60a5fa", grade: 9.4,  done: true  },
  { tag: "Ciências",   tagColor: "#93c5fd", grade: 8.8,  done: true  },
  { tag: "Engenharia", tagColor: "#f87171", grade: null, done: false },
];

const gradeColor = (g: number | null) =>
  g === null ? "pending" : g >= 9 ? "excellent" : g >= 7 ? "good" : "average";

const EvaluationPanelCard = () => (
  <motion.div
    className={`${styles.card} ${styles.cardEval}`}
    variants={cardVariants}
    animate={{ y: [0, -5, 0] }}
    transition={{ y: { repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0 } }}
  >
    <div className={styles.cardHeader}>
      <span className={styles.cardIcon}>
        <FiList size={16} />
      </span>
      <span className={styles.cardTitle}>Avaliações</span>
      <span className={styles.cardBadge}>48 projetos</span>
    </div>

    <div className={styles.projectList}>
      {CATEGORIES.map((item, i) => (
        <div key={i} className={styles.projectRow}>
          <div className={styles.projectInfo}>
            <span
              className={styles.cardBadge}
              style={{
                color: item.tagColor,
                background: `${item.tagColor}22`,
                borderColor: `${item.tagColor}44`,
              }}
            >
              {item.tag}
            </span>
          </div>
          <div className={styles.projectRight}>
            <span className={`${styles.projectGrade} ${styles[gradeColor(item.grade)]}`}>
              {item.grade !== null ? item.grade.toFixed(1) : "—"}
            </span>
            <span className={`${styles.statusDot} ${item.done ? styles.dotBlue : styles.dotRed}`} />
          </div>
        </div>
      ))}
    </div>

    <div className={styles.cardFooter}>
      <span className={styles.footerMeta}>
        <span className={styles.footerDot} />
        Avaliados hoje
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div style={{ width: 56, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
          <div style={{ width: "67%", height: "100%", borderRadius: 2, background: "linear-gradient(90deg, #3b82f6, #1d4ed8)" }} />
        </div>
        <span className={styles.footerLink}>67%</span>
      </div>
    </div>
  </motion.div>
);

// Card 2: Nota Final
const FinalGradeCard = () => {
  const grade = 8.7;
  const max   = 10;
  const pct   = grade / max;
  const r     = 30;
  const circ  = 2 * Math.PI * r;
  const dash  = circ * pct;
  const gap   = circ - dash;
  const size  = 84;

  return (
    <motion.div
      className={`${styles.card} ${styles.cardGrade}`}
      variants={cardVariants}
      animate={{ y: [0, -6, 0] }}
      transition={{ y: { repeat: Infinity, duration: 5.2, ease: "easeInOut", delay: 0.5 } }}
    >
      <div className={styles.cardHeader}>
        <span className={styles.cardIcon} style={{ color: "#f87171" }}>
          <FiStar size={16} />
        </span>
        <span className={styles.cardTitle}>Nota Final</span>
      </div>

      <div className={styles.gradeBody}>
        <div className={styles.gaugeWrap} style={{ width: size, height: size, flexShrink: 0 }}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            style={{ transform: "rotate(-90deg)", display: "block" }}
          >
            <circle
              cx={size / 2} cy={size / 2} r={r}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="5.5"
            />
            <circle
              cx={size / 2} cy={size / 2} r={r}
              fill="none"
              stroke="url(#gradeGradDark)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={circ * 0.25}
            />
            <defs>
              <linearGradient id="gradeGradDark" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%"   stopColor="#f87171"/>
                <stop offset="100%" stopColor="#ef4444"/>
              </linearGradient>
            </defs>
          </svg>
          <div className={styles.gaugeInner}>
            <span className={styles.gaugeValue}>{grade.toFixed(1)}</span>
            <span className={styles.gaugeMax}>/{max}</span>
          </div>
        </div>

        <div className={styles.gradeStats}>
          {[
            { label: "Média",     value: "7.9" },
            { label: "Posição",   value: "3°"  },
            { label: "Critérios", value: "5"   },
          ].map((s, i, arr) => (
            <>
              <div key={s.label} className={styles.gradeStat}>
                <span className={styles.gradeStatLabel}>{s.label}</span>
                <span className={styles.gradeStatValue}>{s.value}</span>
              </div>
              {i < arr.length - 1 && <div key={`div-${i}`} className={styles.gradeStatDivider} />}
            </>
          ))}
        </div>
      </div>

      <div className={styles.gradeBar}>
        <div className={styles.gradeBarFill} style={{ width: `${pct * 100}%` }} />
      </div>
      <div className={styles.gradeBarLabels}>
        <span>0</span><span>Sua nota</span><span>10</span>
      </div>
    </motion.div>
  );
};

// Card 3: Progresso
const MILESTONES = [
  { label: "Envio",     done: true  },
  { label: "Avaliação", done: true  },
  { label: "Resultado", done: false },
];

const ProgressCard = () => {
  const pct  = 94;
  const r    = 26;
  const circ = 2 * Math.PI * r;
  const fill = (pct / 100) * circ;

  return (
    <motion.div
      className={`${styles.card} ${styles.cardProgress}`}
      variants={cardVariants}
      animate={{ y: [0, -4, 0] }}
      transition={{ y: { repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 0.9 } }}
    >
      <div className={styles.cardHeader}>
        <span className={styles.cardIcon} style={{ color: "#60a5fa" }}>
          <FiClock size={16} />
        </span>
        <span className={styles.cardTitle}>Progresso</span>
      </div>

      <div className={styles.progressBody}>
        <div className={styles.progressRingWrap}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4"/>
            <circle cx="32" cy="32" r={r} fill="none"
              stroke="url(#progGradDark)" strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${fill} ${circ - fill}`}
              strokeDashoffset={circ * 0.25}
            />
            <defs>
              <linearGradient id="progGradDark" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%"   stopColor="#60a5fa"/>
                <stop offset="100%" stopColor="#3b82f6"/>
              </linearGradient>
            </defs>
          </svg>
          <div className={styles.progressRingLabel}>
            <span className={styles.progressPct}>{pct}%</span>
          </div>
        </div>

        <div className={styles.milestones}>
          {MILESTONES.map((m, i) => (
            <div key={i} className={`${styles.milestone} ${m.done ? styles.milestoneDone : ""}`}>
              <span className={styles.milestoneCheck}>
                {m.done
                  ? <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                      <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  : <span className={styles.milestonePending} />
                }
              </span>
              <span className={styles.milestoneLabel}>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const FirstSectionCards = () => (
  <motion.div
    className={styles.container}
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
  >
    <EvaluationPanelCard />
    <FinalGradeCard />
    <ProgressCard />
  </motion.div>
);

export default FirstSectionCards;