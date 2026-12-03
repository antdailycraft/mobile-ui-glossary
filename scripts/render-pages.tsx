import { renderToStaticMarkup } from 'react-dom/server'
import { components } from '../src/lib/content'

import { pageInfo } from '../src/lib/pageInfo'

export function renderPages() {
  const home = {
    ...pageInfo(),
    body: renderToStaticMarkup(<main><h1>모바일 UI 용어 사전</h1><ul>{components.map(c =>
      <li key={c.id}><a href={`/terms/${c.id}/`}>{c.name}</a> — {c.summary}</li>
    )}</ul></main>),
  }
  return [home, ...components.map(entry => {
    const { name, aliases, summary, Body, related } = entry
    return {
    ...pageInfo(entry),
    body: renderToStaticMarkup(<main><a href="/">모바일 UI 용어 사전</a><article>
      <h1>{name}</h1><p>{aliases.join(' / ')}</p><p>{summary}</p><Body />
      <h2>관련 컴포넌트</h2><ul>{components.filter(c => related.includes(c.id)).map(c =>
        <li key={c.id}><a href={`/terms/${c.id}/`}>{c.name}</a></li>
      )}</ul></article></main>),
    }
  })]
}
