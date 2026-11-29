import { useState, ChangeEvent, FormEvent } from "react";
import { ZodEffects, ZodObject, ZodRawShape } from "zod";
import {
  validateField,
  validateForm,
  validateRefinesForField,
} from "@/shared/constants/validations/validateField";

type ValidationSchema = ZodObject<ZodRawShape> | ZodEffects<ZodObject<ZodRawShape>>;

type FormErrors<T> = Partial<Record<keyof T, string>>;

interface UseValidatedFormParams<T extends object> {
  initialValues: T;
  schema: ValidationSchema;
  onValid: (values: T) => unknown;
  /**
   * Grupos de campos que se validam entre si (ex.: password/confirmPassword
   * via `.refine` no schema). Ao validar um campo do grupo no blur, os
   * demais campos do mesmo grupo também são revalidados.
   */
  crossValidateGroups?: (keyof T)[][];
}

export const useValidatedForm = <T extends object>({
  initialValues,
  schema,
  onValid,
  crossValidateGroups = [],
}: UseValidatedFormParams<T>) => {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const setFieldValue = <K extends keyof T>(field: K, value: T[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleChange =
    (field: keyof T) => (e: ChangeEvent<HTMLInputElement>) => {
      setFieldValue(field, e.target.value as T[keyof T]);
    };

  const validateSingleField = (field: keyof T) => {
    const value = values[field];
    const hasContent =
      typeof value === "string" ? value.trim().length > 0 : Boolean(value);

    if (!hasContent && !submitAttempted) return;

    const formData = values as Record<string, unknown>;
    const baseError = validateField(schema, field as string, formData);
    const refineError = validateRefinesForField(schema, field as string, formData);
    const group = crossValidateGroups.find((fields) => fields.includes(field));

    setErrors((prev) => ({
      ...prev,
      [field]: baseError || refineError,
      ...(group
        ? Object.fromEntries(
            group
              .filter((groupField) => groupField !== field)
              .map((groupField) => [
                groupField,
                validateRefinesForField(schema, groupField as string, formData),
              ]),
          )
        : {}),
    }));
  };

  // Usado pelo BaseForm para bloquear o avanço via Enter quando o campo atual é inválido.
  const validateFieldByElementId = (element: HTMLElement): boolean => {
    const id = element.id as keyof T;
    if (!id || !(id in values)) return true;

    const value = values[id];
    const hasContent = typeof value === "string" ? value.trim().length > 0 : false;
    if (!hasContent) return false;

    const formData = values as Record<string, unknown>;
    const baseError = validateField(schema, id as string, formData);
    const refineError = validateRefinesForField(schema, id as string, formData);
    const error = baseError || refineError;

    if (error) {
      setErrors((prev) => ({ ...prev, [id]: error }));
      return false;
    }

    return true;
  };

  const handleSubmit = async (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault?.();
    setSubmitAttempted(true);

    const validationErrors = validateForm(schema, values as Record<string, unknown>);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors as FormErrors<T>);
      return;
    }

    await onValid(values);
  };

  return {
    values,
    errors,
    setErrors,
    setFieldValue,
    handleChange,
    validateSingleField,
    validateFieldByElementId,
    handleSubmit,
    submitAttempted,
  };
};
