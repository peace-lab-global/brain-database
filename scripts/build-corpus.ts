/**
 * 语料库构建脚本
 * 从根目录 .md 文件解析 frontmatter，生成 corpus/ JSON 索引
 *
 * 运行: npx tsx scripts/build-corpus.ts
 */

import { writeFileSync, readFileSync, readdirSync, existsSync, mkdirSync } from 'fs'
import { join, dirname, basename } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const CORPUS = join(ROOT, 'corpus')

// Parse YAML-like frontmatter from .md file
function parseFrontmatter(content: string): Record<string, unknown> {
  const match = content.match(/^---\n([\s\S]*?)\n---/)
  if (!match) return {}
  const fm: Record<string, unknown> = {}
  const lines = match[1].split('\n')
  for (const line of lines) {
    const m = line.match(/^(\w+):\s*(.+)$/)
    if (!m) continue
    const key = m[1]
    let val: unknown = m[2].trim()
    // Parse arrays
    if (typeof val === 'string' && val.startsWith('[') && val.endsWith(']')) {
      val = val.slice(1, -1).split(',').map((s: string) => s.trim())
    }
    // Parse numbers
    if (typeof val === 'string' && /^\d+$/.test(val)) {
      val = parseInt(val, 10)
    }
    // Remove quotes
    if (typeof val === 'string' && val.startsWith('"') && val.endsWith('"')) {
      val = val.slice(1, -1)
    }
    fm[key] = val
  }
  return fm
}

function readMdFile(filepath: string): Record<string, unknown> {
  if (!existsSync(filepath)) return {}
  const content = readFileSync(filepath, 'utf-8')
  return parseFrontmatter(content)
}

// Domain directories
const DOMAIN_DIRS = [
  'fundamentals', 'attention', 'memory', 'decision', 'creativity',
  'emotion', 'stress', 'sleep', 'learning', 'collaboration', 'pathology'
]

console.log('\n📦 从 .md 文件构建 corpus JSON 索引...\n')

if (!existsSync(CORPUS)) mkdirSync(CORPUS, { recursive: true })

// 1. Build domain + card indexes from .md files
const allCards: Record<string, unknown>[] = []
const domainIndex: Record<string, unknown>[] = []

for (const domain of DOMAIN_DIRS) {
  const dir = join(ROOT, domain)
  if (!existsSync(dir)) {
    console.log(`  ⚠ ${domain}/ 不存在，跳过`)
    continue
  }

  // Read _index.md
  const indexFm = readMdFile(join(dir, '_index.md'))
  domainIndex.push(indexFm)

  // Read card .md files
  const files = readdirSync(dir).filter(f => f.endsWith('.md') && f !== '_index.md').sort()
  const cards: Record<string, unknown>[] = []

  for (const file of files) {
    const fm = readMdFile(join(dir, file))
    if (fm.id) cards.push(fm)
    allCards.push(fm)
  }

  // Write per-domain JSON
  const kdDir = join(CORPUS, 'knowledge-cards')
  if (!existsSync(kdDir)) mkdirSync(kdDir, { recursive: true })

  writeFileSync(
    join(kdDir, `${domain}.json`),
    JSON.stringify({ domain, cardCount: cards.length, cards }, null, 2),
    'utf-8'
  )
  console.log(`  ✓ corpus/knowledge-cards/${domain}.json (${cards.length} cards)`)
}

// Write all-cards.json
const kdDir = join(CORPUS, 'knowledge-cards')
writeFileSync(
  join(kdDir, 'all-cards.json'),
  JSON.stringify({ totalCards: allCards.length, cards: allCards }, null, 2),
  'utf-8'
)
console.log(`  ✓ corpus/knowledge-cards/all-cards.json (${allCards.length} cards)`)

// 2. Build domains.json
writeFileSync(
  join(CORPUS, 'domains.json'),
  JSON.stringify({ domains: domainIndex }, null, 2),
  'utf-8'
)
console.log(`  ✓ corpus/domains.json (${domainIndex.length} domains)`)

// 3. Build learning-paths.json
const lpDir = join(ROOT, 'learning-paths')
if (existsSync(lpDir)) {
  const lpFiles = readdirSync(lpDir).filter(f => f.endsWith('.md')).sort()
  const paths = lpFiles.map(f => readMdFile(join(lpDir, f)))
  writeFileSync(
    join(CORPUS, 'learning-paths.json'),
    JSON.stringify({ totalPaths: paths.length, paths }, null, 2),
    'utf-8'
  )
  console.log(`  ✓ corpus/learning-paths.json (${paths.length} paths)`)
}

// 4. Build templates.json
const tDir = join(ROOT, 'templates')
if (existsSync(tDir)) {
  const tFiles = readdirSync(tDir).filter(f => f.endsWith('.md')).sort()
  const templates = tFiles.map(f => readMdFile(join(tDir, f)))
  writeFileSync(
    join(CORPUS, 'templates.json'),
    JSON.stringify({ totalTemplates: templates.length, templates }, null, 2),
    'utf-8'
  )
  console.log(`  ✓ corpus/templates.json (${templates.length} templates)`)
}

// 5. Build prompts.json
const pDir = join(ROOT, 'prompts')
if (existsSync(pDir)) {
  const pFiles = readdirSync(pDir).filter(f => f.endsWith('.md')).sort()
  const prompts = pFiles.map(f => ({
    ...readMdFile(join(pDir, f)),
    filename: basename(f, '.md')
  }))
  writeFileSync(
    join(CORPUS, 'prompts.json'),
    JSON.stringify({ totalPrompts: prompts.length, prompts }, null, 2),
    'utf-8'
  )
  console.log(`  ✓ corpus/prompts.json (${prompts.length} prompts)`)
}

// 6. Update index.json
const index = {
  name: 'FightBrain 脑科学语料库',
  version: '1.0.0',
  generated: new Date().toISOString(),
  source: 'markdown frontmatter',
  stats: {
    totalCards: allCards.length,
    totalDomains: domainIndex.length,
    totalLearningPaths: existsSync(lpDir) ? readdirSync(lpDir).filter(f => f.endsWith('.md')).length : 0,
    totalTemplates: existsSync(tDir) ? readdirSync(tDir).filter(f => f.endsWith('.md')).length : 0,
    totalPrompts: existsSync(pDir) ? readdirSync(pDir).filter(f => f.endsWith('.md')).length : 0,
  },
  structure: {
    'corpus/': 'JSON 索引（自动从 .md 生成）',
    'corpus/knowledge-cards/': '按领域拆分的知识卡片 JSON',
    '*/': '根目录下各领域 .md 文件（主数据源）',
    'learning-paths/': '学习路径 .md 文件',
    'templates/': '模板 .md 文件',
    'prompts/': 'AI Prompt .md 文件',
    'schema.md': '数据模型说明',
    'web/': 'Web UI 前端应用'
  }
}

writeFileSync(join(CORPUS, 'index.json'), JSON.stringify(index, null, 2), 'utf-8')
console.log(`  ✓ corpus/index.json`)

console.log(`\n✅ 构建完成！共 ${allCards.length} 张卡片、${domainIndex.length} 个领域\n`)
