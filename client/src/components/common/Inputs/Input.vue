<template>
  <div>
    <label class="font-medium dark:text-gray-300">{{ labelValue }}</label>
    <input :disabled="disabled" :type="type" :value="modelValue" :required="required"
      @input="$emit('update:modelValue', $event.target.value)" :class="inputClasses + customClass"
      :placeholder="placeholder" />
    <p v-if="errorModelValue" class="text-red-500 dark:text-red-400 text-sm mt-1">
      {{ errorModelValue }}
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
    errorModelValue: {
      type: String,
      default: '',
    },
    labelValue: {
      type: String,
      default: '',
      required: false
    },
    type: {
      type: String,
      default: 'text',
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
    customClass: {
      type: String,
      default: '',
    },
  },

  computed: {
    inputClasses() {
      const baseClasses =
        'block w-full h-10 px-3 py-2 border rounded-lg transition-all duration-500 focus:ring focus:ring-blue-500 focus:outline-none text-black dark:text-white bg-gray-200 dark:bg-gray-800 border-gray-400 dark:border-gray-700 ';

      const stylesByType = {
        text: 'text-base',
        password: 'text-base',
        email: 'text-base',
        number: 'text-base',
        color: 'w-full p-1 cursor-pointer rounded-md',
        date: 'text-base',
        datetime: 'text-base',
        time: 'text-base',
        checkbox: 'checkbox-item peer hidden',
        radio: 'w-20 h-auto text-blue-600 border-gray-400 rounded-full focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 cursor-pointer',
        file: 'w-full flex items-center justify-center px-3 py-2 border rounded-lg cursor-pointer text-black dark:text-white bg-gray-300 dark:bg-gray-700  focus:ring-2 focus:ring-blue-500 focus:outline-none file:bg-gray-300 dark:file:bg-gray-700 file:text-black dark:file:text-white transition-all duration-200',
      };

      const disabledClasses = this.disabled ? 'cursor-not-allowed opacity-50 hover:bg-gray-300 dark:hover:bg-gray-600' : '';

      return `${baseClasses} ${stylesByType[this.type] || stylesByType.text} ${disabledClasses} ${this.customClass}`;
    },
  },

};
</script>
