<!-- components/A2Text.vue -->
<script setup>
import { computed } from "vue"
import { useDataContext } from "../renderer/useDataContext"

const props = defineProps({
  node: Object
})

const { resolve } = useDataContext()

const text = computed(() => {
  const t = props.node.props?.text

  if (typeof t === "object" && t?.binding) {
    return resolve(t.binding)
  }

  return t
})
</script>

<template>
  <span>{{ text }}</span>
</template>