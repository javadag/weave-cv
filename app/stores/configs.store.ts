import { DEFAULT_CONFIGS } from "~/constants/default"
import { mergeConfigs } from "~/utils/configs/mergeConfigs"
import type { TConfigs } from "~/utils/schemas/configs/configs.schema"

export const useConfigsStore = defineStore("configs", {
  state: () => ({
    configs: structuredClone(DEFAULT_CONFIGS)
  }),
  actions: {
    setConfigs(value: TConfigs) {
      this.configs = mergeConfigs(structuredClone(DEFAULT_CONFIGS), value)
    },
    updateOrder(type: "oneCol" | "twoCol", value: string[] | { left: string[]; right: string[] }) {
      this.$patch((state) => {
        if (type === "oneCol") {
          state.configs.general.layout.order.oneCol = value as string[]
        } else {
          state.configs.general.layout.order.twoCol = value as {
            left: string[]
            right: string[]
          }
        }
      })
    },
    updateConfig(path: string, value: unknown) {
      this.$patch((state) => {
        const keys = path.split(".")
        if (keys.length === 0) return

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let target: any = state.configs
        for (let i = 0; i < keys.length - 1; i++) {
          target = target[keys[i]!]
        }
        target[keys.at(-1)!] = value
      })
    }
  }
})
