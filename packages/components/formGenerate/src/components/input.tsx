import { defineComponent } from 'vue'

export default defineComponent({
  name: 'MoInput',
  props: {
    modelValue: {
      type: [String, Number],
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
      <el-input
        {...{
          'model-value': props.modelValue,
          clearable: true,
          disabled: props.disabled,
          ...context.attrs,
        }}
        on={{ ...props.componentEvents }}
        onUpdate:modelValue={(value: string | number) => context.emit('update:modelValue', value)}
      ></el-input>
    )
  },
})
