import { mkdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createDbClient } from '../server/db/index.ts'
import { getDraftSiteDocument } from '../server/repositories/publish.ts'
import { ensureRuntimeDependencyCache } from '../server/publish/runtime/dependencyCache.ts'
import { buildRuntimePreviewDocument } from '../server/publish/runtime/previewRuntime.ts'
import { registry } from '@core/module-engine'
import { composeTemplateChain, resolveTemplateChain } from '@core/templates'
import '../src/modules/base/index.ts'

const outputRoot = '.tmp/private-qa'
const { db } = createDbClient('sqlite:.tmp/dev.db')
const site = await getDraftSiteDocument(db)
if (!site) throw new Error('Draft site missing')
const cache = await ensureRuntimeDependencyCache(site.runtime.dependencyLock)
await rm(outputRoot, { recursive: true, force: true })
await mkdir(outputRoot, { recursive: true })

const pages = site.pages.filter((page) => page.slug !== 'sf-shared-shell')
const reports: Array<{ slug: string; diagnostics: unknown[] }> = []
for (const page of pages) {
  const templateChain = resolveTemplateChain(site, { kind: 'page' })
  const composedPage = composeTemplateChain(templateChain, {
    kind: 'page',
    page,
  })
  const preview = await buildRuntimePreviewDocument({
    site,
    page: composedPage,
    registry,
    db,
    assetBasePath: '/qa/runtime/',
    dependencyCache: cache,
  })
  if (preview.diagnostics.some((diagnostic) => diagnostic.severity === 'error')) {
    throw new Error(`${page.slug}: ${JSON.stringify(preview.diagnostics)}`)
  }
  const pageRoot = page.slug === 'index' ? outputRoot : join(outputRoot, page.slug)
  await mkdir(pageRoot, { recursive: true })
  await writeFile(join(pageRoot, 'index.html'), preview.html, 'utf8')
  for (const file of preview.files) {
    const target = join(outputRoot, file.publicPath.replace(/^\/+/, ''))
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, file.bytes)
  }
  reports.push({ slug: page.slug, diagnostics: preview.diagnostics })
}
console.log(JSON.stringify({ ok: true, pages: reports, previewRoot: outputRoot }, null, 2))
