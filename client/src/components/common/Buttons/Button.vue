<template>
    <button :type="type" @click="action" :class="buttonClasses"
        class="w-full flex items-center justify-center font-bold text-white py-3 px-6 rounded-lg transition duration-300 transform hover:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
        <slot></slot>
        {{ title }}
    </button>
</template>

<script>
export default {
    props: {
        mode: {
            type: String,
            required: true
        },
        title: {
            type: String,
            required: false,
            default: ''
        },
        action: {
            type: Function,
            required: false
        },
        type: {
            type: String,
            required: false,
            default: 'button'
        }
    },
    computed: {
        buttonClasses() {
            const styles = {
                primary: 'bg-[#206BDE] hover:bg-[#4785e5] focus:ring-[#c0d5f6]',
                secondary: 'bg-[#3c20de] hover:bg-[#7966e9] focus:ring-[#a2e0dd]',
                neutral: 'bg-[#a320de] hover:bg-[#c470ea] focus:ring-[#e5c0f6]',
                success: 'bg-[#339793] hover:bg-[#5ec8c4] focus:ring-[#a2e0dd]',
                warning: 'bg-[#EDA145] hover:bg-[#eaa570] focus:ring-[#f6d8c0]',
                destroy: 'bg-[#d22b51] hover:bg-[#db5070] focus:ring-[#f3c2cd]',
                default: 'bg-[#444655] hover:bg-[#6d7088] focus:ring-[#9fa1b2]',
            };
            return styles[this.mode] || styles.default;
        }
    },
};
</script>
