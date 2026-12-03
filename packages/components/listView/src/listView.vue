<script setup lang="ts">
import ListViewTable from './components/listViewTable.vue'
import ListViewFilterBar from './components/listViewFilterBar.vue'
import type { FilterButton, RequestParams, RequestResult } from './types'
import type { FormItem } from '@l-forge/components'
import { ref, useTemplateRef, withDefaults } from 'vue'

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
 * 查询 loading（查询与重置请求期间为 true）
 */
const queryLoading = ref(false)

/**
 * 查询 / 重置统一入口：回到第 1 页并重新请求
 */
const handleQuery = async () => {
  queryLoading.value = true
  try {
    // search(true)：currentPage 归 1 后请求
    await tableRef.value?.search(true)
  } catch (error) {
    // 表格内部已清空 tableData 并 rethrow，这里兜住避免 unhandled rejection
    console.warn('[MoListView] 查询失败', error)
  } finally {
    queryLoading.value = false
  }
}
</script>

<template>
  <list-view-filter-bar
    v-model:filter-model="filterModel"
    :filter-buttons="props.filterButtons"
    :filter-fields="props.filterFields"
    :query-loading="queryLoading"
    @search="handleQuery"
    @reset="handleQuery"
  />

  <list-view-table ref="tableRef" v-bind="$attrs" :request-handler="props.requestHandler" />
</template>

<style scoped lang="scss"></style>
