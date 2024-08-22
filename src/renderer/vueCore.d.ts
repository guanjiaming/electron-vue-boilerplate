import { TimInstance } from './pages/main/plugin/tim';

declare module '@vue/runtime-core' {
  export interface ComponentCustomProperties {
    $tim: TimInstance
  }
}
