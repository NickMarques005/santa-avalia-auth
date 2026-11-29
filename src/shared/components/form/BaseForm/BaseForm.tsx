import { FormProvider, UseFormReturn, FieldValues } from "react-hook-form";
import { BaseFormProps } from "./types";
import { useBaseFormHandling } from "./hooks/useBaseFormHandling";

const BaseForm = <TFormValues extends FieldValues = FieldValues>({
  methods,
  onSubmit,
  onValidateField,
  children,
  ...formProps
}: BaseFormProps<TFormValues>) => {
  const { handleSubmit, handleKeyDown } = useBaseFormHandling({
    methods,
    onSubmit,
    onValidateField,
  });

  if (methods) {
    return (
      <FormProvider {...(methods as unknown as UseFormReturn<FieldValues>)}>
        <form {...formProps} onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
          {children}
        </form>
      </FormProvider>
    );
  }

  return (
    <form {...formProps} onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
      {children}
    </form>
  );
};

export default BaseForm;