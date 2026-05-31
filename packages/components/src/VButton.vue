<script setup lang="ts">
import { computed } from 'vue';
import { isString } from '@vue3-library/utils';
import type { VButtonProps } from './types';

const props = withDefaults(defineProps<VButtonProps>(), {
  variant: 'primary',
  disabled: false
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const classes = computed(() => ['v-button', `v-button--${props.variant}`]);

function handleClick(event: MouseEvent) {
  if (!props.disabled) {
    emit('click', event);
  }
}
</script>

<template>
  <button
    type="button"
    :class="classes"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot>{{ isString(label) ? label : 'Button' }}</slot>
  </button>
</template>

<style scoped>
.v-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.v-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.v-button--primary {
  color: #fff;
  background: #42b883;
  border-color: #42b883;
}

.v-button--secondary {
  color: #2c3e50;
  background: #fff;
  border-color: #dcdfe6;
}
</style>
