<template>
  <div>
    <input :disabled="disabled" :type="type" :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)" :class="inputClasses+ customClass" :placeholder="placeholder" />
  </div>
</template>

<script>
export default {
  props: {
    modelValue: {
      type: String,
      default: '',
    },
    type: {
      type: String,
      default: 'text',
    },
    placeholder: {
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

  computed: {
    inputClasses() {
      const baseClasses = 'border p-2 w-full bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded-lg h-10 focus:ring focus:ring-[#206BDE] focus:outline-none transition-colors duration-300 ease-in-out';

      const stylesByType = {
        text: 'text-base',
        password: 'text-base',
        email: 'text-base',
        number: 'text-base',
        color: 'h-10',
        date: 'text-base',
        datetime: 'text-base',
        time: 'text-base',
        c: 'text-base',
      };

      const disabledClasses = this.disabled ? 'bg-gray-300 cursor-not-allowed' : '';

      return `${baseClasses} ${stylesByType[this.type] || 'text-base'} ${disabledClasses}`;
    },
  },
};
</script>