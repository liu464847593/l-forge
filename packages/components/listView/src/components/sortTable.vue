<script setup lang="ts">
import { ref, watch } from 'vue'
import type { TableColumn } from '../types'
interface Props {
  data: TableColumn[]
  tableName?: string
}
interface Header {
  prop: string
  label: string
  show?: boolean
}
const props = defineProps<Props>()
const emits = defineEmits(['change', 'close'])

const header = ref<Header[]>([])
const sortColumnKey = 'sortColumn_' + props.tableName
const switchChange = () => {
  emits('change', JSON.parse(JSON.stringify(header.value)))
  emits('close')
}
const cancel = () => {
  resetState()
  emits('close')
}
const resetState = (val: TableColumn[] = props.data) => {
  const sortColumn = localStorage.getItem(sortColumnKey)
  const parseSortColumn = ref([])
  if (sortColumn) {
    // 获取localstorage的数据拼接后再返回
    const result: TableColumn[] = []
    const map: Record<string, TableColumn> = {}
    parseSortColumn.value = JSON.parse(sortColumn)
    parseSortColumn.value.map((item: TableColumn) => {
      map[item.prop] = item
    })
    val.map((item) => {
      const newItem = { ...item }
      if (map[newItem.prop]) {
        newItem.show = map[newItem.prop]!.show
      }
      result.push(newItem)
    })
    return (header.value = result)
  }
  header.value = val.map((item) => {
    if (item.show !== false) {
      item.show = true
    }
    return {
      ...item,
    }
  })
}
defineExpose({
  resetState,
})

watch(
  props.data,
  (val) => {
    resetState(val)
  },
  { immediate: true },
)
</script>

<template>
  <div class="wrapper">
    <!--  <div class="header">-->
    <!--    <div class="header__left">表头设置</div>-->
    <!--    <div>恢复默认</div>-->
    <!--  </div>-->

    <div class="container-wrapper">
      <div v-for="item in header" :key="item.prop" class="container">
        <div class="container__name">{{ item.label }}</div>
        <el-switch v-model="item.show" />
      </div>
    </div>

    <div class="operate-wrapper">
      <el-button class="operate_button" @click="switchChange">确定</el-button>
      <el-button class="operate_button" @click="cancel">取消</el-button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrapper {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  height: 100%;
}
.container-wrapper {
  flex: 1;
}
.header {
  display: flex;
  margin-bottom: 5px;
}
.header__left {
  flex: 1;
}
.container {
  display: flex;
  align-items: center;
}
.container__name {
  flex: 1;
}
.operate-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}
.operate_button {
  width: 100%;
  margin-bottom: 10px;
  background-color: var(--main-bg-color);
  color: #ffffff;
  border-color: #4e4e4e;
}
</style>
