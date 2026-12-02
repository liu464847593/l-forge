import { defineComponent } from 'vue'

export default defineComponent({
  name: 'MoInputNumber',
  props: {
    modelValue: {
      type: [Number],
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
  },
  emits: ['update:modelValue'],
  setup(props, context) {
    return () => (
      <el-input-number
        {...{
          'model-value': props.modelValue,
          disabled: props.disabled,
          ...context.attrs,
        }}
        on={{ ...props.componentEvents }}
        onUpdate:modelValue={(value: number | null) => context.emit('update:modelValue', value)}
      ></el-input-number>
    )
  },
})
