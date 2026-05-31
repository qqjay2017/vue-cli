import { ref, type Ref } from 'vue';

export type ToggleReturn = readonly [Ref<boolean>, (value?: boolean) => boolean];

export function useToggle(initialValue = false): ToggleReturn {
  const state = ref(initialValue);

  const toggle = (value = !state.value) => {
    state.value = value;
    return state.value;
  };

  return [state, toggle] as const;
}
