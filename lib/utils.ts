/**
 * Tiny className utility (dependency-free clone of clsx/cnb behavior).
 * Keeps the project free of an extra utility package.
 */
export function cn(...classes: Array<string | undefined | null | boolean | 0>) {
  return classes.filter(Boolean).join(" ");
}
