export type ClassValue = string | number | false | null | undefined

/** Une clases condicionales sin añadir una dependencia externa. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ')
}
