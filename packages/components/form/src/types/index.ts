import type { VNode, ComputedRef } from 'vue'
import type { FormItemRule } from 'element-plus/es/components/form/src/types'
import type { FormType, FormOption } from '@l-forge/components/formGenerate'

export interface FormItem {
  prop: string
  label: string
  type?: FormType
  options?: FormOption[] | ComputedRef<FormOption[]>
  componentProps?: Record<string, any> // 组件的props
  componentEvents?: Record<string, any> // 组件的方法
  render?: (item: any) => VNode
  rules?: FormItemRule[]
}
export type { FormOption }
