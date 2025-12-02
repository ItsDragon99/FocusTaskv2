import { ref, reactive } from 'vue';

export function useFormValidation(schema) {
    const form = ref(schema.parse({}));

    const errors = reactive({});

    const validate = () => {
        Object.keys(errors).forEach((key) => delete errors[key]);

        const result = schema.safeParse(form.value);

        if (!result.success) {
            result.error.issues.forEach((issue) => {
                const field = issue.path[0];
                errors[field] = issue.message;
            });
        }

        return result.success;
    };
    // Back to the schema defaults: blanking every key would turn arrays and ids into invalid strings
    const clear = () => {
        form.value = schema.parse({});
        Object.keys(errors).forEach((key) => delete errors[key]);
    };

    return {
        form,
        errors,
        validate,
        clear
    };
}
