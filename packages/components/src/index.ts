import type { App, Plugin } from 'vue';
import VButton from './VButton.vue';

export { VButton };
export type { VButtonProps } from './types';

const components = [VButton];

export const Vue3LibraryComponents: Plugin = {
  install(app: App) {
    components.forEach((component) => {
      app.component(component.name ?? 'VButton', component);
    });
  }
};

export default Vue3LibraryComponents;
