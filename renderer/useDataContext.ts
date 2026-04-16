// renderer/useDataContext.ts
import { reactive } from "vue"

const dataModel = reactive({
  user: {
    name: "Cecilia"
  }
})

export function useDataContext() {
  function resolve(path: string) {
    if (!path) return ""

    const keys = path.split("/").filter(Boolean)

    let current: any = dataModel

    for (const key of keys) {
      current = current?.[key]
    }

    return current
  }

  return {
    dataModel,
    resolve
  }
}