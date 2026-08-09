import { join, normalize } from 'node:path'

const root = '.tmp/private-qa'
const port = Number(process.env.PRIVATE_QA_PORT ?? '3180')
const hostname = process.env.PRIVATE_QA_HOST ?? '127.0.0.1'

function safePath(pathname: string) {
  if (pathname.startsWith('/uploads/')) return join('uploads', pathname.slice('/uploads/'.length))
  if (!pathname.startsWith('/qa')) return null
  const requestPath = pathname.slice('/qa'.length).replace(/^\/+/, '')
  if (requestPath.startsWith('runtime/')) return join(root, 'qa', requestPath)
  const slug = requestPath.replace(/\/+$/, '')
  return join(root, slug ? slug : '.', 'index.html')
}

Bun.serve({
  port,
  hostname,
  fetch(request) {
    const pathname = new URL(request.url).pathname
    const relative = safePath(pathname)
    if (!relative || normalize(relative).includes('..')) return new Response('Not found', { status: 404 })
    const file = Bun.file(relative)
    if (file.size > 0) return new Response(file, { headers: { 'content-type': file.type || 'application/octet-stream' } })
    if (pathname.startsWith('/qa')) return new Response(Bun.file(join(root, 'not-found', 'index.html')), { status: 404, headers: { 'content-type': 'text/html;charset=utf-8' } })
    return new Response('Not found', { status: 404 })
  },
})

console.log(`Private Instatic QA preview listening on ${hostname}:${port}`)
