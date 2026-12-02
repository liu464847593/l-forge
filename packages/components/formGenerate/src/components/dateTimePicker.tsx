import { defineComponent } from 'vue'

export default defineComponent({
  name: 'MoDateTimePicker',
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
      <el-date-picker
        {...{
          modelValue: props.modelValue,
          disabled: props.disabled,
          type: 'datetime',
          showNow: false,
          format: 'YYYY-MM-DD HH:mm:ss',
          valueFormat: 'YYYY-MM-DD HH:mm:ss',
          ...context.attrs,
        }}
        on={{ ...props.componentEvents }}
        onUpdate:modelValue={(value: any) => context.emit('update:modelValue', value)}
      ></el-date-picker>
    )
  },
})
