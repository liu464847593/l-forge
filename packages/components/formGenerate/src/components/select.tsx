import { defineComponent, type PropType } from 'vue'
interface Option {
  label: string
  value: number | string | boolean
}

export default defineComponent({
  name: 'MoSelect',
  props: {
    modelValue: {
      type: [String, Number, Boolean, Object, Array],
      default: null,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    componentEvents: {
      type: Object,
      default: () => ({}),
    },
    options: {
      type: Array as PropType<Option[]>,
      default: () => [],
    },
  },
  emits: ['update:modelValue'],
  setup(props, context) {
    return () => (
      <el-select
        {...{
          'model-value': props.modelValue,
          clearable: true,
          filterable: true,
          disabled: props.disabled,
          ...context.attrs,
        }}
        on={{ ...props.componentEvents }}
        onUpdate:modelValue={(value: any) => context.emit('update:modelValue', value)}
      >
        {props.options.map((option) => {
          return <el-option key={option.value} label={option.label} value={option.value} />
        })}
      </el-select>
    )
  },
})
