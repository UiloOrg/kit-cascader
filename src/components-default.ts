import type {
  Emits as UCascaderEmits,
  Props as UCascaderProps,
  Slots as UCascaderSlots,
} from './UCascader.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UCascader?: UiloComponentDefault<UCascaderProps, UCascaderEmits, UCascaderSlots>;
  }
}
