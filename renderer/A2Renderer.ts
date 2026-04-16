// renderer/A2Renderer.ts
import { defineComponent, h } from "vue"
import ComponentNode from "./ComponentNode"

export default defineComponent({
  name: "A2Renderer",

  props: {
    componentTree: Object,
    registry: Object,
    surfaceId: String
  },

  setup(props) {
    return () => {
      if (!props.componentTree) {
        return h("div", "No UI")
      }

      return h("div", { class: "a2ui-surface" }, [
        h(ComponentNode, {
          node: props.componentTree,
          registry: props.registry,
          surfaceId: props.surfaceId
        })
      ])
    }
  }
})