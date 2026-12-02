export interface FormOption extends Record<string, unknown> {
  label?: string
  value?: any
  disabled?: boolean
  children?: FormOption[]
}
export type FormType =
  | 'input'
  | 'select'
  | 'radio'
  | 'cascader'
  | 'timePicker'
  | 'inputNumber'
  | 'dateTimePicker'
