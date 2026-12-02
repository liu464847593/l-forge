import { defineComponent } from 'vue'

export default defineComponent({
  name: 'MoCascader',
  props: {
    modelValue: {
      type: [String, Number, Array],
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
      type: Array,
      default: () => [],
    },
  },
  emits: ['update:modelValue'],
  setup(props, context) {
    return () => (
      <el-cascader
        {...{
          'model-value': props.modelValue,
          clearable: true,
          filterable: true,
          options: props.options,
          disabled: props.disabled,
          ...context.attrs,
        }}
        on={{ ...props.componentEvents }}
        onUpdate:modelValue={(value: any) => context.emit('update:modelValue', value)}
      ></el-cascader>
    )
  },
})
