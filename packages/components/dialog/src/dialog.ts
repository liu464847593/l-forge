import { createVNode, isRef, render } from 'vue'
import type { AppContext } from 'vue'
import DialogConstructor from './index.vue'
import { isNotEmpty } from '@l-forge/utils'
import type { MoDialogOptions } from './types'

const dialogInstance = new Map()
const genContainer = () => {
  return document.createElement('div')
}
const initInstance = (props: any, container: HTMLElement, appContext: AppContext | null = null) => {
  const vnode = createVNode(
    DialogConstructor,
    props,
    typeof props.render === 'function'
      ? {
          default: props.render,
        }
      : null,
  )
  vnode.appContext = appContext
  render(vnode, container)
  document.body.appendChild(container.firstElementChild!)
  return vnode.component
}
const showDialog = (options: any, appContext?: AppContext | null) => {
  const container = genContainer()
  options.onVanish = () => {
    render(null, container)
    dialogInstance.delete(options.id)
  }
  const instance = initInstance(options, container, appContext)
  const exposed = instance!.exposed
  for (const prop in exposed) {
    if (isNotEmpty(exposed[prop])) {
      if (isRef(exposed[prop])) {
        exposed[prop].value = options[prop]
      } else {
        exposed[prop] = options[prop]
      }
    }
  }
  exposed!.visible.value = true
  dialogInstance.set(options.id, instance)
  return instance
}
const Dialog = (options: MoDialogOptions, appContext?: AppContext | null) => {
  if (dialogInstance.has(options.id)) {
    return dialogInstance.get(options.id)
  }
  return showDialog(options, appContext)
}
export default Dialog
