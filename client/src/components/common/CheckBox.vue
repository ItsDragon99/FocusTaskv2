<template>
    <div class="relative">
        <input :id="label" type="checkbox" :checked="modelValue"
            @change="$emit('update:modelValue', $event.target.checked)"
            :class="customClass + ' checkbox-item peer hidden'" :disabled="disabled" />
        <label :for="label"
            class="relative flex w-5 h-5 bg-white peer-checked:bg-[#206BDE] rounded-md border ring-offset-2 ring-[#206BDE] duration-150 peer-active:ring cursor-pointer after:absolute after:inset-x-0 after:top-[3px] after:m-auto after:w-1.5 after:h-2.5 after:border-r-2 after:border-b-2 after:border-white after:rotate-45 dark:bg-gray-800 dark:border-gray-700"></label>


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