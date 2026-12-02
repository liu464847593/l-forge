import { defineComponent, type PropType } from 'vue'
import type { FormOption, FormType } from './types'

import Input from './components/input'
import Cascader from './components/cascader'
import Select from './components/select'
import Radio from './components/radio'
import TimePicker from './components/timePicker'
import InputNumber from './components/inputNumber'
import DateTimePicker from './components/dateTimePicker'

const COMPONENT_MAP: Record<FormType, any> = {
  input: Input,
  select: Select,
  radio: Radio,
  cascader: Cascader,
  timePicker: TimePicker,
  inputNumber: InputNumber,
  dateTimePicker: DateTimePicker,
}

export default defineComponent({
  name: 'MoFormGenerate',
  props: {
    modelValue: {
      type: null,
      required: true,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    componentEvents: {
      type: Object,
      default: () => ({}),
    },
    type: {
      type: String as PropType<FormType>,
      required: true,
    },
    options: {
      type: Array as PropType<FormOption[]>,
      default: () => [],
    },
  },
  emits: ['update:modelValue'],
  setup(props, context) {
    const { type } = props
    return () => {
      const Component = COMPONENT_MAP[type]
      if (!Component) {
        console.warn(`Unknown component type: ${type}`)
        return null
      }
      return (
        <Component
          modelValue={props.modelValue}
          disabled={props.disabled}
          options={props.options}
          {...context.attrs}
          componentEvents={props.componentEvents}
          onUpdate:modelValue={(val: any) => context.emit('update:modelValue', val)}
        />
      )
    }
  },
})
