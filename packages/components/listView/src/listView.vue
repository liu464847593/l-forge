<script setup lang="ts">
import ListViewTable from './components/listViewTable.vue'
import ListViewFilterBar from './components/listViewFilterBar.vue'
</script>

<template>
  <list-view-filter-bar v-bind="$attrs"></list-view-filter-bar>
  <list-view-table v-bind="$attrs"></list-view-table>
</template>

<style scoped lang="scss"></style>
