// community-plugins.json의 형식을 검사한다 (네트워크 없이).
import { readFileSync } from 'node:fs'

const FIELDS = new Set(['id', 'name', 'author', 'description', 'manifest', 'npm'])
const ID = /^[A-Za-z0-9_-]{1,64}$/ // rig plugin의 pluginIdSchema와 같다
const errors = []
const ids = new Set()

const list = JSON.parse(readFileSync(new URL('../community-plugins.json', import.meta.url), 'utf8'))
if (!Array.isArray(list)) errors.push('최상위는 배열이어야 합니다.')

for (const [i, p] of (Array.isArray(list) ? list : []).entries()) {
  const at = `#${i} (${p?.id})`
  for (const k of Object.keys(p)) if (!FIELDS.has(k)) errors.push(`${at}: 알 수 없는 필드 "${k}"`)
  for (const k of ['id', 'name', 'author', 'description'])
    if (typeof p[k] !== 'string' || !p[k].trim()) errors.push(`${at}: "${k}"는 비어 있지 않은 문자열이어야 합니다.`)
  if (typeof p.id === 'string' && !ID.test(p.id)) errors.push(`${at}: id는 영문, 숫자, '-', '_' 1~64자입니다.`)
  if (ids.has(p.id)) errors.push(`${at}: id가 중복됩니다.`)
  ids.add(p.id)
  if (!!p.manifest === !!p.npm) errors.push(`${at}: "manifest"와 "npm" 중 하나만 있어야 합니다.`)
  if (p.manifest && !/^https:\/\//.test(p.manifest)) errors.push(`${at}: manifest는 https URL이어야 합니다.`)
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`${list.length}개 항목이 올바릅니다.`)
