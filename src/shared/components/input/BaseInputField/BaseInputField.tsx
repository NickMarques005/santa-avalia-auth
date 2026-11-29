import { BaseInputFieldProps } from "./types";
import styles from "./BaseInputField.module.scss";
import clsx from "clsx";

const BaseInputField = ({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  iconSize = 20,
  iconColor = "currentColor",
  disabled = false,
  onLeftIconPress,
  onRightIconPress,
  onBlur,
}: BaseInputFieldProps) => {
  return (
    <div
      className={clsx(styles.container, {
        [styles.disabled]: disabled,
      })}
    >
      {LeftIcon && (
        <div
          className={clsx(styles.iconContainer, {
            [styles.pressable]: !!onLeftIconPress,
          })}
          onClick={onLeftIconPress}
        >
          <LeftIcon size={iconSize} color={iconColor} />
          <div className={styles.divider} />
        </div>
      )}

      <div className={styles.inputContainer}>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={styles.input}
        />
      </div>

      {RightIcon && (
        <div
          className={clsx(styles.iconContainer, {
            [styles.pressable]: !!onRightIconPress,
          })}
          onClick={onRightIconPress}
        >
          <RightIcon size={iconSize} color={iconColor} />
        </div>
      )}
    </div>
  );
};

export default BaseInputField;
