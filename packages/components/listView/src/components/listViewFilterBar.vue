<script setup lang="ts">
import { MoForm, type FormItem } from '@l-forge/components'
import { computed, onMounted, ref, useTemplateRef } from 'vue'
import type { FilterButton } from '../types'
import { isEmpty } from '@l-forge/utils'

const props = withDefaults(
  defineProps<{
    filterButtons?: FilterButton[]
    filterFields?: FormItem[]
    /**
     * 查询按钮 loading，由父级（listView.vue）控制，避免重复提交
     */
    queryLoading?: boolean
  }>(),
  {
    filterButtons: () => [],
    filterFields: () => [],
    queryLoading: false,
  },
)

/**
 * 对外事件：查询 / 重置（由 listView.vue 统一转成表格刷新）
 */
const emit = defineEmits<{
  (e: 'search'): void
  (e: 'reset'): void
}>()

const filterModel = defineModel('filterModel', {
  type: Object,
  default: () => ({}),
})

/**
 * 表单实例引用
 */
const formRef = useTemplateRef<InstanceType<typeof MoForm>>('formRef')

/**
 * 初始值快照：重置时用于判断「清空」还是「恢复初值」
 */
const initialValues = ref<Record<string, any>>({})

/**
 * 记录初始值（以组件挂载时的外部值为初始值）
 */
const snapshotInitialValues = () => {
  const snapshot: Record<string, any> = {}
  props.filterFields.forEach((field) => {
    snapshot[field.prop] = filterModel.value?.[field.prop]
  })
  initialValues.value = snapshot
}
onMounted(snapshotInitialValues)

/**
 * 是否存在校验规则：存在才需要在查询前校验
 */
const hasRules = computed(() => props.filterFields.some((field) => !!field.rules?.length))

/**
 * 校验筛选表单：存在 rules 时才校验
 * @returns 是否校验通过
 */
const validate = async (): Promise<boolean> => {
  if (hasRules.value) {
    // MoForm.validate 返回 Promise<unknown>，用 === true 判定，避免 TS 报错
    const valid = await formRef.value?.validate()
    return valid === true
  }
  return true
}

/**
 * 查询：仅抛出事件，校验与请求统一由 listView 处理
 */
const handleSearch = () => {
  emit('search')
}

/**
 * 重置：初始值为空则清空，否则恢复初始值；随后抛出 reset 事件
 */
const handleReset = () => {
  // 还原 Element Plus 记录的初值 + 清除校验状态
  formRef.value?.resetFields()

  // 按规则显式写回 model
  props.filterFields.forEach((field) => {
    const initial = initialValues.value[field.prop]
    if (isEmpty(initial)) {
      // 初始为空 → 清空
      if (field.prop in filterModel.value) {
        filterModel.value[field.prop] = undefined
      }
    } else {
      // 初始非空 → 恢复初始值
      filterModel.value[field.prop] = initial
    }
  })

  emit('reset')
}

/**
 * 对外暴露：供 listView 复用筛选表单校验
 */
defineExpose({
  validate,
})
</script>

<template>
  <div class="mo-filter clearfix">
    <div class="mo-filter-actions">
      <el-button type="primary" :loading="queryLoading" @click="handleSearch">查询</el-button>
      <el-button v-if="filterFields?.length !== 0" :disabled="queryLoading" @click="handleReset">
        重置
      </el-button>
    </div>

    <div class="mo-filter-buttons">
      <template v-for="button in filterButtons" :key="button.label">
        <component :is="button.render" v-if="button.render" @click="() => button.render" />
        <el-button
          v-else
          :loading="button.loading"
          :type="button.type"
          :icon="button.icon"
          @click="() => button.onClick()"
        >
          {{ button.label }}
        </el-button>
      </template>
    </div>

    <div class="mo-filter-fields">
      <MoForm ref="formRef" v-model="filterModel" :form-items="filterFields" inline />
    </div>
  </div>
</template>

<style scoped lang="scss">
.clearfix::after {
  content: '';
  display: block;
  clear: both;
  visibility: hidden;
  height: 0;
}
.mo-filter-buttons {
  float: left;
  .el-button:last-child {
    margin-right: 12px;
  }
}
.mo-filter-fields {
  :deep(.el-form--inline .el-form-item) {
    margin-right: 12px;
    margin-bottom: 12px;
  }
}
.mo-filter-actions {
  float: right;
  margin-bottom: 12px;
}
</style>
