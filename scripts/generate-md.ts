/**
 * 从 brainKnowledge.ts 生成领域目录和知识卡片 .md 文件
 * 运行: npx tsx scripts/generate-md.ts
 */

import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const SOURCE = join(ROOT, 'web', 'src', 'data', 'brainKnowledge.ts')

const src = readFileSync(SOURCE, 'utf-8')

// Domain metadata
const DOMAINS: Record<string, { name: string; nameEn: string; icon: string; desc: string; descEn: string }> = {
  fundamentals: { name: '大脑基础', nameEn: 'Brain Basics', icon: '🧠', desc: '大脑的基本结构与运作原理', descEn: 'Basic brain structure and operating principles' },
  attention: { name: '注意力管理', nameEn: 'Attention', icon: '🎯', desc: '注意力的科学机制与管理策略', descEn: 'Scientific mechanisms and management strategies of attention' },
  memory: { name: '记忆技巧', nameEn: 'Memory', icon: '💾', desc: '记忆的科学原理与高效记忆技巧', descEn: 'Memory science and efficient memorization techniques' },
  decision: { name: '决策优化', nameEn: 'Decision', icon: '⚖️', desc: '基于脑科学的决策优化方法', descEn: 'Brain-based decision optimization methods' },
  creativity: { name: '创造力激发', nameEn: 'Creativity', icon: '💡', desc: '创造力的脑科学基础与激发方法', descEn: 'Neuroscience of creativity and stimulation methods' },
  emotion: { name: '情绪管理', nameEn: 'Emotion', icon: '💚', desc: '情绪的脑科学机制与调节策略', descEn: 'Brain mechanisms of emotion and regulation strategies' },
  stress: { name: '压力管理', nameEn: 'Stress', icon: '🌊', desc: '压力反应机制与科学应对策略', descEn: 'Stress response mechanisms and scientific coping strategies' },
  sleep: { name: '睡眠与大脑', nameEn: 'Sleep', icon: '🌙', desc: '睡眠对大脑功能的关键作用', descEn: 'Critical role of sleep in brain function' },
  learning: { name: '学习科学', nameEn: 'Learning', icon: '📖', desc: '高效学习的脑科学原理与方法', descEn: 'Brain science principles and methods for efficient learning' },
  collaboration: { name: '团队脑科学', nameEn: 'Team Brain', icon: '🤝', desc: '团队协作的脑科学基础', descEn: 'Neuroscience foundations of team collaboration' },
}

// Parse cards from TS source
function parseCards(): Record<string, unknown>[] {
  const match = src.match(/brainKnowledgeCards:\s*BrainKnowledgeCard\[\]\s*=\s*(\[[\s\S]*?\n\])/)
  if (!match) throw new Error('Failed to extract cards')

  const block = match[1]
  const parts = block.split(/\n\s*\{\s*\n/).filter(s => s.trim().startsWith('id:'))
  const cards: Record<string, unknown>[] = []

  for (const part of parts) {
    const card: Record<string, unknown> = {}
    for (const field of ['id', 'domain', 'title', 'titleEn', 'summary', 'summaryEn', 'detail', 'detailEn', 'difficulty', 'icon']) {
      const m = part.match(new RegExp(`${field}:\\s*'((?:[^'\\\\]|\\\\.)*)'`))
      if (m) card[field] = m[1].replace(/\\'/g, "'")
    }
    for (const field of ['references', 'tips', 'tipsEn', 'relatedCards']) {
      const m = part.match(new RegExp(`${field}:\\s*\\[([\\s\\S]*?)\\]`))
      if (m) {
        const items: string[] = []
        const re = /'((?:[^'\\]|\\.)*)'/g
        let rm: RegExpExecArray | null
        while ((rm = re.exec(m[1])) !== null) items.push(rm[1].replace(/\\'/g, "'"))
        card[field] = items
      }
    }
    if (card.id) cards.push(card)
  }
  return cards
}

function generateCardMd(card: Record<string, unknown>): string {
  const id = card.id as string
  const domain = card.domain as string
  const title = card.title as string
  const titleEn = card.titleEn as string
  const summary = card.summary as string
  const summaryEn = card.summaryEn as string
  const detail = card.detail as string
  const detailEn = card.detailEn as string
  const difficulty = card.difficulty as string
  const icon = card.icon as string
  const refs = (card.references as string[]) || []
  const tips = (card.tips as string[]) || []
  const tipsEn = (card.tipsEn as string[]) || []
  const related = (card.relatedCards as string[]) || []

  const lines: string[] = []
  lines.push('---')
  lines.push(`id: ${id}`)
  lines.push(`domain: ${domain}`)
  lines.push(`title: "${title}"`)
  lines.push(`titleEn: "${titleEn}"`)
  lines.push(`difficulty: ${difficulty}`)
  lines.push(`icon: "${icon}"`)
  if (related.length) lines.push(`relatedCards: [${related.join(', ')}]`)
  lines.push('---')
  lines.push('')
  lines.push(`# ${icon} ${title}`)
  lines.push('')
  lines.push(`**${titleEn}**`)
  lines.push('')
  lines.push(`> ${summary}`)
  lines.push('')
  lines.push(detail)
  lines.push('')
  lines.push('---')
  lines.push('')
  lines.push(`> ${summaryEn}`)
  lines.push('')
  lines.push(detailEn)
  lines.push('')

  if (refs.length) {
    lines.push('## 参考文献 / References')
    lines.push('')
    for (const r of refs) lines.push(`- ${r}`)
    lines.push('')
  }

  if (tips.length) {
    lines.push('## 职场建议')
    lines.push('')
    for (const t of tips) lines.push(`- ${t}`)
    lines.push('')
  }

  if (tipsEn.length) {
    lines.push('## Practical Tips')
    lines.push('')
    for (const t of tipsEn) lines.push(`- ${t}`)
    lines.push('')
  }

  return lines.join('\n')
}

function generateIndexMd(domain: string, cards: Record<string, unknown>[]): string {
  const meta = DOMAINS[domain]
  const lines: string[] = []
  lines.push('---')
  lines.push(`domain: ${domain}`)
  lines.push(`name: "${meta.name}"`)
  lines.push(`nameEn: "${meta.nameEn}"`)
  lines.push(`icon: "${meta.icon}"`)
  lines.push(`cardCount: ${cards.length}`)
  lines.push('---')
  lines.push('')
  lines.push(`# ${meta.icon} ${meta.name}`)
  lines.push('')
  lines.push(`**${meta.nameEn}**`)
  lines.push('')
  lines.push(meta.desc)
  lines.push('')
  lines.push(`> ${meta.descEn}`)
  lines.push('')
  lines.push('## 知识卡片')
  lines.push('')

  for (const card of cards) {
    const icon = card.icon as string
    const id = card.id as string
    const title = card.title as string
    const summary = card.summary as string
    const diff = card.difficulty as string
    lines.push(`- ${icon} [${title}](./${id}.md) — ${summary} \`${diff}\``)
  }

  lines.push('')
  return lines.join('\n')
}

// Main
console.log('\n📝 生成知识卡片 Markdown 文件...\n')

const cards = parseCards()
const grouped: Record<string, Record<string, unknown>[]> = {}
for (const card of cards) {
  const d = card.domain as string
  if (!grouped[d]) grouped[d] = []
  grouped[d].push(card)
}

let totalFiles = 0

for (const [domain, domainCards] of Object.entries(grouped)) {
  const dir = join(ROOT, domain)
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })

  // _index.md
  writeFileSync(join(dir, '_index.md'), generateIndexMd(domain, domainCards), 'utf-8')
  console.log(`  ✓ ${domain}/_index.md`)

  // Card files
  for (const card of domainCards) {
    const id = card.id as string
    writeFileSync(join(dir, `${id}.md`), generateCardMd(card), 'utf-8')
    console.log(`  ✓ ${domain}/${id}.md`)
    totalFiles++
  }
}

console.log(`\n✅ 完成！共生成 ${Object.keys(grouped).length} 个领域目录、${totalFiles} 张卡片文件、${Object.keys(grouped).length} 个 _index.md\n`)
