import { SECTIONS_REGISTRY } from "~/constants/sections/registry"
import type { TConfigs } from "~/utils/schemas/configs/configs.schema"

type Order = TConfigs["general"]["layout"]["order"]

const KNOWN_TYPES = new Set<string>(Object.keys(SECTIONS_REGISTRY))
const UUID_SUFFIX = /-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function getSectionType(id: string): string {
  if (KNOWN_TYPES.has(id)) return id
  return id.replace(UUID_SUFFIX, "")
}

export function reconcileSectionsOrder(templateOrder: Order, currentOrder: Order, coreKeys: string[]): Order {
  const coreSet = new Set(coreKeys)
  const orderedUserIds: string[] = []
  const seen = new Set<string>()

  const collect = (id: string) => {
    if (!coreSet.has(id) || seen.has(id)) {
      return
    }

    seen.add(id)
    orderedUserIds.push(id)
  }
  for (const id of currentOrder.twoCol.left) collect(id)
  for (const id of currentOrder.twoCol.right) collect(id)
  for (const id of currentOrder.oneCol) collect(id)
  for (const id of coreKeys) collect(id)

  const byType = new Map<string, string[]>()
  for (const id of orderedUserIds) {
    const type = getSectionType(id)
    const list = byType.get(type) ?? []
    list.push(id)
    byType.set(type, list)
  }

  const usedOneCol = new Set<string>()
  const usedTwoCol = new Set<string>()
  const expand = (entry: string, targetSet: Set<string>): string[] => {
    const type = getSectionType(entry)
    const ids = byType.get(type) ?? []
    for (const id of ids) targetSet.add(id)
    return ids
  }

  const oneCol = templateOrder.oneCol.flatMap((entry) => expand(entry, usedOneCol))
  const left = templateOrder.twoCol.left.flatMap((entry) => expand(entry, usedTwoCol))
  const right = templateOrder.twoCol.right.flatMap((entry) => expand(entry, usedTwoCol))

  const leftSet = new Set(currentOrder.twoCol.left)

  for (const id of orderedUserIds) {
    if (!usedOneCol.has(id)) {
      usedOneCol.add(id)
      oneCol.push(id)
    }
    if (!usedTwoCol.has(id)) {
      usedTwoCol.add(id)
      if (leftSet.has(id)) left.push(id)
      else right.push(id)
    }
  }

  return {
    oneCol: [...new Set(oneCol)],
    twoCol: { left: [...new Set(left)], right: [...new Set(right)] }
  }
}
