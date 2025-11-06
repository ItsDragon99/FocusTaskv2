<template>
  <div>
    <label v-if="labelValue" :for="id" class="mb-1 block text-sm font-semibold text-ink-soft dark:text-muted-dark">{{ labelValue }}</label>
    <input :id="id" :disabled="disabled" :type="type" :value="modelValue" :required="required"
      :aria-invalid="!!errorModelValue" :aria-describedby="errorModelValue ? `${id}-error` : undefined"
      @input="$emit('update:modelValue', $event.target.value)" :class="[inputClasses, errorModelValue && '!border-alert']"
      :placeholder="placeholder" />
    <p v-if="errorModelValue" :id="`${id}-error`" class="mt-1 text-sm font-medium text-alert dark:text-alert-light">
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
        'block w-full h-10 px-3 py-2 border-2 rounded focus:border-signal focus:bg-sheet dark:focus:bg-sheet-dark focus:outline-none text-ink placeholder:text-muted/70 dark:text-white bg-paper hover:border-[#C2CDDD] dark:bg-paper-dark border-rule dark:border-rule-dark dark:placeholder:text-muted-dark/70 ';

      const stylesByType = {
        text: 'text-base',
        password: 'text-base',
        email: 'text-base',
        number: 'text-base',
        color: 'w-full p-1 cursor-pointer',
        date: 'text-base',
        datetime: 'text-base',
        time: 'text-base',
        checkbox: 'checkbox-item peer hidden',
        radio: 'w-20 h-auto accent-signal cursor-pointer',
        file: '!h-auto py-1.5 text-sm cursor-pointer text-muted dark:text-muted-dark file:mr-3 file:rounded file:border-0 file:bg-rack file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-ink dark:file:bg-white/10 dark:file:text-white',
      };

      const disabledClasses = this.disabled ? 'cursor-not-allowed opacity-60' : '';

      return `${baseClasses} ${stylesByType[this.type] || stylesByType.text} ${disabledClasses} ${this.customClass}`;
    },
    id() {
      return `field-${this.$.uid}`;
    },
  },

};
</script>
