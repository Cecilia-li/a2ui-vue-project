// renderer/ComponentNode.ts
import { defineComponent, h } from "vue"
import { registry as defaultRegistry } from "./registry"

export default defineComponent({
  name: "ComponentNode",

  props: {
    node: { type: Object, required: true },
    registry: { type: Object, default: () => defaultRegistry },
    surfaceId: String
  },

  setup(props) {
    return () => {
      const node = props.node

      if (!node?.type) {
        console.warn("[A2UI] Invalid node:", node)
        return null
      }

      const Comp = props.registry[node.type]

      if (!Comp) {
        console.warn("[A2UI] Unknown component:", node.type)
        return null
      }

      return h(Comp, {
        node,
        surfaceId: props.surfaceId,
        registry: props.registry
      })
    }
  }
})