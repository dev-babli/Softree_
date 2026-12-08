/**
 * Comprehensive Sanity Dataset Backup Script
 *
 * Exports all documents from the Sanity dataset into JSON and NDJSON formats.
 *
 * Usage: npm run sanity:export
 */
import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'
import { createClient } from '@sanity/client'

function env(name: string, fallback = '') {
  return (process.env[name] || fallback).replace(/^["']|["']$/g, '')
}

const projectId = env('NEXT_PUBLIC_SANITY_PROJECT_ID', '1zmh4sfw')
const dataset = env('NEXT_PUBLIC_SANITY_DATASET', 'production')
const apiVersion = env('NEXT_PUBLIC_SANITY_API_VERSION', '2026-05-21')
const token = env('SANITY_API_READ_TOKEN') || env('SANITY_API_WRITE_TOKEN')

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token: token || undefined,
  useCdn: false,
})

async function main() {
  console.log(`Connecting to Sanity project: ${projectId}, dataset: ${dataset}...`)

  // 1. Fetch ALL documents (excluding internal Sanity system documents)
  const allDocuments: any[] = await client.fetch(`*[!(_type match "system.*")]`)
  console.log(`Fetched ${allDocuments.length} total documents from Sanity.`)

  const outDir = join(process.cwd(), 'exports')
  mkdirSync(outDir, { recursive: true })
  const now = new Date()
  const stamp = now.toISOString().slice(0, 10)
  const timestamp = now.toISOString().replace(/[:.]/g, '-')

  // 2. Count documents by type
  const countsByType: Record<string, number> = {}
  const docsByType: Record<string, any[]> = {}

  for (const doc of allDocuments) {
    const type = doc._type || 'unknown'
    countsByType[type] = (countsByType[type] || 0) + 1
    if (!docsByType[type]) {
      docsByType[type] = []
    }
    docsByType[type].push(doc)
  }

  console.log('Document counts by type:')
  for (const [type, count] of Object.entries(countsByType)) {
    console.log(`  - ${type}: ${count}`)
  }

  // 3. Export complete dataset in full JSON
  const fullJsonPath = join(outDir, `sanity-backup-full-${stamp}.json`)
  writeFileSync(fullJsonPath, JSON.stringify(allDocuments, null, 2))
  console.log(`\nSaved full JSON backup to: ${fullJsonPath}`)

  // 4. Export complete dataset in NDJSON (standard format for 'sanity dataset import')
  const fullNdjsonPath = join(outDir, `sanity-backup-full-${stamp}.ndjson`)
  const ndjsonContent = allDocuments.map((doc) => JSON.stringify(doc)).join('\n') + '\n'
  writeFileSync(fullNdjsonPath, ndjsonContent)
  console.log(`Saved full NDJSON backup (Sanity CLI importable) to: ${fullNdjsonPath}`)

  // 5. Export individual JSON files by type for easy inspection
  for (const [type, docs] of Object.entries(docsByType)) {
    const safeType = type.replace(/[^a-zA-Z0-9_-]/g, '_')
    const typeFilePath = join(outDir, `${safeType}-${stamp}.json`)
    writeFileSync(typeFilePath, JSON.stringify(docs, null, 2))
  }

  // 6. Write backup manifest
  const manifest = {
    exportedAt: now.toISOString(),
    projectId,
    dataset,
    totalDocuments: allDocuments.length,
    countsByType,
    files: {
      fullJson: `sanity-backup-full-${stamp}.json`,
      fullNdjson: `sanity-backup-full-${stamp}.ndjson`,
    },
  }
  const manifestPath = join(outDir, `backup-manifest-${stamp}.json`)
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2))
  console.log(`Saved manifest to: ${manifestPath}`)

  console.log(`\nSanity backup completed successfully! All files saved to ./exports/`)
}

main().catch((err) => {
  console.error('Backup failed:', err)
  process.exit(1)
})
