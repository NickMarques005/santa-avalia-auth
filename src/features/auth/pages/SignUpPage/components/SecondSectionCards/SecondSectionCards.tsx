import { motion } from "framer-motion";
import {
  FiUsers,
  FiBarChart2,
} from "react-icons/fi";
import { LuCalendarClock } from "react-icons/lu";
import styles from "./SecondSectionCards.module.scss";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.04 } },
  exit:    { transition: { staggerChildren: 0.07, staggerDirection: -1 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 18, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)",
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -10, filter: "blur(4px)",
    transition: { duration: 0.28, ease: [0.4, 0, 1, 1] } },
};

// Card 1: Avaliadores Ativos
const EVALUATORS = [
  { color: "#3b82f6", online: true  },
  { color: "#60a5fa", online: true  },
  { color: "#ef4444", online: true  },
  { color: "#f87171", online: false },
  { color: "#2563eb", online: true  },
];

const EVALUATOR_ROWS = [
  { color: "#3b82f6", online: true  },
  { color: "#60a5fa", online: true  },
  { color: "#ef4444", online: false },
];

const ONLINE_COUNT = EVALUATORS.filter((e) => e.online).length;

const PersonIcon = () => (
  <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="6" r="3" fill="rgba(255,255,255,0.9)"/>
    <path d="M2 14c0-3 2.7-5 6-5s6 2 6 5" fill="rgba(255,255,255,0.9)"/>
  </svg>
);

const ActiveEvaluatorsCard = () => (
  <motion.div
    className={`${styles.card} ${styles.cardEvaluators}`}
    variants={cardVariants}
    animate={{ y: [0, -5, 0] }}
    transition={{ y: { repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 0 } }}
  >
    <div className={styles.cardHeader}>
      <span className={styles.cardIcon}>
        <FiUsers size={16} />
      </span>
      <span className={styles.cardTitle}>Avaliadores</span>
      <span className={styles.onlinePill}>
        <span className={styles.onlineDot} />
        {ONLINE_COUNT} online
      </span>
    </div>

    <div className={styles.avatarSection}>
      <div className={styles.avatarStack}>
        {EVALUATORS.slice(0, 4).map((e, i) => (
          <div
            key={i}
            className={`${styles.avatar} ${e.online ? styles.avatarOnline : styles.avatarOffline}`}
            style={{ background: e.color, zIndex: EVALUATORS.length - i }}
          >
            <PersonIcon />
            {e.online && <span className={styles.avatarBadge} />}
          </div>
        ))}
        <div className={`${styles.avatar} ${styles.avatarMore}`}>+8</div>
      </div>
      <span className={styles.avatarSubtext}>avaliadores ativos agora</span>
    </div>

    <div className={styles.evaluatorList}>
      {EVALUATOR_ROWS.map((e, i) => (
        <div key={i} className={styles.evaluatorRow}>
          <div className={styles.evalAvatar} style={{ background: e.color }}>
            <PersonIcon />
          </div>
          <div className={styles.evalInfo}>
            <span className={styles.evalName}>Avaliador</span>
            <span className={`${styles.evalStatus} ${e.online ? styles.statusOnline : styles.statusIdle}`}>
              {e.online ? "Avaliando agora" : "Inativo"}
            </span>
          </div>
          {e.online && (
            <div className={styles.evalActivity}>
              <div className={styles.activityBar} />
              <div className={styles.activityBar} style={{ animationDelay: "0.2s" }} />
              <div className={styles.activityBar} style={{ animationDelay: "0.4s" }} />
            </div>
          )}
        </div>
      ))}
    </div>
  </motion.div>
);

// Card 2: Métricas do Evento
const METRICS = [
  { label: "Projetos",    value: 48, delta: "+6",  positive: true  },
  { label: "Avaliadores", value: 12, delta: "+3",  positive: true  },
  { label: "Concluídos",  value: 31, delta: "65%", positive: true  },
  { label: "Pendentes",   value: 17, delta: "-2",  positive: false },
];

const BAR_DATA = [14, 22, 18, 30, 27, 38];
const BAR_MAX  = Math.max(...BAR_DATA);
const DAYS     = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const EventMetricsCard = () => (
  <motion.div
    className={`${styles.card} ${styles.cardMetrics}`}
    variants={cardVariants}
    animate={{ y: [0, -5, 0] }}
    transition={{ y: { repeat: Infinity, duration: 5.2, ease: "easeInOut", delay: 0.55 } }}
  >
    <div className={styles.cardHeader}>
      <span className={styles.cardIcon} style={{ color: "#60a5fa" }}>
        <FiBarChart2 size={16} />
      </span>
      <span className={styles.cardTitle}>Desempenho</span>
    </div>

    <div className={styles.eventLabel}>
      <LuCalendarClock size={16} style={{ marginRight: 4 }} />
      Evento Acadêmico · Em andamento
    </div>

    <div className={styles.metricsGrid}>
      {METRICS.map((m, i) => (
        <div key={i} className={styles.metricItem}>
          <span className={styles.metricValue}>{m.value}</span>
          <span className={styles.metricLabel}>{m.label}</span>
          <span className={`${styles.metricDelta} ${m.positive ? styles.deltaPos : styles.deltaNeg}`}>
            {m.delta}
          </span>
        </div>
      ))}
    </div>

    <div className={styles.chartSection}>
      <div className={styles.chartLabel}>Avaliações / dia</div>
      <div className={styles.chartBars}>
        {BAR_DATA.map((val, i) => {
          const heightPct = (val / BAR_MAX) * 100;
          const isLast = i === BAR_DATA.length - 1;
          return (
            <div key={i} className={styles.chartBarWrap}>
              <div
                className={`${styles.chartBar} ${isLast ? styles.chartBarActive : ""}`}
                style={{ height: `${heightPct}%` }}
              />
              <span className={styles.chartBarLabel}>{DAYS[i]}</span>
            </div>
          );
        })}
      </div>
    </div>
  </motion.div>
);

const SecondSectionCards = () => (
  <motion.div
    className={styles.container}
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
  >
    <ActiveEvaluatorsCard />
    <EventMetricsCard />
  </motion.div>
);

export default SecondSectionCards;