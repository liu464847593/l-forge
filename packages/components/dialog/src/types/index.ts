import type { AppContext, ComponentInternalInstance, VNode } from 'vue'

export interface IMoDialog {
  _context: AppContext | null
  (options: any, appContext?: AppContext | null): ComponentInternalInstance
}
export interface MoDialogOptions {
  id: string
  title?: string
  footer?: boolean
  showCancelButton?: boolean
  confirmButtonText?: boolean
  render?: () => VNode
}
