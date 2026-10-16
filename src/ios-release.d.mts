// 苹果发布解析器的类型声明，供 React 与 TypeScript 使用同一份运行时规则。
export interface IOSRelease {
  state: 'preparing' | 'available' | 'expired' | 'unavailable'
  minimumIOS: string
  version: string | null
  build: string | null
  url: string | null
  expiresAt: string | null
}
export const initialIOSRelease: IOSRelease
export function parseIOSRelease(value: unknown, now?: number): IOSRelease
