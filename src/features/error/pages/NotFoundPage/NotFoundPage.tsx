import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import ExplanationBlock from "@/shared/components/explanation/ExplanationBlock";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import styles from "./NotFoundPage.module.scss";
import { useNavigate } from "react-router-dom";

const NotFoundErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.mainContainer}>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.logoCircle}>
            <BaseLogoApp showLabel={false} isLink={false} variant="outline-white" />
          </div>

          <div className={styles.explanationContainer}>
            <ExplanationBlock
              title={"Página não encontrada"}
              subTitle={"(404) A página que você tentou acessar não existe."}
              size={"md"}
            />
          </div>

          <div className={styles.buttonContainer}>
            <BaseButton
              onClick={() => navigate("/")}
              textLabel={"Voltar ao Início"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundErrorPage;