<template>
    <textarea
        class="border p-2 w-full bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded-lg resize-none h-20 focus:ring focus:ring-[#206BDE]"
        :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" :placeholder="placeholder"
        :disabled="disabled">

    </textarea>
</template>

<script>
export default {
    props: {
        modelValue: {
            type: String,
            default: '',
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
}
</script>