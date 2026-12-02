import type { Props as UCardProps, Slots as UCardSlots } from './UCard.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UCard?: UiloComponentDefault<UCardProps, object, UCardSlots>;
  }
}
