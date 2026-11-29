import { useCallback } from "react";
import { FieldValues, UseFormReturn } from "react-hook-form";

interface UseBaseFormParams<TFormValues extends FieldValues> {
  methods?: UseFormReturn<TFormValues>;
  onSubmit?: (values: TFormValues) => void | Promise<void>;
  onValidateField?: (element: HTMLElement) => boolean;
}

export const useBaseFormHandling = <TFormValues extends FieldValues>({
  methods,
  onSubmit,
  onValidateField,
}: UseBaseFormParams<TFormValues>) => {
  const handleSubmit = methods
    ? methods.handleSubmit(async (values: TFormValues) => {
        if (onSubmit) await onSubmit(values);
      })
    : (e: React.FormEvent) => {
        e.preventDefault();
        if (onSubmit) onSubmit?.({} as TFormValues);
      };

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLFormElement>) => {
      if (e.key !== "Enter") return;

      const form = e.currentTarget;
      const inputs = Array.from(
        form.querySelectorAll<HTMLElement>(
          'input:not([disabled]):not([type="checkbox"]):not([type="radio"]), select:not([disabled]), textarea:not([disabled])'
        )
      );

      const index = inputs.indexOf(e.target as HTMLElement);
      if (index === -1) return;

      if (index < inputs.length - 1) {
        e.preventDefault();

        // Se há validação e o campo atual falha, não avança
        if (onValidateField && !onValidateField(e.target as HTMLElement)) return;

        inputs[index + 1].focus();
      }
      // último input: deixa o submit acontecer normalmente
    },
    [onValidateField]
  );

  return { handleSubmit, handleKeyDown };
};