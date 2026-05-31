import {
  onBeforeUnmount,
  toValue,
  watch,
  type MaybeRefOrGetter,
  type WatchStopHandle
} from 'vue';

type Target = EventTarget | null | undefined;

export function useEventListener(
  target: MaybeRefOrGetter<Target>,
  type: string,
  listener: EventListenerOrEventListenerObject,
  options?: AddEventListenerOptions
): () => void {
  let cleanup = () => {};
  let stop: WatchStopHandle | undefined;

  const register = (element: Target) => {
    cleanup();

    if (!element) {
      cleanup = () => {};
      return;
    }

    element.addEventListener(type, listener, options);
    cleanup = () => element.removeEventListener(type, listener, options);
  };

  stop = watch(() => toValue(target), register, { immediate: true, flush: 'post' });

  onBeforeUnmount(() => {
    cleanup();
    stop?.();
  });

  return () => {
    cleanup();
    stop?.();
  };
}
