<script setup lang="tsx">
interface Props {
  item: any
  row: any
  column: any
  index: number
}
const props = defineProps<Props>()
const render = () => {
  return props.item.render({ row: props.row, column: props.column, $index: props.index })
}
</script>

<template>
  <render />
</template>

<style scoped lang="scss"></style>
