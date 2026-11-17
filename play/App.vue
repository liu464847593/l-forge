<script setup lang="ts">
import { getCurrentInstance } from 'vue'
import { MoDialog } from '@l-forge/components'
const { appContext } = getCurrentInstance()! || {}
const showDialog = (params: any) => {
  const instance = MoDialog(params, appContext)
  return instance
}
const open = () => {
  showDialog({
    title: '测试'
  })
}
</script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>

  <el-button @click="open">测试</el-button>
</template>

<style scoped></style>
