<script setup lang="ts">
import {
  ref,
  computed,
  onMounted,
  watch,
  onBeforeUnmount,
  nextTick,
  useTemplateRef,
  useAttrs,
} from 'vue'
import SortTable from './sortTable.vue'
import RenderColumnContent from './renderColumnContent.vue'

import type { TableColumn, RequestResult, RequestParams } from '../types'
import type { TableInstance } from 'element-plus'
import { Setting } from '@element-plus/icons-vue'

interface Props {
  virtual?: boolean
  showMenu?: (row: Record<string, any>) => boolean
  showOverflowTooltip?: boolean
  tableName?: string
  showColumnSetting?: boolean
  rowKey?: string
  showPage?: boolean
  requestHandler?: null | (({ pageSize, currentPage }: RequestParams) => Promise<RequestResult>)
  validatePermission?: (permission: string | undefined) => boolean
}

const selection = defineModel('selection', {
  type: Array,
  default: () => [],
})
const total = ref(0)
const loading = ref(false)
const tableColumns = defineModel<TableColumn[]>('tableColumns', {
  type: Array,
  default: () => [],
})
const pageSize = defineModel<number>('pageSize', { default: 15 })
const currentPage = defineModel<number>('currentPage', { default: 1 })
const tableData = defineModel<Record<string, any>[]>('tableData', { default: () => [] })
const props = withDefaults(defineProps<Props>(), {
  showOverflowTooltip: true,
  rowKey: 'id',
  showPage: false,
  contextMenus: null,
  showMenu: () => false,
  tableName: '',
  requestHandler: null,
  validatePermission: () => true,
})
const emits = defineEmits<{
  'row-click': [row: Record<string, any>]
}>()
const tableRef = useTemplateRef<TableInstance>('table')
const sortTableRef = useTemplateRef<InstanceType<typeof SortTable>>('sortTable')
const tableWrapperRef = useTemplateRef<HTMLDivElement>('table-wrapper')

defineOptions({ inheritAttrs: false })
const isShow = ref(false)
const options: any = ref({
  minWidth: 100,
  zIndex: 10000,
})
const openDrawer = ref(false)
const sortColumnKey = 'sortColumn_' + props.tableName
const currentRowKey = ref('')
const currentRow = ref<Record<string, any>>({})
const attrs = useAttrs()

const treeChildrenKey = computed(() => {
  const tp = (attrs as any)['tree-props']
  return tp?.children || 'children'
})

const findRowRecursive = (data: any[], value: string): any => {
  for (const item of data) {
    if (item[props.rowKey] === value) return item
    const children = item[treeChildrenKey.value]
    if (Array.isArray(children)) {
      const found = findRowRecursive(children, value)
      if (found) return found
    }
  }
  return null
}

watch(
  () => tableData.value,
  (val) => {
    if (currentRowKey.value && val.length) {
      const row = findRowRecursive(val, currentRowKey.value)
      if (row) {
        nextTick(() => {
          tableRef.value?.setCurrentRow(row)
        })
      }
    }
  },
)

const handleRowClick = (row: any) => {
  currentRow.value = row
  currentRowKey.value = row[props.rowKey]
  emits('row-click', row)
}
// 右键获取唯一值存留
const handleROwContextMenu = (val: any) => {
  currentRow.value = val
  currentRowKey.value = val[props.rowKey]
}

const contextmenuHandler = (e: any) => {
  if (typeof props.showMenu === 'function' && !props.showMenu(currentRow.value)) return
  isShow.value = true
  options.value.x = e.clientX
  options.value.y = e.clientY
}

const sortTableChange = (data: TableColumn[]) => {
  dataToTableColumns(data)
  const result = data.map((item) => {
    return {
      prop: item.prop,
      label: item.label,
      show: item.show,
    }
  })
  localStorage.setItem(sortColumnKey, JSON.stringify(result))
}
const dataToTableColumns = (columns: TableColumn[]) => {
  const map: Record<string, TableColumn> = {}
  columns.map((item: TableColumn) => {
    map[item.prop] = item
  })
  tableColumns.value.map((item) => {
    if (map[item.prop]) {
      item.show = map[item.prop]!.show
    }
  })
}
const selectionChange = (arr: any) => {
  selection.value = arr
}
onMounted(() => {
  const sortColumn = localStorage.getItem(sortColumnKey)
  if (sortColumn) {
    dataToTableColumns(JSON.parse(sortColumn))
  }
})
const sortColumns = computed(() => {
  return tableColumns.value.filter((item) => item.show !== false)
})

const sizeChange = (value: number) => {
  pageSize.value = value
  search()
}
const currentChange = (value: number) => {
  currentPage.value = value
  search(false)
}
const settingClick = () => {
  openDrawer.value = true
}
/**
 * 请求table数据
 * @param reset 是否重置当前页码
 */
const search = async (reset = true) => {
  if (typeof props.requestHandler !== 'function') return ''
  loading.value = true
  if (reset) {
    currentPage.value = 1
  }
  try {
    const result = await props.requestHandler({
      pageSize: pageSize.value,
      currentPage: currentPage.value,
    })
    tableData.value = result.items
    total.value = result.total
  } catch (e: any) {
    tableData.value = []
    throw new Error(e)
  } finally {
    loading.value = false
  }
}
const beforeDrawerClose = (done: () => void) => {
  sortTableRef?.value?.resetState()
  done()
}

const handleClickOutside = (e: MouseEvent) => {
  const target = e.target as Node

  // 如果点击在表格内，不清空
  if (tableWrapperRef.value?.contains(target)) {
    return
  }

  // 向上查找最近的弹框容器
  let container: HTMLElement | null = tableWrapperRef.value
  while (container && !container.classList.contains('dialog-wrapper')) {
    container = container.parentElement
  }

  // 如果找到了弹框容器，且点击在弹框之外，不清空
  if (container && !container.contains(target)) {
    return
  }

  // 其他情况清空选中
  currentRowKey.value = ''
  tableRef.value?.setCurrentRow({})
  emits('row-click', {})
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

defineExpose({
  search,
  tableRef,
  loading,
})
</script>

<template>
  <div class="mo-table">
    <div ref="table-wrapper" class="table-wrapper">
      <el-table
        ref="table"
        v-loading="loading"
        v-bind="$attrs"
        :data="tableData"
        style="width: 100%"
        :row-key="rowKey"
        :show-overflow-tooltip="showOverflowTooltip"
        border
        @contextmenu="contextmenuHandler"
        @row-contextmenu="handleROwContextMenu"
        @row-click="handleRowClick"
        @selection-change="selectionChange"
      >
        <el-table-column v-for="item in sortColumns" :key="item.prop" v-bind="item">
          <template
            v-if="item.render && typeof item.render === 'function'"
            #default="{ row, column, $index }"
          >
            <RenderColumnContent :item="item" :row="row" :column="column" :index="$index" />
          </template>
        </el-table-column>

        <!--设置动态列-->
        <el-table-column v-if="showColumnSetting" width="80px">
          <template #header>
            <el-icon class="setting" @click="settingClick"><Setting /></el-icon>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div v-if="showPage" class="pagination-wrapper">
      <el-pagination
        v-model:page-size="pageSize"
        v-model:current-page="currentPage"
        :page-sizes="[15, 50, 100]"
        background
        layout="total, sizes, prev, pager, next"
        :total="total"
        @size-change="sizeChange"
        @current-change="currentChange"
      />
    </div>
  </div>

  <el-drawer
    v-model="openDrawer"
    title="表格显示设置"
    :size="320"
    :before-close="beforeDrawerClose"
    header-class="drawer-table-header"
    body-class="drawer-table-body"
  >
    <sort-table
      ref="sortTable"
      :data="tableColumns"
      :table-name="tableName"
      @change="sortTableChange"
      @close="openDrawer = false"
    ></sort-table>
  </el-drawer>
</template>

<style scoped lang="scss">
.mo-table {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.table-wrapper {
  flex: 1;
  min-height: 0;
}
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}
.setting {
  cursor: pointer;
}
:global(.drawer-table-header) {
  padding: 10px 20px;
  margin-bottom: 0;
  background-color: var(--main-bg-color);
  color: #ffffff;
}
:global(.drawer-table-body) {
  color: #ffffff;
  background-color: var(--main-bg-color);
}
</style>
