import { defineComponent, type PropType } from 'vue'
interface Option {
  label: string
  value: number | string | boolean
}

export default defineComponent({
  name: 'MoInput',
  props: {
    modelValue: {
      type: [String, Number, Boolean],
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
      <el-radio-group
        {...{
          'model-value': props.modelValue,
          disabled: props.disabled,
          ...context.attrs,
        }}
        on={{ ...props.componentEvents }}
        onUpdate:modelValue={(value: string | number | boolean) =>
          context.emit('update:modelValue', value)
        }
      >
        {props.options.map((option) => {
          return (
            <el-radio value={option.value} key={option.label}>
              {option.label}
            </el-radio>
          )
        })}
      </el-radio-group>
    )
  },
})
