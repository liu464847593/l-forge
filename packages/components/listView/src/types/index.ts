import type { VNode, Component } from 'vue'
import type { TableColumnCtx, ButtonType } from 'element-plus'

type DefaultRow = Record<PropertyKey, any>
export type TableColumn<T extends DefaultRow = DefaultRow> = {
  prop: string
  label: string
  render?: ({
    row,
    column,
    $index,
  }: {
    row: any
    column?: any
    $index: number
  }) => string | number | VNode
  show?: boolean
} & Partial<TableColumnCtx<T>>


export interface RequestResult {
  items: Record<string, any>[]
  total: number
}

export interface RequestParams {
  pageSize: number
  currentPage: number
}

export interface FilterButton {
  label: string
  onClick: () => void
  render?: () => VNode
  loading?: boolean
  type?: ButtonType
  icon?: string | Component
}
