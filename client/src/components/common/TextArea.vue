<template>
    <textarea class="" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)"
        :placeholder="placeholder" :disabled="disabled" :class="inputClasses" :required="required">
        </textarea>
</template>

<script>
export default {
    props: {
        modelValue: {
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
        inputClasses() {
            const baseClasses =
                'w-full block h-10 px-3 border rounded-lg transition-all duration-500 focus:ring focus:ring-blue-500 focus:outline-none text-black dark:text-white bg-gray-200 dark:bg-gray-800 border-gray-400 dark:border-gray-700';

            const disabledClasses = this.disabled ? 'dark:hover:bg-gray-700 hover:bg-gray-200 cursor-not-allowed opacity-50' : '';

            return `${baseClasses}   ${disabledClasses} ${this.customClass}`;
        },
    },

}
</script>