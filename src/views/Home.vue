<script setup>
import { ref, onMounted } from "vue"
import A2Renderer from "../../renderer/A2Renderer"

const componentTree = ref(null)

onMounted(async () => {
  const res = await fetch("/api/a2ui")
  componentTree.value = await res.json()
})
</script>

<template>
  <A2Renderer v-if="componentTree" :componentTree="componentTree" />
</template>