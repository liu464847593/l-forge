<script setup lang="ts">
import ListViewTable from './components/listViewTable.vue'
import ListViewFilterBar from './components/listViewFilterBar.vue'
import type { FilterButton, RequestParams, RequestResult } from './types'
import type { FormItem } from '@l-forge/components'
import { ref, useTemplateRef } from 'vue'

/**
 * 筛选模型：显式声明，避免通过 $attrs 透传到 el-table（非法 DOM 属性）
 */
const filterModel = defineModel('filterModel', {
  type: Object,
  default: () => ({}),
})

/**
 * 显式声明 props，避免属性泄漏到子组件
 */
const props = withDefaults(
  defineProps<{
    filterButtons?: FilterButton[]
    filterFields?: FormItem[]
    requestHandler?: null | ((params: RequestParams) => Promise<RequestResult>)
  }>(),
  {
    filterButtons: () => [],
    filterFields: () => [],
    requestHandler: null,
  },
)

/**
 * 表格实例引用，用于触发查询 / 重置
 */
const tableRef = useTemplateRef<InstanceType<typeof ListViewTable>>('tableRef')

/**
 * 筛选栏实例引用，用于复用筛选表单校验
 */
const filterBarRef = useTemplateRef<{ validate: () => Promise<boolean> }>('filterBarRef')

/**
 * 查询 loading（查询与重置请求期间为 true）
 */
const queryLoading = ref(false)

/**
 * 校验筛选表单（无校验规则时直接通过）
 */
const validateFilter = async (): Promise<boolean> => {
  if (!filterBarRef.value) return true
  return (await filterBarRef.value.validate()) === true
}

/**
 * 查询统一入口：校验 → 回到第 1 页（可选）→ 重新请求
 * @param reset 是否重置当前页码，默认 true
 * @param options.validate 是否先校验筛选表单，默认 true
 */
const search = async (reset = true, options: { validate?: boolean } = {}) => {
  const needValidate = options.validate ?? true
  if (needValidate) {
    const valid = await validateFilter()
    if (!valid) return
  }
  queryLoading.value = true
  try {
    // search(true)：currentPage 归 1 后请求
    await tableRef.value?.search(reset)
  } catch (error) {
    // 表格内部已清空 tableData 并 rethrow，这里兜住避免 unhandled rejection
    console.warn('[MoListView] 查询失败', error)
  } finally {
    queryLoading.value = false
  }
}

/**
 * 查询按钮：等价 search(true)（含校验）
 */
const handleQuery = () => search(true)

/**
 * 重置按钮：重置后字段被清空，跳过校验
 */
const handleReset = () => search(true, { validate: false })

/**
 * 对外暴露：父组件通过 ref 调用 search 查询
 */
defineExpose({
  search,
})
</script>

<template>
  <list-view-filter-bar
    ref="filterBarRef"
    v-model:filter-model="filterModel"
    :filter-buttons="props.filterButtons"
    :filter-fields="props.filterFields"
    :query-loading="queryLoading"
    @search="handleQuery"
    @reset="handleReset"
  />

  <list-view-table ref="tableRef" v-bind="$attrs" :request-handler="props.requestHandler" />
</template>

<style scoped lang="scss"></style>
