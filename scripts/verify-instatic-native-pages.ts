import { createDbClient } from '../server/db/index.ts'
import { getDraftSiteDocument } from '../server/repositories/publish.ts'
import { ensureRuntimeDependencyCache } from '../server/publish/runtime/dependencyCache.ts'
import { buildRuntimePreviewDocument } from '../server/publish/runtime/previewRuntime.ts'
import { registry } from '@core/module-engine'
import '../src/modules/base/index.ts'

const { db } = createDbClient('sqlite:.tmp/dev.db')
const site = await getDraftSiteDocument(db)
if (!site) throw new Error('Draft missing')
const cache = await ensureRuntimeDependencyCache(site.runtime.dependencyLock)
const results = [] as { slug: string; diagnostics: number; assets: number }[]
for (const page of site.pages) {
  const preview = await buildRuntimePreviewDocument({ site, page, registry, db, assetBasePath: '/qa/runtime/', dependencyCache: cache })
  const errors = preview.diagnostics.filter((diagnostic) => diagnostic.severity === 'error')
  if (errors.length) throw new Error(`${page.slug}: ${JSON.stringify(errors)}`)
  results.push({ slug: page.slug, diagnostics: preview.diagnostics.length, assets: preview.files.length })
}
console.log(JSON.stringify({ ok: true, pages: results }, null, 2))
