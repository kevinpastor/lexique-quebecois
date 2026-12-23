import { valibotResolver } from "@hookform/resolvers/valibot";
import { type UseFormReturn, type UseFormProps as UseReactHookFormFormProps, useForm as useReactHookFormForm } from "react-hook-form";
import { type BaseIssue, type BaseSchema, type BaseSchemaAsync, type InferInput } from "valibot";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Schema = BaseSchema<any, any, BaseIssue<any>> | BaseSchemaAsync<any, any, BaseIssue<any>>;

export interface UseFormProps<TSchema extends Schema> extends Omit<UseReactHookFormFormProps<InferInput<TSchema>>, "resolver"> {
    schema: TSchema;
}

export const useForm = <TSchema extends Schema>({ schema, ...formProps }: UseFormProps<TSchema>): UseFormReturn<InferInput<TSchema>> => (
    useReactHookFormForm({
        ...formProps,
        resolver: valibotResolver(schema)
    })
);
