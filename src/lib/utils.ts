/**
 * Combines multiple CSS class names into a single string.
 * This is a lightweight alternative to clsx/tailwind-merge.
 */
export function cn(...classes: (string | boolean | undefined | null | { [key: string]: any })[]) {
  const result: string[] = [];

  for (const c of classes) {
    if (!c) continue;

    if (typeof c === 'string') {
      result.push(c);
    } else if (typeof c === 'object') {
      for (const key in c) {
        if (Object.prototype.hasOwnProperty.call(c, key) && c[key]) {
          result.push(key);
        }
      }
    }
  }

  return result.join(' ');
}
