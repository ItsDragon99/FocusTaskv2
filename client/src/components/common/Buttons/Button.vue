<template>
    <button :type="type" @click="action" :class="buttonClasses">
        <slot></slot>
        {{ title }}
    </button>
</template>

<script>
import { buttonClass } from './buttonStyles';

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
            return buttonClass(this.mode);
        }
    },
};
</script>
