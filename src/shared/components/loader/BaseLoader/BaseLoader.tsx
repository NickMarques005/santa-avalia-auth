import { PuffLoader } from "react-spinners";
import styles from "./BaseLoader.module.scss";
import { BaseLoaderProps } from "./types";

const BaseLoader = ({
  size = 30,
  loading = true,
  className = "",
  style = {},
  color = "#ffffff",
}: BaseLoaderProps) => {
  if (!loading) return null;

  return (
    <div
      className={`${styles.loaderContainer} ${className}`}
      style={style}
      aria-label="Ícone de carregamento"
      role="status"
    >
      <PuffLoader
        size={size}
        color={color}
        data-testid="base-loader"
      />
    </div>
  );
};

export default BaseLoader;