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
    const clear = () => {
        Object.keys(form.value).forEach(key => form.value[key] = "");
    }

    return {
        form,
        errors,
        validate,
        clear
    };
}
