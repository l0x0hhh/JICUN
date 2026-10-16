// 官网与部署共用苹果发布配置解析：只允许官方邀请地址，缺失或过期时不提供安装跳转。
export const initialIOSRelease = {
  state: 'preparing', minimumIOS: '17.0', version: null, build: null, url: null, expiresAt: null,
}

export function parseIOSRelease(value, now = Date.now()) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || value.schemaVersion !== 1) {
    throw new Error('Invalid iOS release configuration schema')
  }
  if (!['preparing', 'testflight', 'paused'].includes(value.status) ||
      typeof value.minimumIOS !== 'string' || !/^\d{1,2}(?:\.\d{1,2}){0,2}$/.test(value.minimumIOS)) {
    throw new Error('Invalid iOS release status or minimum version')
  }
  const result = { ...initialIOSRelease, minimumIOS: value.minimumIOS }
  if (value.status !== 'testflight') {
    return { ...result, state: value.status === 'preparing' ? 'preparing' : 'unavailable' }
  }
  if (typeof value.testFlightUrl !== 'string') throw new Error('A TestFlight invite URL is required')
  const url = new URL(value.testFlightUrl)
  if (url.origin !== 'https://testflight.apple.com' || !/^\/join\/[A-Za-z0-9]{8}\/?$/.test(url.pathname) ||
      url.username || url.password || url.search || url.hash) {
    throw new Error('Only an official TestFlight public invite URL is allowed')
  }
  if (typeof value.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(value.version) ||
      typeof value.build !== 'string' || !/^\d+(?:\.\d+){0,2}$/.test(value.build) ||
      typeof value.expiresAt !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(value.expiresAt)) {
    throw new Error('An active TestFlight release needs version, build and actual build expiry')
  }
  const expiry = Date.parse(value.expiresAt)
  if (!Number.isFinite(expiry) || new Date(expiry).toISOString().replace('.000Z', 'Z') !== value.expiresAt) {
    throw new Error('The TestFlight build expiry must be a real UTC date')
  }
  return {
    ...result, state: expiry > now ? 'available' : 'expired',
    version: value.version, build: value.build,
    url: expiry > now ? url.href : null, expiresAt: value.expiresAt,
  }
}
