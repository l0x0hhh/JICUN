// 部署前检查苹果入口元数据；与网页共用解析器，错误配置不能冒充可安装版本。
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { parseIOSRelease } from '../src/ios-release.mjs'

const file = resolve(process.argv[2] ?? 'public/downloads/ios.json')
const release = parseIOSRelease(JSON.parse(await readFile(file, 'utf8')))
console.log(`iPhone release status: ${release.state}; minimum iOS ${release.minimumIOS}`)
if (release.state === 'expired') console.warn('The advertised build has expired; the website will hide its install link.')
