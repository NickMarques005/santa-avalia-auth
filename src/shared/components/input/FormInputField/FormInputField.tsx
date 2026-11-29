import { useRef } from "react";
import { FormInputFieldProps } from "./types";
import styles from "./FormInputField.module.scss";
import BaseInputField from "../BaseInputField";
import clsx from "clsx";
import { useResponsive } from "@/app/contexts/ui/ResponsiveContext";
import ErrorBalloon from "../../error/ErrorBalloon";
import RequiredFieldLabel from "../../form/RequiredFieldLabel";

const FormInputField = ({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  errorMessage,
  errorMessageColor = "default",
  errorMessagePosition = "right",
  forceErrorMessage = false,
  leftIcon,
  rightIcon,
  iconSize,
  iconColor,
  disabled,
  variant = "default",
  theme = "default",
  onLeftIconPress,
  onRightIconPress,
  onBlur,
  showTitle = false,
  titleColor = "default",
  title,
  required = false,
  requiredColor,
  showRequiredText = true,
  maxWidth,
}: FormInputFieldProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { isBetween } = useResponsive();
  const isMobile = isBetween("mobileSmall", "tablet");
  const useTextError = forceErrorMessage || isMobile;

  return (
    <div
      className={clsx(
        styles.container,
        theme && styles[`theme-${theme}`],
        variant && styles[`variant-${variant}`],
        disabled && styles.disabled
      )}
      style={maxWidth ? { maxWidth } : undefined}
    >
      {showTitle && title && (
        <RequiredFieldLabel
          htmlFor={id}
          required={required}
          requiredColor={requiredColor}
          showRequiredText={showRequiredText}
          className={clsx(styles.title, styles[titleColor])}
        >
          {title}
        </RequiredFieldLabel>
      )}

      <div
        ref={wrapperRef}
        className={clsx(styles.inputWrapper, theme && styles[`wrapper-${theme}`])}
      >
        <BaseInputField
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          leftIcon={leftIcon}
          rightIcon={rightIcon}
          iconSize={iconSize}
          iconColor={iconColor}
          disabled={disabled}
          onLeftIconPress={onLeftIconPress}
          onRightIconPress={onRightIconPress}
          onBlur={onBlur}
        />
      </div>

      {!useTextError && (
        <ErrorBalloon
          anchorRef={wrapperRef}
          message={errorMessage}
          color={errorMessageColor}
          position={errorMessagePosition}
        />
      )}

      {useTextError && errorMessage && (
        <span className={clsx(styles.errorMessage, styles[errorMessageColor])}>
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default FormInputField;