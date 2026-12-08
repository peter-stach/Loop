export { cn } from "cn"

/** Case-insensitive match of `query` against any of the given fields. */
export function matchesQuery(query: string, ...fields: (string | number | undefined | null)[]) {
  const needle = query.trim().toLowerCase()
  if (!needle) return true
  return fields.some((field) => String(field ?? "").toLowerCase().includes(needle))
}

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
