// shared/Pages/errors/GenericErrorPage.tsx
import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import ExplanationBlock from "@/shared/components/explanation/ExplanationBlock";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import styles from "./GenericErrorPage.module.scss";
import { useNavigate, useRouteError } from "react-router-dom";

const GenericErrorPage = () => {
  const navigate = useNavigate();
  const error = useRouteError();
  console.error(error);

  return (
    <div className={styles.mainContainer}>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.logoCircle}>
            <BaseLogoApp showLabel={false} isLink={false} variant="outline-white" />
          </div>

          <div className={styles.explanationContainer}>
            <ExplanationBlock
              title="Erro inesperado"
              subTitle="(500) Algo deu errado. Tente novamente em instantes."
              size={"md"}
            />
          </div>

          <div className={styles.buttonContainer}>
            <BaseButton
              onClick={() => navigate("/")}
              textLabel="Voltar ao Início"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenericErrorPage;