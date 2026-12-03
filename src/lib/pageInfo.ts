import type { ComponentMeta } from './types'

export function pageInfo(entry?: ComponentMeta) {
  return {
    path: entry ? `/terms/${entry.id}/` : '/',
    title: entry ? `${entry.name} · 모바일 UI 용어 사전` : '모바일 UI 용어 사전 · Mobile UI Glossary',
    description: entry?.summary ?? '모바일 UI 컴포넌트의 뜻과 다른 이름, 사용 예시, 플랫폼별 차이를 한국어 설명과 직접 조작하는 데모로 익혀 보세요.',
  }
}
