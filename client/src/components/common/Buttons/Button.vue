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
                primary: 'bg-[#206BDE] hover:bg-[#2082de] focus:ring-blue-500',
                secondary: 'bg-[#637D92] hover:bg-[#7a93a8] focus:ring-gray-500',
                neutral: 'bg-[#726C6C] hover:bg-[#857878] focus:ring-neutral-500',
                success: 'bg-[#0B7B69] hover:bg-[#0d8c79] focus:ring-green-500',
                warning: 'bg-[#EDA145] hover:bg-[#f0b15f] focus:ring-yellow-500',
                destroy: 'bg-[#C03744] hover:bg-[#d04a57]',
                default: 'bg-gray-500 hover:bg-gray-700 focus:ring-gray-400'
            };
            return styles[this.mode] || styles.default;
        }
    },
};
</script>
