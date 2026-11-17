import { getCurrentInstance } from 'vue'
import { MoDialog } from '@l-forge/components'
import type { MoDialogOptions } from '@l-forge/components'

export const useDialog = () => {
  const { appContext } = getCurrentInstance()! || {}
  const showDialog = (params: MoDialogOptions) => {
    const instance = MoDialog(params, appContext)
    return instance
  }
  return {
    showDialog,
  }
}
