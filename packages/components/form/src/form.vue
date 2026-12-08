<script setup lang="tsx">
import { useAttrs, ref, unref, defineModel, Transition } from 'vue'
import type { FormItem } from './types'
import type { ElForm } from 'element-plus'
import { MoFormGenerate } from '@l-forge/components/formGenerate'
interface Props {
  formItems?: FormItem[]
  labelWidth?: string | number
}
interface Model {
  [key: string]: any
}
const model = defineModel<Model>({
  default: () => ({}),
  required: true,
})
const attrs = useAttrs()
const props = withDefaults(defineProps<Props>(), {
  formItems: () => [],
  labelWidth: '',
})
const formRef = ref<InstanceType<typeof ElForm>>()

/**
 * 表单校验
 */
const validate = () => {
  return new Promise((resolve) => {
    formRef?.value?.validate((valid) => {
      resolve(valid)
    })
  })
}

/**
 * 重置表单
 */
const resetFields = () => {
  formRef?.value?.resetFields()
}

const renderComponent = (item: FormItem) => {
  if (item.render && typeof item.render === 'function') {
    return item.render(item)
  }
  if (!item.type) return

  const componentProps = { ...item.componentProps }
  const options = unref(item.options) || []
  let disabled = componentProps.disabled
  if (typeof componentProps.disabled === 'function') {
    disabled = componentProps.disabled()
  }
  delete componentProps.disabled
  return (
    <MoFormGenerate
      modelValue={model.value[item.prop as keyof typeof model.value]}
      onUpdate:modelValue={(v) => (model.value[item.prop] = v)}
      disabled={disabled}
      {...componentProps}
      type={item.type}
      options={options}
      componentEvents={item.componentEvents}
    />
  )
}
const renderForm = () => {
  return (
    <el-form
      model={model}
      class="common-form"
      label-width={props.labelWidth}
      ref={formRef}
      {...attrs}
    >
      {props.formItems.map((item) => {
        return (
          <el-form-item prop={item.prop} rules={item.rules} key={item.label}>
            <div class="mo-form-item__content">
              <Transition name="mo-form-item__content__label-trans">
                {model.value[item.prop as keyof typeof model.value] ? (
                  <span class="mo-form-item__content__label">{item.label}</span>
                ) : null}
              </Transition>
              {renderComponent(item)}
            </div>
          </el-form-item>
        )
      })}
    </el-form>
  )
}
defineExpose({
  validate,
  resetFields,
})
defineOptions({
  inheritAttrs: false,
})
</script>

<template>
  <renderForm />
</template>

<style lang="scss">
.mo-form-item__content__label-trans {
  &-enter-from {
    opacity: 0;
  }

  &-enter-active {
    transition: all 0.2s;
  }
  &-leave-active {
    transition: all 0.2s;
  }
  &-leave-to {
    opacity: 0;
  }
}
</style>
<style scoped lang="scss">
:deep(.mo-form-item__content) {
  position: relative;
}
:deep(.mo-form-item__content__label) {
  position: absolute;
  top: 0;
  left: 10px;
  z-index: 1;
  font-size: 12px;
  line-height: 12px;
  color: #999;
  white-space: nowrap;
  transform: translateY(-50%) scale(0.9);
  background-color: #ffffff;
}
</style>
