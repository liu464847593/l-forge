<template>
  <el-dialog
    v-model="visible"
    :title="title"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    @closed="emits('vanish')"
  >
    <div class="dialog-content">
      <slot></slot>
    </div>

    <template v-if="footer" #footer>
      <div class="dialog-footer">
        <el-button v-if="showCancelButton" @click="cancel">取消</el-button>
        <el-button :loading="state.loading" @click="confirm">{{ confirmButtonText }}</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElDialog, ElButton } from 'element-plus'

defineProps({
  title: { type: String, default: '弹窗标题' },
  footer: {
    type: Boolean,
    default: false,
  },
  showCancelButton: {
    type: Boolean,
    default: true,
  },
  confirmButtonText: {
    type: String,
    default: '确定',
  },
})

const emits = defineEmits(['confirm', 'close', 'vanish'])
const state = reactive({
  loading: false,
})

const visible = ref(false)

const cancel = () => {
  close()
}
/**
 * 确认
 */
const confirm = () => {
  // 方便父组件修改loading 和关闭弹窗
  emits('confirm', state, close)
}

const close = () => {
  visible.value = false
  emits('close')
}

defineExpose({
  close,
  visible,
})
defineOptions({
  inheritAttrs: false,
})
</script>

<style lang="scss" scoped></style>
