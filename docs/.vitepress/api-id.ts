// 화면, 검색 색인, AI 문서에서 동일한 항목을 가리키는 주소.
export function apiId(component: string, group: string, name: string) {
  return `api-${component}-${group}-${name}`
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/-$/, '')
    .toLowerCase()
}
