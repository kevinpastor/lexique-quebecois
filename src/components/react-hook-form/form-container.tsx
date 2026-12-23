import { type PropsWithChildren, type ReactNode } from "react";
import { FormProvider, type SubmitHandler } from "react-hook-form";
import { type InferOutput } from "valibot";

import { type Schema, type UseFormProps, useForm } from "./use-form";

interface Props<TSchema extends Schema> {
    useFormProps: UseFormProps<TSchema>;
    onSuccess: SubmitHandler<InferOutput<TSchema>>;
}

export const FormContainer = <TSchema extends Schema>({
    useFormProps,
    onSuccess,
    children
}: PropsWithChildren<Props<TSchema>>): ReactNode => {
    const methods = useForm(useFormProps);
    const { handleSubmit } = methods;

    return (
        <FormProvider {...methods}>
            <form
                // eslint-disable-next-line @typescript-eslint/no-misused-promises
                onSubmit={handleSubmit(onSuccess)}
                noValidate
            >
                {children}
            </form>
        </FormProvider>
    );
};
