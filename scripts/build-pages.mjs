import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { renderPages } = await server.ssrLoadModule('/scripts/render-pages.tsx')
  const pages = renderPages()
  const template = await readFile('dist/index.html', 'utf8')
  const origin = new URL(template.match(/rel="canonical" href="([^"]+)"/)[1]).origin
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  for (const { path, title, description, body } of pages) {
    const html = template
      .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
      .replace(/(name="description" content=")[^"]*"/, () => `name="description" content="${escape(description)}"`)
      .replaceAll(origin + '/"', origin + path + '"')
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    await mkdir('dist' + path, { recursive: true })
    await writeFile('dist' + path + 'index.html', html)
  }
  const urls = pages.map(({ path }) => `  <url><loc>${origin}${path}</loc></url>`)
  await writeFile('dist/sitemap.xml', `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
} finally {
  await server.close()
}
