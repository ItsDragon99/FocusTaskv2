<template>
    <div>
        <label v-if="labelValue" :for="id" class="mb-1 block text-sm font-semibold text-ink-soft dark:text-muted-dark">{{ labelValue }}</label>
        <textarea :id="id" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)"
            :placeholder="placeholder" :disabled="disabled" :class="inputClasses" :required="required"
            :aria-invalid="!!errorModelValue"></textarea>
        <p v-if="errorModelValue" class="mt-1 text-sm font-medium text-alert dark:text-alert-light">
            {{ $te(errorModelValue) ? $t(errorModelValue) : errorModelValue }}
        </p>
    </div>
</template>

<script>
export default {
    props: {
        modelValue: {
            type: String,
            default: '',
        },
        labelValue: {
            type: String,
            default: '',
        },
        errorModelValue: {
            type: String,
            default: '',
        },
        required: {
            type: Boolean,
            default: false,
        },
        placeholder: {
            type: String,
            default: '',
        },
        disabled: {
            type: Boolean,
            default: false,
        },
    },
    computed: {
        id() {
            return `field-${this.$.uid}`;
        },
        inputClasses() {
            const baseClasses =
                'w-full block min-h-[96px] px-3 py-2 border-2 rounded focus:border-signal focus:bg-sheet dark:focus:bg-sheet-dark focus:outline-none text-ink dark:text-white bg-paper hover:border-[#C2CDDD] dark:bg-paper-dark border-rule dark:border-rule-dark placeholder:text-muted/70';

            const disabledClasses = this.disabled ? 'cursor-not-allowed opacity-60' : '';

            return `${baseClasses}   ${disabledClasses} `;
        },
    },

}
</script>