import { defineComponent } from 'vue'

export default defineComponent({
  name: 'MoTimePicker',
  props: {
    modelValue: {
      type: [String, Number, Date, Array],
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
      <el-time-picker
        {...{
          'model-value': props.modelValue,
          disabled: props.disabled,
          ...context.attrs,
        }}
        on={{ ...props.componentEvents }}
        onUpdate:modelValue={(value: any) => context.emit('update:modelValue', value)}
      ></el-time-picker>
    )
  },
})
