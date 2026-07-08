/**
 * 批量扩充知识卡片脚本
 * 从 brainKnowledge.ts 读取基础数据，生成更丰富的 .md 文件
 * 运行: npx tsx scripts/expand-cards.ts
 */

import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const SOURCE = join(ROOT, 'web', 'src', 'data', 'brainKnowledge.ts')

const src = readFileSync(SOURCE, 'utf-8')

// Parse cards from source
function parseCards(): Record<string, string>[] {
  const match = src.match(/brainKnowledgeCards:\s*BrainKnowledgeCard\[\]\s*=\s*(\[[\s\S]*?\n\])/)
  if (!match) throw new Error('Failed to extract cards')
  const block = match[1]
  const parts = block.split(/\n\s*\{\s*\n/).filter((s: string) => s.trim().startsWith('id:'))
  const cards: Record<string, string>[] = []
  for (const part of parts) {
    const card: Record<string, string> = {}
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
        card[`_${field}`] = JSON.stringify(items)
      }
    }
    if (card.id) cards.push(card)
  }
  return cards
}

// Additional research content per card ID
const EXPANSIONS: Record<string, { keyFindings?: string; neuroscience?: string; workplace?: string; extraTips?: string[]; extraTipsEn?: string[]; extraRefs?: string[] }> = {
  'mem-elaboration': {
    keyFindings: '**Craik & Lockhart (1972)** 的"加工层次理论"(Levels of Processing)：信息加工的深度决定了记忆的持久性。浅层加工（物理特征）→ 短期记忆；深层加工（语义理解）→ 长期记忆。\n\n**Slamecka & Graf (1978)** 的"生成效应"：自己生成的信息比被动接收的信息记忆效果好 30-50%。这是因为生成过程需要更深的语义加工。\n\n**Roediger & Karpicke (2006, Psychological Science)**：主动测试比重复阅读更能促进长期保持。测试后 1 周，测试组回忆率 61%，重读组仅 40%。',
    extraTips: ['将新知识与已有经验建立联系（"这让我想到..."）', '用自己的话重新解释概念，而非复制粘贴', '创建类比和隐喻加深理解', '教授他人是最高效的精细加工方式']
  },
  'mem-context': {
    keyFindings: '**Godden & Baddeley (1975)** 的经典水下实验：潜水员在水下学习的信息在水下回忆效果比在陆地上好 50%，反之亦然。这证明了编码特异性原则。\n\n**Grant et al. (1998)**：在安静环境学习的人在安静环境考试表现更好，在嘈杂环境学习的人在嘈杂环境表现更好——状态依赖记忆。\n\n**Bower (1981)** 的情绪状态依赖记忆：在特定情绪状态下编码的信息，在相同情绪状态下更容易回忆。',
    extraTips: ['在多种环境中学习同一材料，增强记忆的"环境独立性"', '重要考试/演示在与练习相同的环境中准备', '利用"情境重现"回忆遗忘的信息——回到学习时的物理或心理状态']
  },
  'mem-palace': {
    keyFindings: '**记忆宫殿法（Method of Loci）** 起源于古希腊，由诗人 Simonides of Ceos 发明。现代世界记忆冠军几乎都使用这种方法。\n\n**Maguire et al. (2003, Nature Neuroscience)**：fMRI 研究显示，记忆冠军在使用记忆宫殿时，大脑海马体和顶叶（空间导航区域）异常活跃。他们的大脑不是天生不同，而是使用了不同的策略。\n\n**Karpicke & Blunt (2011, Science)**：与概念图绘制相比，提取练习（包括记忆宫殿法）在延迟测试中的保持率提高了 50%。',
    extraTips: ['选择你非常熟悉的空间（如自己的家）作为宫殿', '将要记忆的信息转化为夸张的视觉图像放在特定位置', '每次"走"过宫殿时按顺序回忆每个位置的图像', '数字世界记忆冠军 Alex Mullen 用此法在 5 分钟内记住了 500+ 个数字']
  },
  'dec-biases': {
    keyFindings: '**Tversky & Kahneman (1974, Science)** 的开创性论文"Judgment under Uncertainty"：人类依赖启发式（mental shortcuts）做判断，这些启发式虽然高效但会产生系统性偏差。\n\n**确认偏差**：人们倾向于寻找支持已有观点的证据，忽略反对证据。Nickerson (1998) 综述了 100+ 种确认偏差的表现形式。\n\n**可得性启发**：人们根据事件在记忆中的"可得性"来估计其频率。这就是为什么人们高估飞机失事概率（因为新闻广泛报道）但低估心脏病风险。',
    extraTips: ['做决策时主动寻找反对自己观点的证据（"红队"思维）', '使用"事前验尸"（pre-mortem）：假设决策失败，倒推可能的原因', '记录重要决策的过程和理由，事后复盘时检查偏差模式']
  },
  'dec-dual-system': {
    keyFindings: '**Kahneman (2011) "Thinking, Fast and Slow"**：系统 1（快思考）是自动化的、无意识的、快速的；系统 2（慢思考）是刻意的、费力的、缓慢的。大多数日常决策由系统 1 主导。\n\n**系统 1 的"替代"问题**：当面临困难问题时，系统 1 会无意识地用一个更简单的问题替代它。例如"这个候选人适合这份工作吗？"被替换为"我喜欢这个人吗？"\n\n**Stanovich & West (2000)** 的"理性障碍"(Dysrationalia)：高智商不等于理性决策。许多聪明人做出不理性决策，因为他们过度依赖系统 1。',
    extraTips: ['重大决策时强制"慢下来"——给系统 2 介入的时间', '用"如果...那么..."计划为常见决策预设理性规则', '识别自己什么时候在用系统 1 做本该用系统 2 的决策']
  },
  'dec-prospect': {
    keyFindings: '**Kahneman & Tversky (1979, Econometrica)** 的前景理论挑战了"理性经济人"假设。核心发现：\n1. **损失厌恶**：损失的痛苦约为同等收益快乐的 2-2.5 倍\n2. **参考点依赖**：人们根据参考点（而非绝对值）评估得失\n3. **敏感度递减**：从 $0 到 $100 的感受差异大于从 $1000 到 $1100\n\n**禀赋效应**（Thaler, 1980）：拥有一件东西后，你对它的估值会立即提高 2 倍以上。',
    extraTips: ['谈判时利用损失框架："如果不做，你将失去..." 比 "如果做，你将获得..." 有效 2 倍', '重大决策时注意"参考点陷阱"——从绝对值而非变化量来评估', '克服禀赋效应：定期审视你"拥有"的项目/习惯，问"如果我没有它，我会选择它吗？"']
  },
  'dec-fatigue': {
    keyFindings: '**Danziger, Levav & Avnaim-Pesso (2011, PNAS)** 研究了 1,112 个以色列假释决定：法官在午餐前最后一次审理时几乎总是拒绝假释（约 0% 批准率），而午餐后的第一次审理批准率跃升至约 65%。\n\n**Baumeister et al. (1998)** 的"自我损耗"理论：意志力和决策能力共享有限的认知资源，像肌肉一样会疲劳。\n\n**注意**："自我损耗"理论在 2016 年大规模重复中受到质疑（Hagger et al., Perspectives on Psychological Science），但"决策疲劳"本身仍被广泛接受——主要与葡萄糖水平、动机和资源分配策略有关。',
    extraTips: ['把最重要的决策安排在精力最充沛的时段（通常是上午）', '减少日常低级别决策（穿什么、吃什么）以保存决策资源', '在做决策前吃点东西——血糖水平影响决策质量', '如果必须在疲劳状态下做决策，使用清单和预设规则']
  },
  'dec-anchoring': {
    keyFindings: '**Tversky & Kahneman (1974)** 的"命运之轮"实验：让受试者先转一个被操控的轮盘（得到 10 或 65），然后估计联合国中非洲国家的百分比。得到 65 的人估计约 45%，得到 10 的人估计约 25%——即使轮盘数字显然随机。\n\n**锚定在谈判中**：Fritz Strack & Mussweiler (1997) 发现，先出价的人在谈判中获得更好的结果，因为第一个数字成为"锚"。\n\n**如何对抗锚定**：研究显示，考虑相反的证据（"为什么这个价格可能不合理？"）可以有效减弱锚定效应。',
    extraTips: ['谈判中争取先出价——设定有利的锚', '收到报价后不要立即回应，先做独立估值', '使用"多锚策略"：引入多个参考点来稀释单一锚的影响', '意识到锚定效应并不能完全消除它——即使知道也仍受影响']
  },
  'cre-divergent': {
    keyFindings: '**Guilford (1967)** 的"发散思维"概念：针对一个问题产生多个可能答案的能力。他设计了"替代用途测试"(Alternate Uses Test)——在 2 分钟内尽可能多地想出一个砖头的用途。\n\n**Torrance (1966)** 开发了"创造性思维测试"，测量四个维度：流畅性（数量）、灵活性（类别数）、独创性（稀有度）、精细性（细节量）。\n\n**Dietrich (2004)** 的四种创造力类型：刻意-认知型、刻意-情绪型、自发-认知型、自发-情绪型。发散思维属于刻意-认知型。',
    extraTips: ['每天做 5 分钟的替代用途练习训练发散思维', '头脑风暴时先追求数量（不评判），再筛选质量', '限制条件反而能激发创造力——给自己设定约束（如"只用 $100 解决"）', '散步时进行发散思考——Stanford 研究发现散步比坐着更能提高创造力']
  },
  'cre-remote-assoc': {
    keyFindings: '**Mednick (1962)** 的联想创造力理论：创造性思维的本质是将看似无关的概念联系起来。他设计了"远距离联想测试"(RAT)：给三个词（如"cottage, swiss, cake"），找到一个与三者都相关的词（"cheese"）。\n\n**Beaty et al. (2018, PNAS)**：创造性思维者的 DMN（默认模式网络）与执行控制网络之间有更强的连接——他们能更好地在"自由联想"和"有意识筛选"之间切换。\n\n**Kounios & Beeman (2009)** 的"顿悟"研究：顿悟时刻（"Aha!"）发生前约 300 毫秒，右半球前颞叶会突然活跃——这是远距离联想整合的关键区域。',
    extraTips: ['阅读不同领域的材料，建立跨领域概念连接', '使用"随机输入"技术：随机翻字典选一个词，强迫它与你的问题产生联系', '记录你的"顿悟时刻"——它们通常在什么时候出现？保护这些条件']
  },
  'cre-incubation': {
    keyFindings: '**Wallas (1926)** 的四阶段创造力模型：准备（Preparation）→ 孵化（Incubation）→ 顿悟（Illumination）→ 验证（Verification）。孵化阶段——暂时放下问题——往往产生突破性想法。\n\n**Sio & Ormerod (2009, Psychological Bulletin)** 元分析（117 项研究）：孵化效应确实存在，效应量中等（d = 0.35）。对于发散思维任务，低认知负荷的孵化活动（如散步）比高认知负荷活动更有效。\n\n**Dijksterhuis & Nordgren (2006)** 的"无意识思维理论"：当你有意识地在处理其他事情时，无意识大脑仍在后台处理原始问题，而且它的处理方式更适合处理复杂、多维度的问题。',
    extraTips: ['遇到难题时，刻意安排"孵化期"——散步、淋浴、做家务', '孵化不是拖延——先充分沉浸问题（准备期），再放下', '睡前思考问题，利用睡眠中的无意识加工', '准备笔记本随时记录孵化后冒出的想法']
  },
  'cre-cross-domain': {
    keyFindings: '**Simonton (2004)** 研究历史天才发现：最具创造力的人往往是"多面手"（polymath）。达芬奇同时是画家、工程师、解剖学家；诺贝尔奖获得者从事艺术活动的概率是普通科学家的 25 倍（Root-Bernstein et al., 2008）。\n\n**Burt (2009, Administrative Science Quarterly)** 的"结构洞"理论：在组织网络中占据"桥梁"位置（连接不同团队/领域）的人，产生更多创新想法并获得更多晋升。\n\n**类比推理**（Gentner, 1983）：将一个领域的结构和原理迁移到另一个领域是创新的核心机制。DNA 双螺旋结构的发现部分源于将化学结构与信息存储进行类比。',
    extraTips: ['定期阅读与你领域无关的书籍或文章', '参加跨行业会议和社交活动', '使用"类比思维"：你的问题在其他领域有什么类似解决方案？', '建立"T 型"能力结构——一个领域深耕 + 多领域广泛涉猎']
  },
  'emo-regulation': {
    keyFindings: '**Gross (1998, Psychological Review)** 的情绪调节过程模型：5 种策略按干预时机排列：\n1. 情境选择（选择引发特定情绪的环境）\n2. 情境修改（改变当前情境）\n3. 注意力部署（将注意力从情绪源转移）\n4. 认知改变（重新解读情绪刺激的含义）\n5. 反应调节（抑制或放大已有的情绪反应）\n\n**关键发现**：早期策略（如情境选择、认知重评）比晚期策略（如表达抑制）更有效。抑制表情不减少内心情绪体验，反而增加交感神经激活和血压。',
    extraTips: ['识别你的"情绪触发情境"并主动管理（情境选择）', '情绪来临时先尝试重评，而非直接压抑', '教团队"情绪调节阶梯"——从最有效的策略开始', '注意：表达抑制（"强装镇定"）对心理健康有害']
  },
  'emo-ei': {
    keyFindings: '**Salovey & Mayer (1990)** 的情绪智力模型（4 维度）：感知情绪、使用情绪促进思维、理解情绪、管理情绪。\n\n**Goleman (1995)** 将 EI 推入大众视野，认为 EI 比 IQ 更能预测职场成功。他的框架包含 5 个维度：自我意识、自我调节、动机、共情、社交技能。\n\n**Brackett et al. (2011)** 在 Yale 的研究：高 EI 的领导者团队绩效更好、员工满意度更高、离职率更低。\n\n**神经基础**：EI 涉及前额叶皮层对杏仁核的调控能力、前岛叶的共情能力、以及前扣带回的社会认知功能。',
    extraTips: ['练习"情绪日记"：每天记录 3 次情绪体验及其触发因素', '在会议中观察他人的非语言情绪信号', '情绪智力可以通过刻意练习提高——特别是共情和情绪调节', '使用 RULER 框架（Yale Center for EI）：Recognize, Understand, Label, Express, Regulate']
  },
  'emo-cognitive-reappraisal': {
    keyFindings: '**Ochsner & Gross (2005, Trends in Cognitive Sciences)**：认知重评涉及前额叶皮层（特别是 dlPFC 和 vlPFC）对杏仁核活动的"自上而下"调节。重评成功时，杏仁核活动降低，前额叶活动增加。\n\n**重评 vs. 抑制**：Gross (2002) 发现，认知重评比表达抑制更有效且对健康无害。重评改变情绪体验本身，抑制只改变外在表现但内心痛苦不变。\n\n**可训练性**：8 周的认知重评训练可使参与者在面对负面刺激时前额叶-杏仁核的功能连接增强（Ochsner et al., 2012）。',
    extraTips: ['当感到焦虑时问自己："3 年后这还重要吗？"', '将威胁重新定义为挑战："这是成长的机会，不是威胁"', '练习"第三方视角"：想象你在给朋友建议，如何看待这个情况？', '写下三种替代解释——训练认知灵活性']
  },
  'emo-mindfulness': {
    keyFindings: '**Kabat-Zinn (1990)** 的正念减压疗法（MBSR）：8 周结构化课程，包括身体扫描、正念呼吸、正念瑜伽。已被 200+ 项临床试验验证有效。\n\n**Hölzel et al. (2011, Psychiatry Research)**：8 周 MBSR 训练使海马体灰质密度增加、杏仁核灰质密度减少、前额叶皮层增厚。\n\n**Killingworth & Gilbert (2010, Science)**：走神时幸福感显著降低。正念训练的核心价值是将注意力带回"当下"，减少无益的心智漫游。\n\n**职场效果**：Aetna 公司引入正念培训后，员工压力水平降低 28%，睡眠质量改善 20%，生产力每周提高 62 分钟（Kessler, 2013）。',
    extraTips: ['从每天 5 分钟正念呼吸开始，逐步增加', '利用"日常正念"——吃饭、走路、洗手时全神贯注于当下感受', '会议开始前做 1 分钟集体正念呼吸，提高会议质量', '使用 Headspace、Calm 等应用辅助练习']
  }
}

// Cards that already have manual expansions (skip)
const ALREADY_EXPANDED = new Set([
  'fund-prefrontal', 'fund-amygdala', 'fund-hippocampus', 'fund-neuroplasticity', 'fund-dopamine', 'fund-dmn',
  'att-attention-bottleneck', 'att-multitasking', 'att-flow', 'att-restore', 'att-selective',
  'mem-working-memory', 'mem-spaced-repetition'
])

function generateExpandedMd(card: Record<string, string>): string {
  const id = card.id
  const domain = card.domain
  const title = card.title
  const titleEn = card.titleEn
  const summary = card.summary
  const summaryEn = card.summaryEn
  const detail = card.detail
  const detailEn = card.detailEn
  const difficulty = card.difficulty
  const icon = card.icon
  const refs = JSON.parse(card._references || '[]') as string[]
  const tips = JSON.parse(card._tips || '[]') as string[]
  const tipsEn = JSON.parse(card._tipsEn || '[]') as string[]
  const related = JSON.parse(card._relatedCards || '[]') as string[]

  const exp = EXPANSIONS[id] || {}
  const allTips = [...tips, ...(exp.extraTips || [])]
  const allTipsEn = [...tipsEn, ...(exp.extraTipsEn || [])]
  const allRefs = [...refs, ...(exp.extraRefs || [])]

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

  if (exp.keyFindings) {
    lines.push('## 核心概念')
    lines.push('')
    lines.push(detail)
    lines.push('')
    lines.push('## 关键研究发现')
    lines.push('')
    lines.push(exp.keyFindings)
  } else {
    lines.push(detail)
  }

  if (exp.neuroscience) {
    lines.push('')
    lines.push('## 神经科学机制')
    lines.push('')
    lines.push(exp.neuroscience)
  }

  if (exp.workplace) {
    lines.push('')
    lines.push('## 职场应用')
    lines.push('')
    lines.push(exp.workplace)
  }

  lines.push('')
  lines.push('---')
  lines.push('')
  lines.push(`> ${summaryEn}`)
  lines.push('')
  lines.push(detailEn)

  if (allRefs.length) {
    lines.push('')
    lines.push('## 参考文献 / References')
    lines.push('')
    for (const r of allRefs) lines.push(`- ${r}`)
  }

  if (allTips.length) {
    lines.push('')
    lines.push('## 职场建议')
    lines.push('')
    for (const t of allTips) lines.push(`- ${t}`)
  }

  if (allTipsEn.length) {
    lines.push('')
    lines.push('## Practical Tips')
    lines.push('')
    for (const t of allTipsEn) lines.push(`- ${t}`)
  }

  lines.push('')
  return lines.join('\n')
}

// Main
console.log('\n📝 批量扩充知识卡片...\n')

const cards = parseCards()
let expanded = 0
let skipped = 0

for (const card of cards) {
  if (ALREADY_EXPANDED.has(card.id)) {
    skipped++
    continue
  }

  const dir = join(ROOT, card.domain)
  if (!existsSync(dir)) continue

  const content = generateExpandedMd(card)
  writeFileSync(join(dir, `${card.id}.md`), content, 'utf-8')
  console.log(`  ✓ ${card.domain}/${card.id}.md`)
  expanded++
}

console.log(`\n✅ 完成！扩充了 ${expanded} 张卡片，跳过 ${skipped} 张已有扩充\n`)
