<!-- components/A2Column.vue -->
<script setup>
import { h } from "vue"
import ComponentNode from "../renderer/ComponentNode"

const props = defineProps({
  node: Object,
  registry: Object
})
</script>

<template>
  <div style="display:flex; flex-direction:column; gap:8px;">
    <ComponentNode
      v-for="child in node.children || []"
      :key="child.id"
      :node="child"
      :registry="registry"
    />
  </div>
</template>