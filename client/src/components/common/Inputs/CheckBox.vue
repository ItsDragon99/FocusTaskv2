<template>
    <div class="relative">
        <input :id="label" type="checkbox" :checked="modelValue"
            @change="$emit('update:modelValue', $event.target.checked)"
            :class="customClass + ' checkbox-item peer sr-only'" :disabled="disabled" />
        <label :for="label"
            class="relative flex w-5 h-5 bg-sheet peer-checked:bg-signal peer-checked:border-signal rounded border border-ink/60 ring-offset-2 ring-signal duration-150 peer-active:ring peer-focus-visible:ring-2 cursor-pointer after:absolute after:inset-x-0 after:top-[3px] after:m-auto after:w-1.5 after:h-2.5 after:border-r-2 after:border-b-2 after:border-white after:rotate-45 dark:bg-sheet-dark dark:border-rule-dark"></label>

    </div>
</template>

<script>
export default {
    props: {
        modelValue: {
            type: Boolean,
            default: false,
        },
        label: {
            type: String,
            default: '',
        },
        disabled: {
            type: Boolean,
            default: false,
        },
        customClass: {
            type: String,
            default: '',
        },
    },
}
</script>