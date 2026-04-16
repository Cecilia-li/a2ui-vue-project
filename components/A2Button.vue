<!-- components/A2Button.vue -->
<script setup>
const props = defineProps({
  node: Object
})

function handleClick() {
  const action = props.node.props?.action

  if (action) {
    console.log("[A2UI action]", action)

    // 👉 这里你可以接入 agent / API
  }
}
</script>

<template>
  <button @click="handleClick">
    {{ node.props?.label || "Button" }}
  </button>
</template>