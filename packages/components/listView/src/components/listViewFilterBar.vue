<script setup lang="ts">
import { MoForm, type FormItem } from '@l-forge/components'
import { type Component, type VNode, withDefaults } from 'vue'
import { type ButtonType } from 'element-plus'

interface FilterButton {
  label: string
  onClick: () => void
  render?: () => VNode
  loading?: boolean
  type?: ButtonType
  icon?: string | Component
}

const props = withDefaults(
  defineProps<{
    filterButtons?: FilterButton[]
    filterFields?: FormItem[]
  }>(),
  {
    filterButtons: () => [],
    filterFields: () => [],
  },
)

const filterModel = defineModel('filterModel', {
  type: Object,
  default: () => ({}),
})
</script>

<template>
  <div class="mo-filter">
    <div class="mo-filter-actions">
      <el-button type="primary">查询</el-button>
      <el-button>重置</el-button>
    </div>

    <div class="mo-filter-buttons">
      <template v-for="button in filterButtons" :key="button.label">
        <component :is="button.render" v-if="button.render" @click="() => button.render" />
        <el-button
          v-else
          :loading="button.loading"
          @click="() => button.onClick()"
          :type="button.type"
          :icon="button.icon"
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
.mo-filter-buttons {
  float: left;
  .el-button:last-child {
    margin-right: 12px;
  }
}
.mo-filter-fields {
  :deep(.el-form--inline .el-form-item) {
    margin-right: 12px;
  }
}
.mo-filter-actions {
  float: right;
}
</style>
