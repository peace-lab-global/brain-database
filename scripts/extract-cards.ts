/**
 * 知识卡片提取脚本
 * 从 brainKnowledge.ts 中提取卡片数据，按领域生成 JSON 文件
 *
 * 运行: npx tsx scripts/extract-cards.ts
 */

import { writeFileSync, mkdirSync, readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const SOURCE = join(__dirname, '..', 'src', 'data', 'brainKnowledge.ts')
const OUTPUT = join(__dirname, '..', 'corpus', 'knowledge-cards')

mkdirSync(OUTPUT, { recursive: true })

const src = readFileSync(SOURCE, 'utf-8')

// 用正则提取卡片数组 (从 brainKnowledgeCards: ... [ 到最后的 ])
const cardsMatch = src.match(/brainKnowledgeCards:\s*BrainKnowledgeCard\[\]\s*=\s*(\[[\s\S]*?\n\])/)
if (!cardsMatch) {
  console.error('Failed to extract cards array')
  process.exit(1)
}

// Parse each card block
const cardsBlock = cardsMatch[1]
const cardObjects: Record<string, unknown>[] = []

// Split by card start pattern
const cardParts = cardsBlock.split(/\n\s*\{\s*\n/).filter(s => s.trim().startsWith('id:'))

for (const part of cardParts) {
  const card: Record<string, unknown> = {}

  // Extract string fields
  const strFields = ['id', 'domain', 'title', 'titleEn', 'summary', 'summaryEn', 'detail', 'detailEn', 'difficulty', 'icon']
  for (const field of strFields) {
    const m = part.match(new RegExp(`${field}:\\s*'((?:[^'\\\\]|\\\\.)*)'`))
    if (m) card[field] = m[1].replace(/\\'/g, "'")
  }

  // Extract string arrays
  const arrFields = ['references', 'tips', 'tipsEn', 'relatedCards']
  for (const field of arrFields) {
    const m = part.match(new RegExp(`${field}:\\s*\\[([\\s\\S]*?)\\]`))
    if (m) {
      const items: string[] = []
      const re = /'((?:[^'\\]|\\.)*)'/g
      let match: RegExpExecArray | null
      while ((match = re.exec(m[1])) !== null) {
        items.push(match[1].replace(/\\'/g, "'"))
      }
      card[field] = items
    }
  }

  if (card.id) cardObjects.push(card)
}

// Group by domain
const grouped: Record<string, Record<string, unknown>[]> = {}
for (const card of cardObjects) {
  const domain = card.domain as string
  if (!grouped[domain]) grouped[domain] = []
  grouped[domain].push(card)
}

// Write per-domain files
for (const [domain, cards] of Object.entries(grouped)) {
  const filepath = join(OUTPUT, `${domain}.json`)
  writeFileSync(filepath, JSON.stringify({ domain, cardCount: cards.length, cards }, null, 2) + '\n', 'utf-8')
  console.log(`  ✓ knowledge-cards/${domain}.json (${cards.length} cards)`)
}

// Write all-cards.json
const allPath = join(OUTPUT, 'all-cards.json')
writeFileSync(allPath, JSON.stringify({ totalCards: cardObjects.length, cards: cardObjects }, null, 2) + '\n', 'utf-8')
console.log(`  ✓ knowledge-cards/all-cards.json (${cardObjects.length} cards)`)

console.log(`\n✅ 知识卡片提取完成！共 ${cardObjects.length} 张卡片，${Object.keys(grouped).length} 个领域\n`)
