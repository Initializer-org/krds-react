import { spawnSync } from 'node:child_process'
import { globSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

// 하위 컴포넌트도 공개 진입점에서 다시 내보낸 디렉터리의 API 소스를 따른다.
const directories = new Map<string, string>()
function apiSources(root: string, name: string) {
  if (!directories.size) {
    const entry = readFileSync(resolve(root, 'src/index.ts'), 'utf8')
    for (const [, names, folder] of entry.matchAll(/export \{([^}]+)\} from '\.\/components\/(\w+)'/g)) {
      for (const item of names.split(',')) directories.set(item.trim().replace(/^default as /, ''), folder)
    }
  }
  const folder = directories.get(name)
  return folder
    ? globSync(['*.tsx', '*.types.ts'], { cwd: resolve(root, 'src/components', folder) })
        .filter(file => !file.endsWith('.test.tsx'))
        .map(file => resolve(root, 'src/components', folder, file))
    : []
}

/** 본문에 삽입하는 예제와 API 표의 변경도 페이지·사이트맵·JSON-LD에 같은 시각으로 표시한다. */
export function includedLastUpdated(srcDir: string, file: string, updated?: number) {
  if (!updated || !/^(components|guide)\//.test(file)) return updated
  const page = resolve(srcDir, file)
  const root = resolve(srcDir, '..')
  const markdown = readFileSync(page, 'utf8')
  const files = new Set<string>()
  for (const [, snippet] of markdown.matchAll(/^<<<\s+(\.{1,2}\/[^\s#]+)/gm)) {
    files.add(resolve(dirname(page), snippet))
  }
  for (const [, name] of markdown.matchAll(/<ComponentApi name="(\w+)"/g)) {
    for (const source of apiSources(root, name)) files.add(source)
  }
  if (!files.size) return updated
  const result = spawnSync('git', ['log', '-1', '--format=%ct', '--', ...files], { cwd: root, encoding: 'utf8' })
  return result.status === 0 ? Math.max(updated, Number(result.stdout.trim()) * 1000) : updated
}
